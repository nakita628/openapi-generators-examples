import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const endpointsHandler = new Hono().get(
  '/endpoints',
  describeRoute({
    summary: 'Get list of available API endpoints',
    tags: ['FTL information'],
    operationId: 'get_endpoints',
    description: 'This API hook returns the list of all available API endpoints.\n',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                (() => {
                  const M0 = Schema.Struct({
                    endpoints: Schema.optionalKey(
                      Schema.Struct({
                        get: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              uri: Schema.optionalKey(
                                Schema.String.annotate({ description: 'URI' }),
                              ),
                              parameters: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Parameters' }),
                              ),
                            }),
                          ).annotate({
                            jsonSchemaExamples: [
                              [
                                { uri: '/api/dns/blocking', parameters: '' },
                                { uri: '/api/dns/cache', parameters: '' },
                                { uri: '/api/dns/port', parameters: '' },
                                { uri: '/api/domains', parameters: '' },
                                { uri: '/api/groups', parameters: '' },
                                { uri: '/api/lists', parameters: '' },
                              ],
                            ],
                          }),
                        ),
                        post: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              uri: Schema.optionalKey(
                                Schema.String.annotate({ description: 'URI' }),
                              ),
                              parameters: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Parameters' }),
                              ),
                            }),
                          ).annotate({
                            jsonSchemaExamples: [
                              [
                                { uri: '/api/dns/blocking', parameters: '' },
                                { uri: '/api/dns/cache', parameters: '' },
                                { uri: '/api/dns/port', parameters: '' },
                                { uri: '/api/domains', parameters: '' },
                                { uri: '/api/groups', parameters: '' },
                                { uri: '/api/lists', parameters: '' },
                              ],
                            ],
                          }),
                        ),
                        put: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              uri: Schema.optionalKey(
                                Schema.String.annotate({ description: 'URI' }),
                              ),
                              parameters: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Parameters' }),
                              ),
                            }),
                          ).annotate({
                            jsonSchemaExamples: [
                              [
                                { uri: '/api/dns/blocking', parameters: '' },
                                { uri: '/api/dns/cache', parameters: '' },
                                { uri: '/api/dns/port', parameters: '' },
                                { uri: '/api/domains', parameters: '' },
                                { uri: '/api/groups', parameters: '' },
                                { uri: '/api/lists', parameters: '' },
                              ],
                            ],
                          }),
                        ),
                        patch: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              uri: Schema.optionalKey(
                                Schema.String.annotate({ description: 'URI' }),
                              ),
                              parameters: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Parameters' }),
                              ),
                            }),
                          ).annotate({
                            jsonSchemaExamples: [
                              [
                                { uri: '/api/dns/blocking', parameters: '' },
                                { uri: '/api/dns/cache', parameters: '' },
                                { uri: '/api/dns/port', parameters: '' },
                                { uri: '/api/domains', parameters: '' },
                                { uri: '/api/groups', parameters: '' },
                                { uri: '/api/lists', parameters: '' },
                              ],
                            ],
                          }),
                        ),
                        delete: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              uri: Schema.optionalKey(
                                Schema.String.annotate({ description: 'URI' }),
                              ),
                              parameters: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Parameters' }),
                              ),
                            }),
                          ).annotate({
                            jsonSchemaExamples: [
                              [
                                { uri: '/api/dns/blocking', parameters: '' },
                                { uri: '/api/dns/cache', parameters: '' },
                                { uri: '/api/dns/port', parameters: '' },
                                { uri: '/api/domains', parameters: '' },
                                { uri: '/api/groups', parameters: '' },
                                { uri: '/api/lists', parameters: '' },
                              ],
                            ],
                          }),
                        ),
                      }).annotate({ description: 'Endpoints' }),
                    ),
                  })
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
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
