import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const indexPhpHandler = new Hono().post(
  '/index.php/apps/federatedfilesharing/createFederatedShare',
  describeRoute({
    operationId: 'mount_public_link-create-federated-share',
    summary: 'send federated share to a user of a public link',
    tags: ['mount_public_link'],
    security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Remote URL returned',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Object({ remoteUrl: Type.String() }))),
          },
        },
      },
      '400': {
        description: 'Creating share is not possible',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.String() }))),
          },
        },
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        shareWith: Type.String({ description: 'Username to share with' }),
        token: Type.String({ description: 'Token of the share' }),
        password: Type.Optional(Type.String({ description: 'Password of the share', default: '' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
