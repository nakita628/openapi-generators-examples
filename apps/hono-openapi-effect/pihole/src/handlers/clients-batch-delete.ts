import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const clientsBatchDeleteHandler = new Hono().post(
  '/clients:batchDelete',
  describeRoute({
    summary: 'Delete multiple clients',
    tags: ['Client management'],
    operationId: 'batchDelete_clients',
    description:
      'Deletes multiple clients in the `clients` object. The `{client}`s themselves are specified in the request body (POST JSON).\n\nClients may be described either by their IP addresses (IPv4 and IPv6 are supported),\nIP subnets (CIDR notation, like `192.168.2.0/24`), their MAC addresses (like `12:34:56:78:9A:BC`), by their hostnames (like `localhost`), or by the interface they are connected to (prefaced with a colon, like `:eth0`).</p>\n\n*Note:* There will be no content on success.\n',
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
                $ref: '#/paths/~1clients/post/responses/400/content/application~1json/examples/no_payload',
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
          item: Schema.String.annotate({ description: 'client IP / MAC / hostname / interface' }),
        }),
      ).annotate({
        jsonSchemaExamples: [
          [
            { item: '192.168.2.5' },
            { item: '::1' },
            { item: '12:34:56:78:9A:BC' },
            { item: 'localhost' },
            { item: ':eth0' },
          ],
        ],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
