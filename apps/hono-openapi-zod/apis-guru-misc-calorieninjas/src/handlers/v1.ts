import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const v1Handler = new Hono().get(
  '/v1/nutrition',
  describeRoute({
    description:
      'Returns a list of food item nutrition facts extracted from an input string containing food and beverage words. ',
    externalDocs: { url: 'www.calorieninjas.com/api' },
    operationId: '',
    responses: { default: { description: 'Default response' } },
    summary: 'Get nutrition text for an input string containing food and beverage words.',
  }),
  validator('query', z.object({ query: z.string().min(0).max(1500) })),
  (c) => { throw new Error('Not implemented') },
)
