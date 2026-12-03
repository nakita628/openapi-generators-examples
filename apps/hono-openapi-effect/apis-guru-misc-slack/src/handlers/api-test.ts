import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const apiTestHandler = new Hono().get(
  '/api.test',
  describeRoute({
    description: 'Checks API calling code.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/api.test',
    },
    operationId: 'api_test',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ])
                  .check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['ok'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
                      ),
                    ),
                  )
                  .annotate({ description: 'Schema for successful response api.test method' }),
              ),
            ),
          },
        },
        description: 'Standard success response',
      },
      default: {
        content: {
          'application/json': {
            examples: {
              response: { value: { args: { error: 'my_error' }, error: 'my_error', ok: false } },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({ error: Schema.String, ok: DefsOkFalseSchema }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.entries(input).every(
                        ([key, value]) =>
                          ['error', 'ok'].includes(key) ||
                          Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
                      ),
                    ),
                  )
                  .annotate({ description: 'Schema for error response api.test method' }),
              ),
            ),
          },
        },
        description: 'Artificial error response',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['api'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        error: Schema.optionalKey(Schema.String),
        foo: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
