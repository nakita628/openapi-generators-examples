import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        continueFrom: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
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
