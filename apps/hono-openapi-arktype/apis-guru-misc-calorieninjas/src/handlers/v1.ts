import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
  validator(
    'query',
    type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
