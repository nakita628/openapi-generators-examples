import { t } from 'elysia'

export const DateTimeJsonResponseSchema = t.Object({
  abbreviation: t.String({ description: 'the abbreviated name of the timezone' }),
  client_ip: t.String({ description: 'the IP of the client making the request' }),
  datetime: t.String({
    description: 'an ISO8601-valid string representing the current, local date/time',
  }),
  day_of_week: t.Integer({
    maximum: 9007199254740991,
    description: 'current day number of the week, where sunday is 0',
  }),
  day_of_year: t.Integer({
    maximum: 9007199254740991,
    description: 'ordinal date of the current year',
  }),
  dst: t.Boolean({ description: 'flag indicating whether the local time is in daylight savings' }),
  dst_from: t.Optional(
    t.String({
      description:
        'an ISO8601-valid string representing the datetime when daylight savings started for this timezone',
    }),
  ),
  dst_offset: t.Integer({
    maximum: 9007199254740991,
    description:
      'the difference in seconds between the current local time and daylight saving time for the location',
  }),
  dst_until: t.Optional(
    t.String({
      description:
        'an ISO8601-valid string representing the datetime when daylight savings will end for this timezone',
    }),
  ),
  raw_offset: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'the difference in seconds between the current local time and the time in UTC, excluding any daylight saving difference (see dst_offset)',
    }),
  ),
  timezone: t.String({
    description: 'timezone in `Area/Location` or `Area/Location/Region` format',
  }),
  unixtime: t.Integer({
    maximum: 9007199254740991,
    description: 'number of seconds since the Epoch',
  }),
  utc_datetime: t.String({
    description: 'an ISO8601-valid string representing the current date/time in UTC',
  }),
  utc_offset: t.String({ description: 'an ISO8601-valid string representing the offset from UTC' }),
  week_number: t.Integer({ maximum: 9007199254740991, description: 'the current week number' }),
})

export const DateTimeTextResponseSchema = t.String({
  description:
    'time zone details, as per the DateTimeJsonResponse response, in the format `key: value`, one item per line',
})

export const ErrorJsonResponseSchema = t.Object({
  error: t.String({ description: 'details about the error encountered' }),
})

export const ErrorTextResponseSchema = t.String({
  description: 'details about the error encountered in plain text',
})

export const ListJsonResponseSchema = t.Array(t.String(), {
  description: 'a list of available timezones',
})

export const ListTextResponseSchema = t.String({
  description: 'a list of available timezones, one per line',
})
