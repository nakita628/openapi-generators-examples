import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DateTimeJsonResponseSchema = z.object({
  abbreviation: z.string().meta({ description: 'the abbreviated name of the timezone' }),
  client_ip: z.string().meta({ description: 'the IP of the client making the request' }),
  datetime: z
    .string()
    .meta({ description: 'an ISO8601-valid string representing the current, local date/time' }),
  day_of_week: z.int().meta({ description: 'current day number of the week, where sunday is 0' }),
  day_of_year: z.int().meta({ description: 'ordinal date of the current year' }),
  dst: z
    .boolean()
    .meta({ description: 'flag indicating whether the local time is in daylight savings' }),
  dst_from: z
    .string()
    .meta({
      description:
        'an ISO8601-valid string representing the datetime when daylight savings started for this timezone',
    })
    .exactOptional(),
  dst_offset: z
    .int()
    .meta({
      description:
        'the difference in seconds between the current local time and daylight saving time for the location',
    }),
  dst_until: z
    .string()
    .meta({
      description:
        'an ISO8601-valid string representing the datetime when daylight savings will end for this timezone',
    })
    .exactOptional(),
  raw_offset: z
    .int()
    .meta({
      description:
        'the difference in seconds between the current local time and the time in UTC, excluding any daylight saving difference (see dst_offset)',
    })
    .exactOptional(),
  timezone: z
    .string()
    .meta({ description: 'timezone in `Area/Location` or `Area/Location/Region` format' }),
  unixtime: z.int().meta({ description: 'number of seconds since the Epoch' }),
  utc_datetime: z
    .string()
    .meta({ description: 'an ISO8601-valid string representing the current date/time in UTC' }),
  utc_offset: z
    .string()
    .meta({ description: 'an ISO8601-valid string representing the offset from UTC' }),
  week_number: z.int().meta({ description: 'the current week number' }),
})

export type DateTimeJsonResponse = z.infer<typeof DateTimeJsonResponseSchema>

export const DateTimeTextResponseSchema = z
  .string()
  .meta({
    description:
      'time zone details, as per the DateTimeJsonResponse response, in the format `key: value`, one item per line',
  })

export type DateTimeTextResponse = z.infer<typeof DateTimeTextResponseSchema>

export const ErrorJsonResponseSchema = z.object({
  error: z.string().meta({ description: 'details about the error encountered' }),
})

export type ErrorJsonResponse = z.infer<typeof ErrorJsonResponseSchema>

export const ErrorTextResponseSchema = z
  .string()
  .meta({ description: 'details about the error encountered in plain text' })

export type ErrorTextResponse = z.infer<typeof ErrorTextResponseSchema>

export const ListJsonResponseSchema = z
  .array(z.string())
  .meta({ description: 'a list of available timezones' })

export type ListJsonResponse = z.infer<typeof ListJsonResponseSchema>

export const ListTextResponseSchema = z
  .string()
  .meta({ description: 'a list of available timezones, one per line' })

export type ListTextResponse = z.infer<typeof ListTextResponseSchema>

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

export const getIpHandler = defineHandler({ response: DateTimeJsonResponseSchema })

export const getIpIpv4Handler = defineHandler({
  param: z.object({ ipv4: z.string() }),
  response: DateTimeJsonResponseSchema,
})

export const getIpIpv4TxtHandler = defineHandler({ param: z.object({ ipv4: z.string() }) })

export const getIpTxtHandler = defineHandler({})

export const getTimezoneHandler = defineHandler({})

export const getTimezoneAreaHandler = defineHandler({
  param: z.object({ area: z.string() }),
  response: ListJsonResponseSchema,
})

export const getTimezoneAreaTxtHandler = defineHandler({ param: z.object({ area: z.string() }) })

export const getTimezoneAreaLocationHandler = defineHandler({
  param: z.object({ area: z.string(), location: z.string() }),
  response: DateTimeJsonResponseSchema,
})

export const getTimezoneAreaLocationTxtHandler = defineHandler({
  param: z.object({ area: z.string(), location: z.string() }),
})

export const getTimezoneAreaLocationRegionHandler = defineHandler({
  param: z.object({ area: z.string(), location: z.string(), region: z.string() }),
  response: DateTimeJsonResponseSchema,
})

export const getTimezoneAreaLocationRegionTxtHandler = defineHandler({
  param: z.object({ area: z.string(), location: z.string(), region: z.string() }),
})

export const getTimezoneTxtHandler = defineHandler({})
