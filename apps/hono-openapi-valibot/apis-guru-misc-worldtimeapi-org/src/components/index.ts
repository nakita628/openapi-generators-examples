import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DateTimeJsonResponseSchema = v.pipe(
  v.object({
    abbreviation: v.pipe(v.string(), v.description('the abbreviated name of the timezone')),
    client_ip: v.pipe(v.string(), v.description('the IP of the client making the request')),
    datetime: v.pipe(
      v.string(),
      v.description('an ISO8601-valid string representing the current, local date/time'),
    ),
    day_of_week: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('current day number of the week, where sunday is 0'),
    ),
    day_of_year: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ordinal date of the current year'),
    ),
    dst: v.pipe(
      v.boolean(),
      v.description('flag indicating whether the local time is in daylight savings'),
    ),
    dst_from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'an ISO8601-valid string representing the datetime when daylight savings started for this timezone',
        ),
      ),
    ),
    dst_offset: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'the difference in seconds between the current local time and daylight saving time for the location',
      ),
    ),
    dst_until: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'an ISO8601-valid string representing the datetime when daylight savings will end for this timezone',
        ),
      ),
    ),
    raw_offset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'the difference in seconds between the current local time and the time in UTC, excluding any daylight saving difference (see dst_offset)',
        ),
      ),
    ),
    timezone: v.pipe(
      v.string(),
      v.description('timezone in `Area/Location` or `Area/Location/Region` format'),
    ),
    unixtime: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('number of seconds since the Epoch'),
    ),
    utc_datetime: v.pipe(
      v.string(),
      v.description('an ISO8601-valid string representing the current date/time in UTC'),
    ),
    utc_offset: v.pipe(
      v.string(),
      v.description('an ISO8601-valid string representing the offset from UTC'),
    ),
    week_number: v.pipe(v.pipe(v.number(), v.integer()), v.description('the current week number')),
  }),
  v.metadata({ ref: 'DateTimeJsonResponse' }),
)

export type DateTimeJsonResponse = v.InferOutput<typeof DateTimeJsonResponseSchema>

export const DateTimeTextResponseSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'time zone details, as per the DateTimeJsonResponse response, in the format `key: value`, one item per line',
    ),
  ),
  v.metadata({ ref: 'DateTimeTextResponse' }),
)

export type DateTimeTextResponse = v.InferOutput<typeof DateTimeTextResponseSchema>

export const ErrorJsonResponseSchema = v.pipe(
  v.object({ error: v.pipe(v.string(), v.description('details about the error encountered')) }),
  v.metadata({ ref: 'ErrorJsonResponse' }),
)

export type ErrorJsonResponse = v.InferOutput<typeof ErrorJsonResponseSchema>

export const ErrorTextResponseSchema = v.pipe(
  v.pipe(v.string(), v.description('details about the error encountered in plain text')),
  v.metadata({ ref: 'ErrorTextResponse' }),
)

export type ErrorTextResponse = v.InferOutput<typeof ErrorTextResponseSchema>

export const ListJsonResponseSchema = v.pipe(
  v.pipe(v.array(v.string()), v.description('a list of available timezones')),
  v.metadata({ ref: 'ListJsonResponse' }),
)

export type ListJsonResponse = v.InferOutput<typeof ListJsonResponseSchema>

export const ListTextResponseSchema = v.pipe(
  v.pipe(v.string(), v.description('a list of available timezones, one per line')),
  v.metadata({ ref: 'ListTextResponse' }),
)

export type ListTextResponse = v.InferOutput<typeof ListTextResponseSchema>

export const ErrorJsonResponseResponse = {
  content: { 'application/json': { schema: resolver(ErrorJsonResponseSchema) } },
  description: 'an error response in JSON format',
}
export const ErrorTextResponseResponse = {
  content: { 'text/plain': { schema: resolver(ErrorTextResponseSchema) } },
  description: 'an error response in plain text',
}
export const SuccessfulDateTimeJsonResponseResponse = {
  content: { 'application/json': { schema: resolver(DateTimeJsonResponseSchema) } },
  description: 'the current time for the timezone requested in JSON format',
}
export const SuccessfulDateTimeTextResponseResponse = {
  content: { 'text/plain': { schema: resolver(DateTimeTextResponseSchema) } },
  description: 'the current time for the timezone requested in plain text',
}
export const SuccessfulListJsonResponseResponse = {
  content: { 'application/json': { schema: resolver(ListJsonResponseSchema) } },
  description: 'the list of available timezones in JSON format',
}
export const SuccessfulListTextResponseResponse = {
  content: { 'text/plain': { schema: resolver(ListTextResponseSchema) } },
  description: 'the list of available timezones in plain text',
}
