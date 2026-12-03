import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.array(TflApiPresentationEntitiesPredictionSchema)),
          },
          'application/xml': {
            schema: resolver(v.array(TflApiPresentationEntitiesPredictionSchema)),
          },
          'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesPredictionSchema)) },
          'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPredictionSchema)) },
        },
        description: 'OK',
      },
    },
    summary: "Gets the predictions for a given list of vehicle Id's.",
    tags: ['Vehicle'],
  }),
  validator(
    'param',
    v.object({
      ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
