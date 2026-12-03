import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type(TflApiPresentationEntitiesPredictionSchema).array()),
          },
          'application/xml': {
            schema: resolver(type(TflApiPresentationEntitiesPredictionSchema).array()),
          },
          'text/json': {
            schema: resolver(type(TflApiPresentationEntitiesPredictionSchema).array()),
          },
          'text/xml': {
            schema: resolver(type(TflApiPresentationEntitiesPredictionSchema).array()),
          },
        },
        description: 'OK',
      },
    },
    summary: "Gets the predictions for a given list of vehicle Id's.",
    tags: ['Vehicle'],
  }),
  validator(
    'param',
    type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
