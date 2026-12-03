import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const JsonDocumentSchema = type('string').configure({ ref: 'JsonDocument' })

export type JsonDocument = typeof JsonDocumentSchema.infer

export const DeleteThingShadowResponseSchema = type({
  payload: type(JsonDocumentSchema).and(
    type('unknown').describe('The state information, in JSON format.'),
  ),
})
  .describe('The output from the DeleteThingShadow operation.')
  .configure({ ref: 'DeleteThingShadowResponse' })

export type DeleteThingShadowResponse = typeof DeleteThingShadowResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown').configure({
  ref: 'UnauthorizedException',
})

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ServiceUnavailableException',
})

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown').configure({
  ref: 'InternalFailureException',
})

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const MethodNotAllowedExceptionSchema = type('unknown').configure({
  ref: 'MethodNotAllowedException',
})

export type MethodNotAllowedException = typeof MethodNotAllowedExceptionSchema.infer

export const UnsupportedDocumentEncodingExceptionSchema = type('unknown').configure({
  ref: 'UnsupportedDocumentEncodingException',
})

export type UnsupportedDocumentEncodingException =
  typeof UnsupportedDocumentEncodingExceptionSchema.infer

export const TopicSchema = type('string').configure({ ref: 'Topic' })

export type Topic = typeof TopicSchema.infer

export const PayloadSchema = type('string').configure({ ref: 'Payload' })

export type Payload = typeof PayloadSchema.infer

export const QosSchema = type('number.integer >= 0 & number.integer <= 1').configure({ ref: 'Qos' })

export type Qos = typeof QosSchema.infer

export const TimestampSchema = type('number.integer').configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const UserPropertiesBlobSchema = type('string').configure({ ref: 'UserPropertiesBlob' })

export type UserPropertiesBlob = typeof UserPropertiesBlobSchema.infer

export const GetRetainedMessageResponseSchema = type({
  'topic?': type(TopicSchema).and(
    type('unknown').describe('The topic name to which the retained message was published.'),
  ),
  'payload?': type(PayloadSchema).and(
    type('unknown').describe('The Base64-encoded message payload of the retained message body.'),
  ),
  'qos?': type(QosSchema).and(
    type('unknown').describe(
      'The quality of service (QoS) level used to publish the retained message.',
    ),
  ),
  'lastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
    ),
  ),
  'userProperties?': type(UserPropertiesBlobSchema).and(
    type('unknown').describe(
      '<p>A base64-encoded JSON string that includes an array of JSON objects, or null if the retained message doesn\'t include any user properties.</p> <p>The following example <code>userProperties</code> parameter is a JSON string that represents two user properties. Note that it will be base64-encoded:</p> <p> <code>[{"deviceName": "alpha"}, {"deviceCnt": "45"}]</code> </p>',
    ),
  ),
})
  .describe('The output from the GetRetainedMessage operation.')
  .configure({ ref: 'GetRetainedMessageResponse' })

export type GetRetainedMessageResponse = typeof GetRetainedMessageResponseSchema.infer

export const GetThingShadowResponseSchema = type({
  'payload?': type(JsonDocumentSchema).and(
    type('unknown').describe('The state information, in JSON format.'),
  ),
})
  .describe('The output from the GetThingShadow operation.')
  .configure({ ref: 'GetThingShadowResponse' })

export type GetThingShadowResponse = typeof GetThingShadowResponseSchema.infer

export const ShadowNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ShadowName' })

export type ShadowName = typeof ShadowNameSchema.infer

export const NamedShadowListSchema = type(ShadowNameSchema)
  .array()
  .configure({ ref: 'NamedShadowList' })

export type NamedShadowList = typeof NamedShadowListSchema.infer

export const NextTokenSchema = type('string').configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ListNamedShadowsForThingResponseSchema = type({
  'results?': type(NamedShadowListSchema).and(
    type('unknown').describe('The list of shadows for the specified thing.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
  'timestamp?': type(TimestampSchema).and(
    type('unknown').describe('The Epoch date and time the response was generated by IoT.'),
  ),
}).configure({ ref: 'ListNamedShadowsForThingResponse' })

export type ListNamedShadowsForThingResponse = typeof ListNamedShadowsForThingResponseSchema.infer

export const PayloadSizeSchema = type('number.integer').configure({ ref: 'PayloadSize' })

export type PayloadSize = typeof PayloadSizeSchema.infer

export const RetainedMessageSummarySchema = type({
  'topic?': type(TopicSchema).and(
    type('unknown').describe('The topic name to which the retained message was published.'),
  ),
  'payloadSize?': type(PayloadSizeSchema).and(
    type('unknown').describe("The size of the retained message's payload in bytes."),
  ),
  'qos?': type(QosSchema).and(
    type('unknown').describe(
      'The quality of service (QoS) level used to publish the retained message.',
    ),
  ),
  'lastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
    ),
  ),
})
  .describe('Information about a single retained message.')
  .configure({ ref: 'RetainedMessageSummary' })

