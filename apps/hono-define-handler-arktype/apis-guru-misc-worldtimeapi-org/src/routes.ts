import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DateTimeJsonResponseSchema = type({
  abbreviation: type('string').describe('the abbreviated name of the timezone'),
  client_ip: type('string').describe('the IP of the client making the request'),
  datetime: type('string').describe(
    'an ISO8601-valid string representing the current, local date/time',
  ),
  day_of_week: type('number.integer').describe('current day number of the week, where sunday is 0'),
  day_of_year: type('number.integer').describe('ordinal date of the current year'),
  dst: type('boolean').describe('flag indicating whether the local time is in daylight savings'),
  'dst_from?': type('string').describe(
    'an ISO8601-valid string representing the datetime when daylight savings started for this timezone',
  ),
  dst_offset: type('number.integer').describe(
    'the difference in seconds between the current local time and daylight saving time for the location',
  ),
  'dst_until?': type('string').describe(
    'an ISO8601-valid string representing the datetime when daylight savings will end for this timezone',
  ),
  'raw_offset?': type('number.integer').describe(
    'the difference in seconds between the current local time and the time in UTC, excluding any daylight saving difference (see dst_offset)',
  ),
  timezone: type('string').describe('timezone in `Area/Location` or `Area/Location/Region` format'),
  unixtime: type('number.integer').describe('number of seconds since the Epoch'),
  utc_datetime: type('string').describe(
    'an ISO8601-valid string representing the current date/time in UTC',
  ),
  utc_offset: type('string').describe('an ISO8601-valid string representing the offset from UTC'),
  week_number: type('number.integer').describe('the current week number'),
})

export type DateTimeJsonResponse = typeof DateTimeJsonResponseSchema.infer

export const DateTimeTextResponseSchema = type('string').describe(
  'time zone details, as per the DateTimeJsonResponse response, in the format `key: value`, one item per line',
)

export type DateTimeTextResponse = typeof DateTimeTextResponseSchema.infer

export const ErrorJsonResponseSchema = type({
  error: type('string').describe('details about the error encountered'),
})

export type ErrorJsonResponse = typeof ErrorJsonResponseSchema.infer

export const ErrorTextResponseSchema = type('string').describe(
  'details about the error encountered in plain text',
)

export type ErrorTextResponse = typeof ErrorTextResponseSchema.infer

export const ListJsonResponseSchema = type('string[]').describe('a list of available timezones')

export type ListJsonResponse = typeof ListJsonResponseSchema.infer

export const ListTextResponseSchema = type('string').describe(
  'a list of available timezones, one per line',
)

export type ListTextResponse = typeof ListTextResponseSchema.infer

export const ErrorJsonResponseResponse = {
  content: { 'application/json': { schema: ErrorJsonResponseSchema } },
  description: 'an error response in JSON format',
}
export const ErrorTextResponseResponse = {
  content: { 'text/plain': { schema: ErrorTextResponseSchema } },
  description: 'an error response in plain text',
}
export const SuccessfulDateTimeJsonResponseResponse = {
  content: { 'application/json': { schema: DateTimeJsonResponseSchema } },
  description: 'the current time for the timezone requested in JSON format',
}
export const SuccessfulDateTimeTextResponseResponse = {
  content: { 'text/plain': { schema: DateTimeTextResponseSchema } },
  description: 'the current time for the timezone requested in plain text',
}
export const SuccessfulListJsonResponseResponse = {
  content: { 'application/json': { schema: ListJsonResponseSchema } },
  description: 'the list of available timezones in JSON format',
}
export const SuccessfulListTextResponseResponse = {
  content: { 'text/plain': { schema: ListTextResponseSchema } },
  description: 'the list of available timezones in plain text',
}

export const getIpHandler = defineHandler({
  response: { '~standard': DateTimeJsonResponseSchema['~standard'] },
})

export const getIpIpv4Handler = defineHandler({
  param: { '~standard': type({ ipv4: 'string' })['~standard'] },
  response: { '~standard': DateTimeJsonResponseSchema['~standard'] },
})

export const getIpIpv4TxtHandler = defineHandler({
  param: { '~standard': type({ ipv4: 'string' })['~standard'] },
})

export const getIpTxtHandler = defineHandler({})

export const getTimezoneHandler = defineHandler({})

export const getTimezoneAreaHandler = defineHandler({
  param: { '~standard': type({ area: 'string' })['~standard'] },
  response: { '~standard': ListJsonResponseSchema['~standard'] },
})

export const getTimezoneAreaTxtHandler = defineHandler({
  param: { '~standard': type({ area: 'string' })['~standard'] },
})

export const getTimezoneAreaLocationHandler = defineHandler({
  param: { '~standard': type({ area: 'string', location: 'string' })['~standard'] },
  response: { '~standard': DateTimeJsonResponseSchema['~standard'] },
})

export const getTimezoneAreaLocationTxtHandler = defineHandler({
  param: { '~standard': type({ area: 'string', location: 'string' })['~standard'] },
})

export const getTimezoneAreaLocationRegionHandler = defineHandler({
  param: {
    '~standard': type({ area: 'string', location: 'string', region: 'string' })['~standard'],
  },
  response: { '~standard': DateTimeJsonResponseSchema['~standard'] },
})

export const getTimezoneAreaLocationRegionTxtHandler = defineHandler({
  param: {
    '~standard': type({ area: 'string', location: 'string', region: 'string' })['~standard'],
  },
})

export const getTimezoneTxtHandler = defineHandler({})
