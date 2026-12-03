import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const String50CharsSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))

export type String50Chars = v.InferOutput<typeof String50CharsSchema>

export const ISO8601TimestampSchema = v.string()

export type ISO8601Timestamp = v.InferOutput<typeof ISO8601TimestampSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const SessionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        String50CharsSchema,
        v.pipe(v.any(), v.description('A unique identifier for the session')),
      ]),
      duration: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The duration of the session.')),
      ]),
      startTimestamp: v.intersect([
        ISO8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time the event started in ISO 8601 standard date time format. For example, 2014-06-30T19:07:47.885Z',
          ),
        ),
      ]),
      stopTimestamp: v.intersect([
        ISO8601TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time the event terminated in ISO 8601 standard date time format. For example, 2014-06-30T19:07:47.885Z',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the session. Session information is required on ALL events.'),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const String10CharsSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10))

export type String10Chars = v.InferOutput<typeof String10CharsSchema>

export const String0to1000CharsSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(1000),
)

export type String0to1000Chars = v.InferOutput<typeof String0to1000CharsSchema>

export const MapOfStringToStringSchema = v.record(v.string(), String0to1000CharsSchema)

export type MapOfStringToString = v.InferOutput<typeof MapOfStringToStringSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const MapOfStringToNumberSchema = v.record(v.string(), DoubleSchema)

export type MapOfStringToNumber = v.InferOutput<typeof MapOfStringToNumberSchema>

export const EventSchema = v.pipe(
  v.object({
    eventType: v.intersect([
      String50CharsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name signifying an event that occurred in your app. This is used for grouping and aggregating like events together for reporting purposes.',
        ),
      ),
    ]),
    timestamp: v.intersect([
      ISO8601TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time the event occurred in ISO 8601 standard date time format. For example, 2014-06-30T19:07:47.885Z',
        ),
      ),
    ]),
    session: v.optional(
      v.intersect([
        SessionSchema,
        v.pipe(v.any(), v.description('The session the event occured within. ')),
      ]),
    ),
    version: v.optional(
      v.intersect([
        String10CharsSchema,
        v.pipe(v.any(), v.description('The version of the event.')),
      ]),
    ),
    attributes: v.optional(
      v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A collection of key-value pairs that give additional context to the event. The key-value pairs are specified by the developer.</p> <p>This collection can be empty or the attribute object can be omitted.</p>',
          ),
        ),
      ]),
    ),
    metrics: v.optional(
      v.intersect([
        MapOfStringToNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A collection of key-value pairs that gives additional, measurable context to the event. The key-value pairs are specified by the developer.</p> <p>This collection can be empty or the attribute object can be omitted.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('A JSON object representing a batch of unique event occurrences in your app.'),
)

export type Event = v.InferOutput<typeof EventSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const BadRequestExceptionSchema = v.pipe(
  v.partial(
    v.object({
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A text description associated with the BadRequestException object.'),
        ),
      ]),
    }),
  ),
  v.description('An exception object returned when a request fails.'),
)

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const EventListDefinitionSchema = v.array(EventSchema)

export type EventListDefinition = v.InferOutput<typeof EventListDefinitionSchema>

export const PutEventsInputSchema = v.pipe(
  v.object({
    events: v.intersect([
      EventListDefinitionSchema,
      v.pipe(v.any(), v.description('An array of Event JSON objects')),
    ]),
  }),
  v.description('A container for the data needed for a PutEvent operation'),
)

export type PutEventsInput = v.InferOutput<typeof PutEventsInputSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const post20140605EventsXAmzClientContextHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-client-context': v.string(),
    'x-amz-client-context-encoding': v.optional(v.string()),
  }),
  json: v.object({
    events: v.pipe(v.array(EventSchema), v.description('An array of Event JSON objects')),
  }),
})
