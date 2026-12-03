import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TflApiPresentationEntitiesPredictionSchema } from '../components'

export const vehicleHandler = new Hono().get(
  '/Vehicle/:ids/Arrivals',
  describeRoute({
    deprecated: false,
    operationId: 'Vehicle_Get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.array(TflApiPresentationEntitiesPredictionSchema)),
          },
          'application/xml': {
            schema: resolver(z.array(TflApiPresentationEntitiesPredictionSchema)),
          },
          'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesPredictionSchema)) },
          'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesPredictionSchema)) },
        },
        description: 'OK',
      },
    },
    summary: "Gets the predictions for a given list of vehicle Id's.",
    tags: ['Vehicle'],
  }),
  validator(
    'param',
    z.object({
      ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
