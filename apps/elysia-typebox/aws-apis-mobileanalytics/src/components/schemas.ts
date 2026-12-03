import { t } from 'elysia'

export const String50CharsSchema = t.String({ minLength: 1, maxLength: 50 })

export const ISO8601TimestampSchema = t.String()

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const SessionSchema = t.Object(
  {
    id: t.Optional(t.Intersect([String50CharsSchema, t.Unknown()])),
    duration: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    startTimestamp: t.Optional(t.Intersect([ISO8601TimestampSchema, t.Unknown()])),
    stopTimestamp: t.Optional(t.Intersect([ISO8601TimestampSchema, t.Unknown()])),
  },
  { description: 'Describes the session. Session information is required on ALL events.' },
)

export const String10CharsSchema = t.String({ minLength: 1, maxLength: 10 })

export const String0to1000CharsSchema = t.String({ minLength: 0, maxLength: 1000 })

export const MapOfStringToStringSchema = t.Record(t.String(), String0to1000CharsSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const DoubleSchema = t.Number({ format: 'double' })

export const MapOfStringToNumberSchema = t.Record(t.String(), DoubleSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const EventSchema = t.Object(
  {
    eventType: t.Intersect([String50CharsSchema, t.Unknown()]),
    timestamp: t.Intersect([ISO8601TimestampSchema, t.Unknown()]),
    session: t.Optional(t.Intersect([SessionSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([String10CharsSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
    metrics: t.Optional(t.Intersect([MapOfStringToNumberSchema, t.Unknown()])),
  },
  { description: 'A JSON object representing a batch of unique event occurrences in your app.' },
)

export const StringSchema = t.String()

export const BadRequestExceptionSchema = t.Object(
  { message: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'An exception object returned when a request fails.' },
)

export const EventListDefinitionSchema = t.Array(EventSchema)

export const PutEventsInputSchema = t.Object(
  { events: t.Intersect([EventListDefinitionSchema, t.Unknown()]) },
  {
    title: 'PutEventsInput',
    description: 'A container for the data needed for a PutEvent operation',
  },
)
