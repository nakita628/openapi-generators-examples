import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AuthenticationErrorSchema } from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  custom_file: Schema.StructWithRest(
                    Schema.Struct({ id: Schema.String, url: Schema.String }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['id', 'url'].includes(key)),
                    ),
                  ),
                  errors: Schema.optionalKey(Schema.Array(Schema.String)),
                  status: Schema.Literals(['success', 'error']),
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
            schema: resolver(Schema.toStandardSchemaV1(AuthenticationErrorSchema)),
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
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          cache_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['cache_id'].includes(key)),
          ),
        )
        .annotate({ jsonSchemaExamples: [{ cache_id: '00000000000000001.pdf' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
