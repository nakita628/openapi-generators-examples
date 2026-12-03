import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const JsonDocumentSchema = v.pipe(v.string(), v.metadata({ ref: 'JsonDocument' }))

export type JsonDocument = v.InferOutput<typeof JsonDocumentSchema>

export const DeleteThingShadowResponseSchema = v.pipe(
  v.pipe(
    v.object({
      payload: v.intersect([
        JsonDocumentSchema,
        v.pipe(v.any(), v.description('The state information, in JSON format.')),
      ]),
    }),
    v.description('The output from the DeleteThingShadow operation.'),
  ),
  v.metadata({ ref: 'DeleteThingShadowResponse' }),
)

export type DeleteThingShadowResponse = v.InferOutput<typeof DeleteThingShadowResponseSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedException' }),
)

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const InternalFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalFailureException' }),
)

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const MethodNotAllowedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MethodNotAllowedException' }),
)

export type MethodNotAllowedException = v.InferOutput<typeof MethodNotAllowedExceptionSchema>

export const UnsupportedDocumentEncodingExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedDocumentEncodingException' }),
)

export type UnsupportedDocumentEncodingException = v.InferOutput<
  typeof UnsupportedDocumentEncodingExceptionSchema
>

export const TopicSchema = v.pipe(v.string(), v.metadata({ ref: 'Topic' }))

export type Topic = v.InferOutput<typeof TopicSchema>

export const PayloadSchema = v.pipe(v.string(), v.metadata({ ref: 'Payload' }))

export type Payload = v.InferOutput<typeof PayloadSchema>

export const QosSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
  v.metadata({ ref: 'Qos' }),
)

export type Qos = v.InferOutput<typeof QosSchema>

export const TimestampSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const UserPropertiesBlobSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'UserPropertiesBlob' }),
)

export type UserPropertiesBlob = v.InferOutput<typeof UserPropertiesBlobSchema>

export const GetRetainedMessageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        topic: v.intersect([
          TopicSchema,
          v.pipe(
            v.any(),
            v.description('The topic name to which the retained message was published.'),
          ),
        ]),
        payload: v.intersect([
          PayloadSchema,
          v.pipe(
            v.any(),
            v.description('The Base64-encoded message payload of the retained message body.'),
          ),
        ]),
        qos: v.intersect([
          QosSchema,
          v.pipe(
            v.any(),
            v.description(
              'The quality of service (QoS) level used to publish the retained message.',
            ),
          ),
        ]),
        lastModifiedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
            ),
          ),
        ]),
        userProperties: v.intersect([
          UserPropertiesBlobSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A base64-encoded JSON string that includes an array of JSON objects, or null if the retained message doesn\'t include any user properties.</p> <p>The following example <code>userProperties</code> parameter is a JSON string that represents two user properties. Note that it will be base64-encoded:</p> <p> <code>[{"deviceName": "alpha"}, {"deviceCnt": "45"}]</code> </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('The output from the GetRetainedMessage operation.'),
  ),
  v.metadata({ ref: 'GetRetainedMessageResponse' }),
)

export type GetRetainedMessageResponse = v.InferOutput<typeof GetRetainedMessageResponseSchema>

export const GetThingShadowResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payload: v.intersect([
          JsonDocumentSchema,
          v.pipe(v.any(), v.description('The state information, in JSON format.')),
        ]),
      }),
    ),
    v.description('The output from the GetThingShadow operation.'),
  ),
  v.metadata({ ref: 'GetThingShadowResponse' }),
)

export type GetThingShadowResponse = v.InferOutput<typeof GetThingShadowResponseSchema>

export const ShadowNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ShadowName' }),
)

export type ShadowName = v.InferOutput<typeof ShadowNameSchema>

export const NamedShadowListSchema = v.pipe(
  v.array(ShadowNameSchema),
  v.metadata({ ref: 'NamedShadowList' }),
)

export type NamedShadowList = v.InferOutput<typeof NamedShadowListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListNamedShadowsForThingResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.intersect([
        NamedShadowListSchema,
        v.pipe(v.any(), v.description('The list of shadows for the specified thing.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          ),
        ),
      ]),
      timestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Epoch date and time the response was generated by IoT.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListNamedShadowsForThingResponse' }),
)

export type ListNamedShadowsForThingResponse = v.InferOutput<
  typeof ListNamedShadowsForThingResponseSchema
>

export const PayloadSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PayloadSize' }),
)

export type PayloadSize = v.InferOutput<typeof PayloadSizeSchema>

export const RetainedMessageSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        topic: v.intersect([
          TopicSchema,
          v.pipe(
            v.any(),
            v.description('The topic name to which the retained message was published.'),
          ),
        ]),
        payloadSize: v.intersect([
          PayloadSizeSchema,
          v.pipe(v.any(), v.description("The size of the retained message's payload in bytes.")),
        ]),
        qos: v.intersect([
          QosSchema,
          v.pipe(
            v.any(),
            v.description(
              'The quality of service (QoS) level used to publish the retained message.',
            ),
          ),
        ]),
        lastModifiedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about a single retained message.'),
  ),
  v.metadata({ ref: 'RetainedMessageSummary' }),
)

