import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const listsBatchDeleteHandler = new Hono().post(
  '/lists:batchDelete',
  describeRoute({
    summary: 'Delete lists',
    tags: ['List management'],
    operationId: 'batchDelete_lists',
    description:
      'Deletes multiple lists in the `lists` object. The `{list}`s themselves are specified in the request body (POST JSON).\n',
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
                $ref: '#/paths/~1lists/post/responses/400/content/application~1json/examples/no_payload',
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
          item: Schema.optionalKey(Schema.String.annotate({ description: 'group name' })),
          type: Schema.optionalKey(
            Schema.Literals(['allow', 'block']).annotate({ description: 'Type of list' }),
          ),
        }),
      ).annotate({
        jsonSchemaExamples: [
          [
            { item: 'https://hosts-file.net/ad_servers.txt', type: 'block' },
            { item: 'https://hosts-file.net/ad_servers2.txt', type: 'block' },
          ],
        ],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
