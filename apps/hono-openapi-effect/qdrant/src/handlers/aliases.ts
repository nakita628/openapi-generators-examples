import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorResponseSchema, CollectionsAliasesResponseSchema, UsageSchema } from '../components'

export const aliasesHandler = new Hono().get(
  '/aliases',
  describeRoute({
    tags: ['Aliases'],
    summary: 'List collections aliases',
    description: 'Get list of all existing collections aliases',
    operationId: 'get_collections_aliases',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
                    Schema.withDecodingDefault(Effect.succeed(null)),
                  ),
                  time: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ).annotate({
                      description: 'Time spent to process this request',
                      jsonSchemaExamples: [0.002],
                    }),
                  ),
                  status: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                  ),
                  result: Schema.optionalKey(CollectionsAliasesResponseSchema),
                }),
              ),
            ),
          },
        },
      },
      default: {
        description: 'error',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
      '4XX': {
        description: 'error',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
