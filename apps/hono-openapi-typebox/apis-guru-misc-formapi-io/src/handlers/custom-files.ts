import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthenticationErrorSchema } from '../components'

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

export const customFilesHandler = new Hono().post(
  '/custom_files',
  describeRoute({
    operationId: 'createCustomFileFromUpload',
    responses: {
      '201': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  custom_file: {
                    id: 'cfi_000000000000000001',
                    url: '/uploads/test/store/acc_000000000000000001/custom_files/cfi_000000000000000001.pdf',
                  },
                  status: 'success',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  custom_file: Type.Object(
                    { id: Type.String(), url: Type.String() },
                    { additionalProperties: false },
                  ),
                  errors: Type.Optional(Type.Array(Type.String())),
                  status: Type.Union([Type.Literal('success'), Type.Literal('error')]),
                }),
              ),
            ),
          },
        },
        description: 'returns the custom file',
      },
      '401': {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'Unauthorized' } } },
            schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
          },
        },
        description: 'authentication failed',
      },
    },
    security: [{ api_token_basic: [] }],
    summary: 'Create a new custom file from a cached presign upload',
    tags: ['PDF'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        { cache_id: Type.String({ minLength: 1 }) },
        { additionalProperties: false, examples: [{ cache_id: '00000000000000001.pdf' }] },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
