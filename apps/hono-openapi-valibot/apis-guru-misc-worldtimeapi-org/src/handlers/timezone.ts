import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorJsonResponseResponse,
  ErrorTextResponseResponse,
  SuccessfulDateTimeJsonResponseResponse,
  SuccessfulDateTimeTextResponseResponse,
  SuccessfulListJsonResponseResponse,
  SuccessfulListTextResponseResponse,
} from '../components'

export const timezoneHandler = new Hono()
  .get(
    '/timezone',
    describeRoute({
      responses: { default: SuccessfulListJsonResponseResponse },
      summary: 'a listing of all timezones.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area',
    describeRoute({
      responses: { '200': SuccessfulListJsonResponseResponse, default: ErrorJsonResponseResponse },
      summary: 'a listing of all timezones available for that area.',
    }),
    validator('param', v.object({ area: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area.txt',
    describeRoute({
      responses: { '200': SuccessfulListTextResponseResponse, default: ErrorTextResponseResponse },
      summary: 'a listing of all timezones available for that area.',
    }),
    validator('param', v.object({ area: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeJsonResponseResponse,
        default: ErrorJsonResponseResponse,
      },
      summary: 'request the current time for a timezone.',
    }),
    validator('param', v.object({ area: v.string(), location: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location.txt',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeTextResponseResponse,
        default: ErrorTextResponseResponse,
      },
      summary: 'request the current time for a timezone.',
    }),
    validator('param', v.object({ area: v.string(), location: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeJsonResponseResponse,
        default: ErrorJsonResponseResponse,
      },
      summary: 'request the current time for a timezone.',
    }),
    validator('param', v.object({ area: v.string(), location: v.string(), region: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region.txt',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeTextResponseResponse,
        default: ErrorTextResponseResponse,
      },
      summary: 'request the current time for a timezone.',
    }),
    validator('param', v.object({ area: v.string(), location: v.string(), region: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
