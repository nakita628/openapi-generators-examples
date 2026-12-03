import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'continueFrom?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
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
