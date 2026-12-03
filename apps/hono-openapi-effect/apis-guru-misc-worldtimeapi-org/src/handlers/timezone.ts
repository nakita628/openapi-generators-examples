import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area.txt',
    describeRoute({
      responses: { '200': SuccessfulListTextResponseResponse, default: ErrorTextResponseResponse },
      summary: 'a listing of all timezones available for that area.',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String }))),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String, location: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String, location: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ area: Schema.String, location: Schema.String, region: Schema.String }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ area: Schema.String, location: Schema.String, region: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
