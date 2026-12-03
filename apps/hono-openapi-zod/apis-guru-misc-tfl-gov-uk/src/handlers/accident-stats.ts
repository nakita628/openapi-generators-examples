import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(z.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema)),
          },
          'application/xml': {
            schema: resolver(z.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema)),
          },
          'text/json': {
            schema: resolver(z.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema)),
          },
          'text/xml': {
            schema: resolver(z.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema)),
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
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
