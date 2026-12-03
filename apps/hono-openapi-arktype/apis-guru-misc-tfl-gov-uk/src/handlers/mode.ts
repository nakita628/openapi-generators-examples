import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type(TflApiPresentationEntitiesActiveServiceTypeSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesActiveServiceTypeSchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesActiveServiceTypeSchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesActiveServiceTypeSchema).array()),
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
      summary: 'Gets the next arrival predictions for all stops of a given mode',
      tags: ['Mode'],
    }),
    validator('param', type({ mode: 'string' })),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
