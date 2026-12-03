import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  LocateSchema,
  Error400Response,
  Error401Response,
  Error403Response,
  Error405Response,
  Error413Response,
  Error414Response,
  Error415Response,
  Error500Response,
  Error503Response,
  SuccessLocateResponse,
} from '../components'

export const locateHandler = new Hono().post(
  '/locate',
  describeRoute({
    description:
      'Request WGS-84 compliant geocoordinates for a location based on 2G/3G/4G cell and/or WLAN measurements.',
    operationId: 'postLocate',
    responses: {
      '200': SuccessLocateResponse,
      '400': Error400Response,
      '401': Error401Response,
      '403': Error403Response,
      '404': {
        content: {
          'application/json': {
            example: {
              action: 'Try with new measurements',
              cause: 'Position cannot be found for given measurements',
              code: 'E606404',
              correlationId: '4199533b-6290-41db-8d79-edf4f4019a74',
              status: 404,
              title: 'Position not found',
            },
            schema: resolver(ErrorSchema),
          },
        },
        description:
          'The values provided in the request cannot produce any content for the response. The location of the WLANs and cells in the request is unknown or the locations of the radio measurements are so widely scattered that the location cannot be determined. Make sure that the network measurements are correct and consistent. Try allowing fallbacks `area` or `any` for cell positioning and `singleWifi` for WLAN positioning.\n',
        headers: {
          'X-Correlation-ID': { $ref: '#/components/headers/CorrelationID' },
          'X-Request-ID': { $ref: '#/components/headers/RequestID' },
        },
      },
      '405': Error405Response,
      '413': Error413Response,
      '414': Error414Response,
      '415': Error415Response,
      '500': Error500Response,
      '503': Error503Response,
    },
    summary: 'Location query',
    tags: ['Location'],
  }),
  validator(
    'query',
    type({
      'confidence?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 50 & number.integer <= 99'),
      'fallback?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'any' | 'area' | 'singleWifi'").array(),
      ),
      'desired?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'altitude'[]"),
      'required?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'altitude'[]"),
    }),
  ),
  validator('header', type({ 'content-encoding?': "'gzip'", 'x-request-id?': 'string' })),
  validator('json', LocateSchema),
  (c) => { throw new Error('Not implemented') },
)
