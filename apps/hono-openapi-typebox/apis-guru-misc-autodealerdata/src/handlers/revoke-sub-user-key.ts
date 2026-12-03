import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GenericResponseSchema, HTTPValidationErrorSchema } from '../components'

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

export const revokeSubUserKeyHandler = new Hono().put(
  '/revokeSubUserKey',
  describeRoute({
    description: 'Revoke a SubUser API Key with the given UUID. This action can not be undone.',
    operationId: 'revokeSubUserKey_revokeSubUserKey_put',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenericResponseSchema)) },
        },
        description: 'Successful Response',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
        },
        description: 'Validation Error',
      },
    },
    summary: 'Revoke a Sub User Key associated with your account.',
    tags: ['Authentication'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ apiID: Type.String(), apiKey: Type.String(), subUserKeyUUID: Type.String() }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
