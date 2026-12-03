import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorResponseSchema, UsageSchema } from '../components'

export const issuesHandler = new Hono()
  .get(
    '/issues',
    describeRoute({
      summary: 'Get issues',
      description: 'Get a report of performance issues and configuration suggestions',
      operationId: 'get_issues',
      tags: ['Beta'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '4XX': { description: 'error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issues',
    describeRoute({
      summary: 'Clear issues',
      description: 'Removes all issues reported so far',
      operationId: 'clear_issues',
      tags: ['Beta'],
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
                    result: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
            },
          },
        },
        default: {
          description: 'error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '4XX': {
          description: 'error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
