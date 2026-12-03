import { Elysia } from 'elysia'
import {
  DateTimeJsonResponseSchema,
  ErrorJsonResponseSchema,
  ListJsonResponseSchema,
} from '../../components/schemas'
import { TimezoneModel } from './model'

export const timezone = new Elysia()
  .model({
    DateTimeJsonResponse: DateTimeJsonResponseSchema,
    ErrorJsonResponse: ErrorJsonResponseSchema,
    ListJsonResponse: ListJsonResponseSchema,
  })
  .get('/timezone', () => { throw new Error('Not implemented') }, {
    response: { default: 'ListJsonResponse' },
    detail: { tags: [], summary: 'a listing of all timezones.', operationId: 'getTimezone' },
  })
  .get('/timezone/:area', ({ params }) => { throw new Error('Not implemented') }, {
    params: TimezoneModel.getTimezoneByAreaParams,
    response: { 200: 'ListJsonResponse', default: 'ErrorJsonResponse' },
    detail: {
      tags: [],
      summary: 'a listing of all timezones available for that area.',
      operationId: 'getTimezoneByArea',
    },
  })
  .get('/timezone/:area/:location', ({ params }) => { throw new Error('Not implemented') }, {
    params: TimezoneModel.getTimezoneByAreaByLocationParams,
    response: { 200: 'DateTimeJsonResponse', default: 'ErrorJsonResponse' },
    detail: {
      tags: [],
      summary: 'request the current time for a timezone.',
      operationId: 'getTimezoneByAreaByLocation',
    },
  })
  .get('/timezone/:area/:location/:region', ({ params }) => { throw new Error('Not implemented') }, {
    params: TimezoneModel.getTimezoneByAreaByLocationByRegionParams,
    response: { 200: 'DateTimeJsonResponse', default: 'ErrorJsonResponse' },
    detail: {
      tags: [],
      summary: 'request the current time for a timezone.',
      operationId: 'getTimezoneByAreaByLocationByRegion',
    },
  })
