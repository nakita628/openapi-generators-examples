import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const domainsBatchDeleteHandler = new Hono().post(
  '/domains:batchDelete',
  describeRoute({
    summary: 'Delete multiple domains',
    tags: ['Domain management'],
    operationId: 'batchDelete_domains',
    description: '*Note:* There will be no content on success.\n',
    responses: {
      '204': { description: 'Items deleted' },
      '400': {
        description: 'Bad request',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                (() => {
                  const M0 = Schema.suspend(
                    () => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                  )
                  const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            ),
            examples: {
              no_payload: {
                summary: 'No JSON payload found',
                value: {
                  error: {
                    key: 'bad_request',
                    message: 'Invalid request body data (no valid JSON)',
                    hint: null,
                  },
                  took: 0.003,
                },
              },
            },
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                (() => {
                  const M0 = Schema.suspend(
                    () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                  )
                  const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            ),
          },
        },
      },
      '404': {
        description: 'Item not found',
        content: {
          'application/json': {
            schema: {
              $ref: '#/paths/~1auth/delete/responses/404/content/application~1json/schema',
            },
          },
        },
      },
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.Struct({
          item: Schema.String.annotate({
            description: 'Domain to delete',
            jsonSchemaExamples: ['example.com'],
          }),
          type: Schema.Literals(['allow', 'deny']).annotate({
            description: 'Type of domain to delete',
            jsonSchemaExamples: ['allow'],
          }),
          kind: Schema.Literals(['exact', 'regex']).annotate({
            description: 'Kind of domain to delete',
            jsonSchemaExamples: ['exact'],
          }),
        }),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
