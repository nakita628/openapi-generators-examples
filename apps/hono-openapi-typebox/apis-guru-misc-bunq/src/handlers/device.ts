import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DeviceListingSchema, DeviceReadSchema, GenericErrorResponse } from '../components'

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

export const deviceHandler = new Hono()
  .get(
    '/device',
    describeRoute({
      description:
        'Get a collection of Devices. A Device is either a DevicePhone or a DeviceServer.',
      operationId: 'List_all_Device',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DeviceListingSchema))),
            },
          },
          description:
            'Used to get a Device or a listing of Devices. Creating a DeviceServer should happen via /device-server',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['device'],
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
  .get(
    '/device/:itemId',
    describeRoute({
      description: 'Get a single Device. A Device is either a DevicePhone or a DeviceServer.',
      operationId: 'READ_Device',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceReadSchema)) },
          },
          description:
            'Used to get a Device or a listing of Devices. Creating a DeviceServer should happen via /device-server',
          headers: {
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
      summary: '',
      tags: ['device'],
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
