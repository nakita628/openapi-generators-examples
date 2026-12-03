import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const String50CharsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type String50Chars = typeof String50CharsSchema.infer

export const ISO8601TimestampSchema = type('string')

export type ISO8601Timestamp = typeof ISO8601TimestampSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const SessionSchema = type({
  'id?': type(String50CharsSchema).and(
    type('unknown').describe('A unique identifier for the session'),
  ),
  'duration?': type(LongSchema).and(type('unknown').describe('The duration of the session.')),
  'startTimestamp?': type(ISO8601TimestampSchema).and(
    type('unknown').describe(
      'The time the event started in ISO 8601 standard date time format. For example, 2014-06-30T19:07:47.885Z',
    ),
  ),
  'stopTimestamp?': type(ISO8601TimestampSchema).and(
    type('unknown').describe(
      'The time the event terminated in ISO 8601 standard date time format. For example, 2014-06-30T19:07:47.885Z',
    ),
  ),
}).describe('Describes the session. Session information is required on ALL events.')

export type Session = typeof SessionSchema.infer

export const String10CharsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type String10Chars = typeof String10CharsSchema.infer

export const String0to1000CharsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type String0to1000Chars = typeof String0to1000CharsSchema.infer

export const MapOfStringToStringSchema = type({ '[string]': String0to1000CharsSchema })

export type MapOfStringToString = typeof MapOfStringToStringSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const MapOfStringToNumberSchema = type({ '[string]': DoubleSchema })

export type MapOfStringToNumber = typeof MapOfStringToNumberSchema.infer

export const EventSchema = type({
  eventType: type(String50CharsSchema).and(
    type('unknown').describe(
      'A name signifying an event that occurred in your app. This is used for grouping and aggregating like events together for reporting purposes.',
    ),
  ),
  timestamp: type(ISO8601TimestampSchema).and(
    type('unknown').describe(
      'The time the event occurred in ISO 8601 standard date time format. For example, 2014-06-30T19:07:47.885Z',
    ),
  ),
  'session?': type(SessionSchema).and(
    type('unknown').describe('The session the event occured within. '),
  ),
  'version?': type(String10CharsSchema).and(type('unknown').describe('The version of the event.')),
  'attributes?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      '<p>A collection of key-value pairs that give additional context to the event. The key-value pairs are specified by the developer.</p> <p>This collection can be empty or the attribute object can be omitted.</p>',
    ),
  ),
  'metrics?': type(MapOfStringToNumberSchema).and(
    type('unknown').describe(
      '<p>A collection of key-value pairs that gives additional, measurable context to the event. The key-value pairs are specified by the developer.</p> <p>This collection can be empty or the attribute object can be omitted.</p>',
    ),
  ),
}).describe('A JSON object representing a batch of unique event occurrences in your app.')

export type Event = typeof EventSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const BadRequestExceptionSchema = type({
  'message?': type(StringSchema).and(
    type('unknown').describe('A text description associated with the BadRequestException object.'),
  ),
}).describe('An exception object returned when a request fails.')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const EventListDefinitionSchema = type(EventSchema).array()

export type EventListDefinition = typeof EventListDefinitionSchema.infer

export const PutEventsInputSchema = type({
  events: type(EventListDefinitionSchema).and(
    type('unknown').describe('An array of Event JSON objects'),
  ),
}).describe('A container for the data needed for a PutEvent operation')

export type PutEventsInput = typeof PutEventsInputSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const post20140605EventsXAmzClientContextHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-client-context': 'string',
      'x-amz-client-context-encoding?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      events: type(EventSchema).array().describe('An array of Event JSON objects'),
    })['~standard'],
  },
})
