import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(GetClicksModelSchema) } },
          description: 'returns Array of Click models, also returns lastId',
        },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get clicks',
      tags: ['Click'],
    }),
    validator(
      'query',
      v.object({
        continueFrom: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(ClickModelPgSchema) } },
          description: 'returns Array of Click models, also returns lastId',
        },
      },
      security: [{ ApiKeyAuth: [] }],
      summary: 'Get clicks statistics',
      tags: ['Statistics'],
    }),
    validator('json', ClicksFilterModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
