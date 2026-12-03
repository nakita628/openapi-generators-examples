import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const DateTimeJsonResponseSchema = Schema.Struct({
  abbreviation: Schema.String.annotate({ description: 'the abbreviated name of the timezone' }),
  client_ip: Schema.String.annotate({ description: 'the IP of the client making the request' }),
  datetime: Schema.String.annotate({
    description: 'an ISO8601-valid string representing the current, local date/time',
  }),
  day_of_week: Schema.Number.check(Schema.isInt()).annotate({
    description: 'current day number of the week, where sunday is 0',
  }),
  day_of_year: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ordinal date of the current year',
  }),
  dst: Schema.Boolean.annotate({
    description: 'flag indicating whether the local time is in daylight savings',
  }),
  dst_from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'an ISO8601-valid string representing the datetime when daylight savings started for this timezone',
    }),
  ),
  dst_offset: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'the difference in seconds between the current local time and daylight saving time for the location',
  }),
  dst_until: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'an ISO8601-valid string representing the datetime when daylight savings will end for this timezone',
    }),
  ),
  raw_offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the difference in seconds between the current local time and the time in UTC, excluding any daylight saving difference (see dst_offset)',
    }),
  ),
  timezone: Schema.String.annotate({
    description: 'timezone in `Area/Location` or `Area/Location/Region` format',
  }),
  unixtime: Schema.Number.check(Schema.isInt()).annotate({
    description: 'number of seconds since the Epoch',
  }),
  utc_datetime: Schema.String.annotate({
    description: 'an ISO8601-valid string representing the current date/time in UTC',
  }),
  utc_offset: Schema.String.annotate({
    description: 'an ISO8601-valid string representing the offset from UTC',
  }),
  week_number: Schema.Number.check(Schema.isInt()).annotate({
    description: 'the current week number',
  }),
})

export type DateTimeJsonResponse = Schema.Schema.Type<typeof DateTimeJsonResponseSchema>

export const DateTimeTextResponseSchema = Schema.String.annotate({
  description:
    'time zone details, as per the DateTimeJsonResponse response, in the format `key: value`, one item per line',
})

export type DateTimeTextResponse = Schema.Schema.Type<typeof DateTimeTextResponseSchema>

export const ErrorJsonResponseSchema = Schema.Struct({
  error: Schema.String.annotate({ description: 'details about the error encountered' }),
})

export type ErrorJsonResponse = Schema.Schema.Type<typeof ErrorJsonResponseSchema>

export const ErrorTextResponseSchema = Schema.String.annotate({
  description: 'details about the error encountered in plain text',
})

export type ErrorTextResponse = Schema.Schema.Type<typeof ErrorTextResponseSchema>

export const ListJsonResponseSchema = Schema.Array(Schema.String).annotate({
  description: 'a list of available timezones',
})

export type ListJsonResponse = Schema.Schema.Type<typeof ListJsonResponseSchema>

export const ListTextResponseSchema = Schema.String.annotate({
  description: 'a list of available timezones, one per line',
})

export type ListTextResponse = Schema.Schema.Type<typeof ListTextResponseSchema>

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
  response: Schema.toStandardSchemaV1(DateTimeJsonResponseSchema),
})

export const getIpIpv4Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ipv4: Schema.String })),
  response: Schema.toStandardSchemaV1(DateTimeJsonResponseSchema),
})

export const getIpIpv4TxtHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ipv4: Schema.String })),
})

export const getIpTxtHandler = defineHandler({})

export const getTimezoneHandler = defineHandler({})

export const getTimezoneAreaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String })),
  response: Schema.toStandardSchemaV1(ListJsonResponseSchema),
})

export const getTimezoneAreaTxtHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String })),
})

export const getTimezoneAreaLocationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String, location: Schema.String })),
  response: Schema.toStandardSchemaV1(DateTimeJsonResponseSchema),
})

export const getTimezoneAreaLocationTxtHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String, location: Schema.String })),
})

export const getTimezoneAreaLocationRegionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ area: Schema.String, location: Schema.String, region: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DateTimeJsonResponseSchema),
})

export const getTimezoneAreaLocationRegionTxtHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ area: Schema.String, location: Schema.String, region: Schema.String }),
  ),
})

export const getTimezoneTxtHandler = defineHandler({})
