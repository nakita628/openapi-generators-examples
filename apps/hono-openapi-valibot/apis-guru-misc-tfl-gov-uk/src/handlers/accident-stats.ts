import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema } from '../components'

export const accidentStatsHandler = new Hono().get(
  '/AccidentStats/:year',
  describeRoute({
    deprecated: false,
    operationId: 'AccidentStats_Get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(v.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema)),
          },
          'application/xml': {
            schema: resolver(v.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema)),
          },
          'text/json': {
            schema: resolver(v.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema)),
          },
          'text/xml': {
            schema: resolver(v.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Gets all accident details for accidents occuring in the specified year',
    tags: ['AccidentStats'],
  }),
  validator(
    'param',
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
