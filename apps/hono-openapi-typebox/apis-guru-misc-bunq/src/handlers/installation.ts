import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InstallationSchema,
  InstallationCreateSchema,
  InstallationListingSchema,
  InstallationReadSchema,
  InstallationServerPublicKeyListingSchema,
  GenericErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const installationHandler = new Hono()
  .get(
    '/installation',
    describeRoute({
      description:
        'You must have an active session to make this call. This call returns the Id of the the Installation you are using in your session.',
      operationId: 'List_all_Installation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(InstallationListingSchema))),
            },
          },
          description:
            'Installation is used to tell the server about the public key of your key pair. The server uses this key to verify your subsequent calls, which need to be signed with your own private key. Additionally, you can use the token you get from an Installation to authenticate the registration of a new device.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['installation'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'cache-control': Type.Optional(Type.String()),
          'user-agent': Type.String(),
          'x-bunq-language': Type.Optional(Type.String()),
          'x-bunq-region': Type.Optional(Type.String()),
          'x-bunq-client-request-id': Type.Optional(Type.String()),
          'x-bunq-geolocation': Type.Optional(Type.String()),
          'x-bunq-client-authentication': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/installation',
    describeRoute({
      description:
        'This is the only API call that does not require you to use the "X-Bunq-Client-Authentication" and "X-Bunq-Client-Signature" headers.\n You provide the server with the public part of the key pair that you are going to use to create the value of the signature header for all future API calls. The server creates an installation for you. Store the Installation Token and ServerPublicKey from the response. This token is used in the "X-Bunq-Client-Authentication" header for the creation of a DeviceServer and SessionServer.',
      operationId: 'CREATE_Installation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InstallationCreateSchema)) },
          },
          description:
            'Installation is used to tell the server about the public key of your key pair. The server uses this key to verify your subsequent calls, which need to be signed with your own private key. Additionally, you can use the token you get from an Installation to authenticate the registration of a new device.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['installation'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'cache-control': Type.Optional(Type.String()),
          'user-agent': Type.String(),
          'x-bunq-language': Type.Optional(Type.String()),
          'x-bunq-region': Type.Optional(Type.String()),
          'x-bunq-client-request-id': Type.Optional(Type.String()),
          'x-bunq-geolocation': Type.Optional(Type.String()),
          'x-bunq-client-authentication': Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InstallationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/installation/:installationID/server-public-key',
    describeRoute({
      description: 'Show the ServerPublicKey for this Installation.',
      operationId: 'List_all_ServerPublicKey_for_Installation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(InstallationServerPublicKeyListingSchema)),
              ),
            },
          },
          description:
            'Using /installation/_/server-public-key you can request the ServerPublicKey again. This is done by referring to the id of the Installation.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['server-public-key'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          installationID: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'cache-control': Type.Optional(Type.String()),
          'user-agent': Type.String(),
          'x-bunq-language': Type.Optional(Type.String()),
          'x-bunq-region': Type.Optional(Type.String()),
          'x-bunq-client-request-id': Type.Optional(Type.String()),
          'x-bunq-geolocation': Type.Optional(Type.String()),
          'x-bunq-client-authentication': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/installation/:itemId',
    describeRoute({
      description:
        'You must have an active session to make this call. This call is used to check whether the Id you provide is the Id of your current installation or not.',
      operationId: 'READ_Installation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InstallationReadSchema)) },
          },
          description:
            'Installation is used to tell the server about the public key of your key pair. The server uses this key to verify your subsequent calls, which need to be signed with your own private key. Additionally, you can use the token you get from an Installation to authenticate the registration of a new device.',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['installation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          itemId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'cache-control': Type.Optional(Type.String()),
          'user-agent': Type.String(),
          'x-bunq-language': Type.Optional(Type.String()),
          'x-bunq-region': Type.Optional(Type.String()),
          'x-bunq-client-request-id': Type.Optional(Type.String()),
          'x-bunq-geolocation': Type.Optional(Type.String()),
          'x-bunq-client-authentication': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