export type RetainedMessageSummary = typeof RetainedMessageSummarySchema.infer

export const RetainedMessageListSchema = type(RetainedMessageSummarySchema)
  .array()
  .configure({ ref: 'RetainedMessageList' })

export type RetainedMessageList = typeof RetainedMessageListSchema.infer

export const ListRetainedMessagesResponseSchema = type({
  'retainedTopics?': type(RetainedMessageListSchema).and(
    type('unknown').describe(
      "A summary list the account's retained messages. The information returned doesn't include the message payloads of the retained messages.",
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
}).configure({ ref: 'ListRetainedMessagesResponse' })

export type ListRetainedMessagesResponse = typeof ListRetainedMessagesResponseSchema.infer

export const UpdateThingShadowResponseSchema = type({
  'payload?': type(JsonDocumentSchema).and(
    type('unknown').describe('The state information, in JSON format.'),
  ),
})
  .describe('The output from the UpdateThingShadow operation.')
  .configure({ ref: 'UpdateThingShadowResponse' })

export type UpdateThingShadowResponse = typeof UpdateThingShadowResponseSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const RequestEntityTooLargeExceptionSchema = type('unknown').configure({
  ref: 'RequestEntityTooLargeException',
})

export type RequestEntityTooLargeException = typeof RequestEntityTooLargeExceptionSchema.infer

export const ContentTypeSchema = type('string').configure({ ref: 'ContentType' })

export type ContentType = typeof ContentTypeSchema.infer

export const CorrelationDataSchema = type('string').configure({ ref: 'CorrelationData' })

export type CorrelationData = typeof CorrelationDataSchema.infer

export const ThingNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ThingName' })

export type ThingName = typeof ThingNameSchema.infer

export const DeleteThingShadowRequestSchema = type({})
  .describe('The input for the DeleteThingShadow operation.')
  .configure({ ref: 'DeleteThingShadowRequest' })

export type DeleteThingShadowRequest = typeof DeleteThingShadowRequestSchema.infer

export const GetRetainedMessageRequestSchema = type({})
  .describe('The input for the GetRetainedMessage operation.')
  .configure({ ref: 'GetRetainedMessageRequest' })

export type GetRetainedMessageRequest = typeof GetRetainedMessageRequestSchema.infer

export const GetThingShadowRequestSchema = type({})
  .describe('The input for the GetThingShadow operation.')
  .configure({ ref: 'GetThingShadowRequest' })

export type GetThingShadowRequest = typeof GetThingShadowRequestSchema.infer

export const PageSizeSchema = type('number.integer >= 1 & number.integer <= 100').configure({
  ref: 'PageSize',
})

export type PageSize = typeof PageSizeSchema.infer

export const ListNamedShadowsForThingRequestSchema = type({}).configure({
  ref: 'ListNamedShadowsForThingRequest',
})

export type ListNamedShadowsForThingRequest = typeof ListNamedShadowsForThingRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 200').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListRetainedMessagesRequestSchema = type({}).configure({
  ref: 'ListRetainedMessagesRequest',
})

export type ListRetainedMessagesRequest = typeof ListRetainedMessagesRequestSchema.infer

export const MessageExpirySchema = type('number.integer').configure({ ref: 'MessageExpiry' })

export type MessageExpiry = typeof MessageExpirySchema.infer

export const PayloadFormatIndicatorSchema = type("'UNSPECIFIED_BYTES' | 'UTF8_DATA'").configure({
  ref: 'PayloadFormatIndicator',
})

export type PayloadFormatIndicator = typeof PayloadFormatIndicatorSchema.infer

export const RetainSchema = type('boolean').configure({ ref: 'Retain' })

export type Retain = typeof RetainSchema.infer

export const UserPropertiesSchema = type('string').configure({ ref: 'UserProperties' })

export type UserProperties = typeof UserPropertiesSchema.infer

export const ResponseTopicSchema = type('string').configure({ ref: 'ResponseTopic' })

export type ResponseTopic = typeof ResponseTopicSchema.infer

export const PublishRequestSchema = type({
  'payload?': type(PayloadSchema).and(
    type('unknown').describe(
      '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
    ),
  ),
})
  .describe('The input for the Publish operation.')
  .configure({ ref: 'PublishRequest' })

export type PublishRequest = typeof PublishRequestSchema.infer

export const UpdateThingShadowRequestSchema = type({
  payload: type(JsonDocumentSchema).and(
    type('unknown').describe('The state information, in JSON format.'),
  ),
})
  .describe('The input for the UpdateThingShadow operation.')
  .configure({ ref: 'UpdateThingShadowRequest' })

export type UpdateThingShadowRequest = typeof UpdateThingShadowRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
