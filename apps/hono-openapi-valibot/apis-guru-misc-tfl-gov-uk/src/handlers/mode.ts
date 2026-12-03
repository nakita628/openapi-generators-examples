import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TflApiPresentationEntitiesActiveServiceTypeSchema,
  TflApiPresentationEntitiesPredictionSchema,
} from '../components'

export const modeHandler = new Hono()
  .get(
    '/Mode/ActiveServiceTypes',
    describeRoute({
      deprecated: false,
      operationId: 'Mode_GetActiveServiceTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns the service type active for a mode.\r\n            Currently only supports tube',
      tags: ['Mode'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Mode/:mode/Arrivals',
    describeRoute({
      deprecated: false,
      operationId: 'Mode_Arrivals',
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
      summary: 'Gets the next arrival predictions for all stops of a given mode',
      tags: ['Mode'],
    }),
    validator('param', v.object({ mode: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          count: v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
