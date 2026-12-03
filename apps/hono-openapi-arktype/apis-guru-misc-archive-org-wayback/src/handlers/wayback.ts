import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AvailabilityRequestSchema,
  AvailabilityRequestsSchema,
  ErrorSchema,
  AvailabilityResultsResponse,
} from '../components'

export const waybackHandler = new Hono()
  .get(
    '/wayback/v1/available',
    describeRoute({
      responses: {
        '200': AvailabilityResultsResponse,
        default: {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      type({
        url: 'string',
        'timestamp?': 'string',
        'callback?': 'string',
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'closest?': "'either' | 'before' | 'after'",
        'status_code?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              200,
              201,
              202,
              203,
              204,
              205,
              206,
              300,
              301,
              302,
              303,
              304,
              305,
              306,
              307,
              308,
              400,
              401,
              402,
              403,
              404,
              405,
              406,
              407,
              408,
              409,
              410,
              411,
              412,
              413,
              414,
              415,
              416,
              417,
              418,
              421,
              426,
              428,
              429,
              431,
              500,
              501,
              502,
              503,
              504,
              505,
              506,
              507,
              511,
            ),
          ),
        'tag?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wayback/v1/available',
    describeRoute({
      responses: {
        '200': AvailabilityResultsResponse,
        default: {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      type({
        url: 'string',
        'timestamp?': 'string',
        'callback?': 'string',
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'closest?': "'either' | 'before' | 'after'",
        'status_code?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .pipe(
            type.enumerated(
              200,
              201,
              202,
              203,
              204,
              205,
              206,
              300,
              301,
              302,
              303,
              304,
              305,
              306,
              307,
              308,
              400,
              401,
              402,
              403,
              404,
              405,
              406,
              407,
              408,
              409,
              410,
              411,
              412,
              413,
              414,
              415,
              416,
              417,
              418,
              421,
              426,
              428,
              429,
              431,
              500,
              501,
              502,
              503,
              504,
              505,
              506,
              507,
              511,
            ),
          ),
        'tag?': 'string',
      }),
    ),
    validator('json', AvailabilityRequestsSchema),
    validator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AvailabilityRequestSchema).array(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
