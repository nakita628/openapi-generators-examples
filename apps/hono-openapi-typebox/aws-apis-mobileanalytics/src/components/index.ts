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

export const String50CharsSchema = Type.String({
  ref: 'String50Chars',
  minLength: 1,
  maxLength: 50,
})

export type String50Chars = Static<typeof String50CharsSchema>

export const ISO8601TimestampSchema = Type.String({ ref: 'ISO8601Timestamp' })

export type ISO8601Timestamp = Static<typeof ISO8601TimestampSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const SessionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        String50CharsSchema,
        Type.Any({ description: 'A unique identifier for the session' }),
      ]),
    ),
    duration: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The duration of the session.' })]),
    ),
    startTimestamp: Type.Optional(
      Type.Intersect([
        ISO8601TimestampSchema,
        Type.Any({
          description:
            'The time the event started in ISO 8601 standard date time format. For example, 2014-06-30T19:07:47.885Z',
        }),
      ]),
    ),
    stopTimestamp: Type.Optional(
      Type.Intersect([
        ISO8601TimestampSchema,
        Type.Any({
          description:
            'The time the event terminated in ISO 8601 standard date time format. For example, 2014-06-30T19:07:47.885Z',
        }),
      ]),
    ),
  },
  {
    ref: 'Session',
    description: 'Describes the session. Session information is required on ALL events.',
  },
)

export type Session = Static<typeof SessionSchema>

export const String10CharsSchema = Type.String({
  ref: 'String10Chars',
  minLength: 1,
  maxLength: 10,
})

export type String10Chars = Static<typeof String10CharsSchema>

export const String0to1000CharsSchema = Type.String({
  ref: 'String0to1000Chars',
  minLength: 0,
  maxLength: 1000,
})

export type String0to1000Chars = Static<typeof String0to1000CharsSchema>

export const MapOfStringToStringSchema = Type.Record(Type.String(), String0to1000CharsSchema, {
  ref: 'MapOfStringToString',
  minProperties: 0,
  maxProperties: 50,
})

export type MapOfStringToString = Static<typeof MapOfStringToStringSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const MapOfStringToNumberSchema = Type.Record(Type.String(), DoubleSchema, {
  ref: 'MapOfStringToNumber',
  minProperties: 0,
  maxProperties: 50,
})

export type MapOfStringToNumber = Static<typeof MapOfStringToNumberSchema>

export const EventSchema = Type.Object(
  {
    eventType: Type.Intersect([
      String50CharsSchema,
      Type.Any({
        description:
          'A name signifying an event that occurred in your app. This is used for grouping and aggregating like events together for reporting purposes.',
      }),
    ]),
    timestamp: Type.Intersect([
      ISO8601TimestampSchema,
      Type.Any({
        description:
          'The time the event occurred in ISO 8601 standard date time format. For example, 2014-06-30T19:07:47.885Z',
      }),
    ]),
    session: Type.Optional(
      Type.Intersect([
        SessionSchema,
        Type.Any({ description: 'The session the event occured within. ' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([String10CharsSchema, Type.Any({ description: 'The version of the event.' })]),
    ),
    attributes: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            '<p>A collection of key-value pairs that give additional context to the event. The key-value pairs are specified by the developer.</p> <p>This collection can be empty or the attribute object can be omitted.</p>',
        }),
      ]),
    ),
    metrics: Type.Optional(
      Type.Intersect([
        MapOfStringToNumberSchema,
        Type.Any({
          description:
            '<p>A collection of key-value pairs that gives additional, measurable context to the event. The key-value pairs are specified by the developer.</p> <p>This collection can be empty or the attribute object can be omitted.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Event',
    description: 'A JSON object representing a batch of unique event occurrences in your app.',
  },
)

export type Event = Static<typeof EventSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const BadRequestExceptionSchema = Type.Object(
  {
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A text description associated with the BadRequestException object.',
        }),
      ]),
    ),
  },
  { ref: 'BadRequestException', description: 'An exception object returned when a request fails.' },
)

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const EventListDefinitionSchema = Type.Array(EventSchema, { ref: 'EventListDefinition' })

export type EventListDefinition = Static<typeof EventListDefinitionSchema>

export const PutEventsInputSchema = Type.Object(
  {
    events: Type.Intersect([
      EventListDefinitionSchema,
      Type.Any({ description: 'An array of Event JSON objects' }),
    ]),
  },
  {
    ref: 'PutEventsInput',
    description: 'A container for the data needed for a PutEvent operation',
  },
)

export type PutEventsInput = Static<typeof PutEventsInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
