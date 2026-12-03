import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1500, {
            expected: 'a string of at most 1500 characters',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
