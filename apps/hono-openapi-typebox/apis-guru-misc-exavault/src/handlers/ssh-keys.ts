import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SSHKeyCollectionResponseSchema, SSHKeyResponseSchema } from '../components'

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

export const sshKeysHandler = new Hono()
  .get(
    '/ssh-keys',
    describeRoute({
      description:
        'Returns a list of SSH Keys within the account. Can be filtered for a single user.',
      operationId: 'getSSHKeysList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SSHKeyCollectionResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Get metadata for a list of SSH Keys',
      tags: ['SSH Keys'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ssh-keys',
    describeRoute({
      description:
        "Create a new SSH Key for a user. Provide the Public Key as formatted from the ssh-keygen command (openssh format or RFC-4716 format).\n\nIf you'd prefer to let us generate your key automatically, you can log in to your account via the web portal and set up new keys via the SSH Keys page. ",
      operationId: 'addSSHKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SSHKeyResponseSchema)) },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Create a new SSH Key',
      tags: ['SSH Keys'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          publicKey: Type.String({
            description:
              'Public Key to provide ExaVault. You can provide the Public Key as formatted from the ssh-keygen command or a standard rfc-4716 format. ',
          }),
          userId: Type.Integer({ description: 'ID of the user to assign the new key to. ' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ssh-keys/:id',
    describeRoute({
      description: 'Return the information for a single SSH Key',
      operationId: 'getSSHKey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SSHKeyResponseSchema)) },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Get metadata for an SSH Key',
      tags: ['SSH Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ssh-keys/:id',
    describeRoute({
      description:
        'Delete the specified SSH key. This will not delete or deactivate the user tied to the key.',
      operationId: 'deleteSSHKey',
      responses: { '200': { description: 'Successful Operation' } },
      summary: 'Delete an SSH Key',
      tags: ['SSH Keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
