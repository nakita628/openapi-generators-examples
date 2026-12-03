import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(
              type(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema).array(),
            ),
          },
          'application/xml': {
            schema: resolver(
              type(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema).array(),
            ),
          },
          'text/json': {
            schema: resolver(
              type(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema).array(),
            ),
          },
          'text/xml': {
            schema: resolver(
              type(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema).array(),
            ),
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
    type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
