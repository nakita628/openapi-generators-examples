import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ClickModelPgSchema, ClicksFilterModelSchema, GetClicksModelSchema } from '../components'

export const clicksHandler = new Hono()
  .get(
    '/clicks',
    describeRoute({
      description:
        'Retrieve the raw click data for your account. Clicks are retrieved by creation date in descending order. \n\n If there are more results than the limit for the request the response will return you a value in lastId property you can specify it in the continueFrom query parameter to get the next batch of records.',
      operationId: 'GetClicks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetClicksModelSchema)),
            },
          },
          description: 'returns Array of Click models, also returns lastId',
        },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get clicks',
      tags: ['Click'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          continueFrom: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clicks/pg',
    describeRoute({
      description:
        'Retrieve the raw click statistics for your account. Clicks are retrieved by creation date in descending order.',
      operationId: 'GetStatistics',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClickModelPgSchema)) },
          },
          description: 'returns Array of Click models, also returns lastId',
        },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get clicks statistics',
      tags: ['Statistics'],
    }),
    validator('json', Schema.toStandardSchemaV1(ClicksFilterModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
