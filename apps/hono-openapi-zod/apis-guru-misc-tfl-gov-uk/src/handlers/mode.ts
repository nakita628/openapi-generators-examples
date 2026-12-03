import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesActiveServiceTypeSchema)),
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
      summary: 'Gets the next arrival predictions for all stops of a given mode',
      tags: ['Mode'],
    }),
    validator('param', z.object({ mode: z.string() })),
    validator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
