import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const DateTimeJsonResponseSchema = Type.Object(
  {
    abbreviation: Type.String({ description: 'the abbreviated name of the timezone' }),
    client_ip: Type.String({ description: 'the IP of the client making the request' }),
    datetime: Type.String({
      description: 'an ISO8601-valid string representing the current, local date/time',
    }),
    day_of_week: Type.Integer({ description: 'current day number of the week, where sunday is 0' }),
    day_of_year: Type.Integer({ description: 'ordinal date of the current year' }),
    dst: Type.Boolean({
      description: 'flag indicating whether the local time is in daylight savings',
    }),
    dst_from: Type.Optional(
      Type.String({
        description:
          'an ISO8601-valid string representing the datetime when daylight savings started for this timezone',
      }),
    ),
    dst_offset: Type.Integer({
      description:
        'the difference in seconds between the current local time and daylight saving time for the location',
    }),
    dst_until: Type.Optional(
      Type.String({
        description:
          'an ISO8601-valid string representing the datetime when daylight savings will end for this timezone',
      }),
    ),
    raw_offset: Type.Optional(
      Type.Integer({
        description:
          'the difference in seconds between the current local time and the time in UTC, excluding any daylight saving difference (see dst_offset)',
      }),
    ),
    timezone: Type.String({
      description: 'timezone in `Area/Location` or `Area/Location/Region` format',
    }),
    unixtime: Type.Integer({ description: 'number of seconds since the Epoch' }),
    utc_datetime: Type.String({
      description: 'an ISO8601-valid string representing the current date/time in UTC',
    }),
    utc_offset: Type.String({
      description: 'an ISO8601-valid string representing the offset from UTC',
    }),
    week_number: Type.Integer({ description: 'the current week number' }),
  },
  { ref: 'DateTimeJsonResponse' },
)

export type DateTimeJsonResponse = Static<typeof DateTimeJsonResponseSchema>

export const DateTimeTextResponseSchema = Type.String({
  ref: 'DateTimeTextResponse',
  description:
    'time zone details, as per the DateTimeJsonResponse response, in the format `key: value`, one item per line',
})

export type DateTimeTextResponse = Static<typeof DateTimeTextResponseSchema>

export const ErrorJsonResponseSchema = Type.Object(
  { error: Type.String({ description: 'details about the error encountered' }) },
  { ref: 'ErrorJsonResponse' },
)

export type ErrorJsonResponse = Static<typeof ErrorJsonResponseSchema>

export const ErrorTextResponseSchema = Type.String({
  ref: 'ErrorTextResponse',
  description: 'details about the error encountered in plain text',
})

export type ErrorTextResponse = Static<typeof ErrorTextResponseSchema>

export const ListJsonResponseSchema = Type.Array(Type.String(), {
  ref: 'ListJsonResponse',
  description: 'a list of available timezones',
})

export type ListJsonResponse = Static<typeof ListJsonResponseSchema>

export const ListTextResponseSchema = Type.String({
  ref: 'ListTextResponse',
  description: 'a list of available timezones, one per line',
})

export type ListTextResponse = Static<typeof ListTextResponseSchema>

export const ErrorJsonResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorJsonResponseSchema)) },
  },
  description: 'an error response in JSON format',
}
export const ErrorTextResponseResponse = {
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(ErrorTextResponseSchema)) } },
  description: 'an error response in plain text',
}
export const SuccessfulDateTimeJsonResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DateTimeJsonResponseSchema)) },
  },
  description: 'the current time for the timezone requested in JSON format',
}
export const SuccessfulDateTimeTextResponseResponse = {
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(DateTimeTextResponseSchema)) } },
  description: 'the current time for the timezone requested in plain text',
}
export const SuccessfulListJsonResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ListJsonResponseSchema)) } },
  description: 'the list of available timezones in JSON format',
}
export const SuccessfulListTextResponseResponse = {
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(ListTextResponseSchema)) } },
  description: 'the list of available timezones in plain text',
}