export type RetainedMessageSummary = v.InferOutput<typeof RetainedMessageSummarySchema>

export const RetainedMessageListSchema = v.pipe(
  v.array(RetainedMessageSummarySchema),
  v.metadata({ ref: 'RetainedMessageList' }),
)

export type RetainedMessageList = v.InferOutput<typeof RetainedMessageListSchema>

export const ListRetainedMessagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      retainedTopics: v.intersect([
        RetainedMessageListSchema,
        v.pipe(
          v.any(),
          v.description(
            "A summary list the account's retained messages. The information returned doesn't include the message payloads of the retained messages.",
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results, or null if there are no additional results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRetainedMessagesResponse' }),
)

export type ListRetainedMessagesResponse = v.InferOutput<typeof ListRetainedMessagesResponseSchema>

export const UpdateThingShadowResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payload: v.intersect([
          JsonDocumentSchema,
          v.pipe(v.any(), v.description('The state information, in JSON format.')),
        ]),
      }),
    ),
    v.description('The output from the UpdateThingShadow operation.'),
  ),
  v.metadata({ ref: 'UpdateThingShadowResponse' }),
)

export type UpdateThingShadowResponse = v.InferOutput<typeof UpdateThingShadowResponseSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const RequestEntityTooLargeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RequestEntityTooLargeException' }),
)

export type RequestEntityTooLargeException = v.InferOutput<
  typeof RequestEntityTooLargeExceptionSchema
>

export const ContentTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'ContentType' }))

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const CorrelationDataSchema = v.pipe(v.string(), v.metadata({ ref: 'CorrelationData' }))

export type CorrelationData = v.InferOutput<typeof CorrelationDataSchema>

export const ThingNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ThingName' }),
)

export type ThingName = v.InferOutput<typeof ThingNameSchema>

export const DeleteThingShadowRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The input for the DeleteThingShadow operation.')),
  v.metadata({ ref: 'DeleteThingShadowRequest' }),
)

export type DeleteThingShadowRequest = v.InferOutput<typeof DeleteThingShadowRequestSchema>

export const GetRetainedMessageRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The input for the GetRetainedMessage operation.')),
  v.metadata({ ref: 'GetRetainedMessageRequest' }),
)

export type GetRetainedMessageRequest = v.InferOutput<typeof GetRetainedMessageRequestSchema>

export const GetThingShadowRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The input for the GetThingShadow operation.')),
  v.metadata({ ref: 'GetThingShadowRequest' }),
)

export type GetThingShadowRequest = v.InferOutput<typeof GetThingShadowRequestSchema>

export const PageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'PageSize' }),
)

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const ListNamedShadowsForThingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListNamedShadowsForThingRequest' }),
)

export type ListNamedShadowsForThingRequest = v.InferOutput<
  typeof ListNamedShadowsForThingRequestSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListRetainedMessagesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRetainedMessagesRequest' }),
)

export type ListRetainedMessagesRequest = v.InferOutput<typeof ListRetainedMessagesRequestSchema>

export const MessageExpirySchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MessageExpiry' }),
)

export type MessageExpiry = v.InferOutput<typeof MessageExpirySchema>

export const PayloadFormatIndicatorSchema = v.pipe(
  v.picklist(['UNSPECIFIED_BYTES', 'UTF8_DATA']),
  v.metadata({ ref: 'PayloadFormatIndicator' }),
)

export type PayloadFormatIndicator = v.InferOutput<typeof PayloadFormatIndicatorSchema>

export const RetainSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Retain' }))

export type Retain = v.InferOutput<typeof RetainSchema>

export const UserPropertiesSchema = v.pipe(v.string(), v.metadata({ ref: 'UserProperties' }))

export type UserProperties = v.InferOutput<typeof UserPropertiesSchema>

export const ResponseTopicSchema = v.pipe(v.string(), v.metadata({ ref: 'ResponseTopic' }))

export type ResponseTopic = v.InferOutput<typeof ResponseTopicSchema>

export const PublishRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payload: v.intersect([
          PayloadSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('The input for the Publish operation.'),
  ),
  v.metadata({ ref: 'PublishRequest' }),
)

export type PublishRequest = v.InferOutput<typeof PublishRequestSchema>

export const UpdateThingShadowRequestSchema = v.pipe(
  v.pipe(
    v.object({
      payload: v.intersect([
        JsonDocumentSchema,
        v.pipe(v.any(), v.description('The state information, in JSON format.')),
      ]),
    }),
    v.description('The input for the UpdateThingShadow operation.'),
  ),
  v.metadata({ ref: 'UpdateThingShadowRequest' }),
)

export type UpdateThingShadowRequest = v.InferOutput<typeof UpdateThingShadowRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
