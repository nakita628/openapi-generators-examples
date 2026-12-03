import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const JsonDocumentSchema = v.string()

export type JsonDocument = v.InferOutput<typeof JsonDocumentSchema>

export const DeleteThingShadowResponseSchema = v.pipe(
  v.object({
    payload: v.intersect([
      JsonDocumentSchema,
      v.pipe(v.any(), v.description('The state information, in JSON format.')),
    ]),
  }),
  v.description('The output from the DeleteThingShadow operation.'),
)

export type DeleteThingShadowResponse = v.InferOutput<typeof DeleteThingShadowResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const MethodNotAllowedExceptionSchema = v.any()

export type MethodNotAllowedException = v.InferOutput<typeof MethodNotAllowedExceptionSchema>

export const UnsupportedDocumentEncodingExceptionSchema = v.any()

export type UnsupportedDocumentEncodingException = v.InferOutput<
  typeof UnsupportedDocumentEncodingExceptionSchema
>

export const TopicSchema = v.string()

export type Topic = v.InferOutput<typeof TopicSchema>

export const PayloadSchema = v.string()

export type Payload = v.InferOutput<typeof PayloadSchema>

export const QosSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1))

export type Qos = v.InferOutput<typeof QosSchema>

export const TimestampSchema = v.pipe(v.number(), v.integer())

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const UserPropertiesBlobSchema = v.string()

export type UserPropertiesBlob = v.InferOutput<typeof UserPropertiesBlobSchema>

export const GetRetainedMessageResponseSchema = v.pipe(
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
          v.description('The quality of service (QoS) level used to publish the retained message.'),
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
)

export type GetRetainedMessageResponse = v.InferOutput<typeof GetRetainedMessageResponseSchema>

export const GetThingShadowResponseSchema = v.pipe(
  v.partial(
    v.object({
      payload: v.intersect([
        JsonDocumentSchema,
        v.pipe(v.any(), v.description('The state information, in JSON format.')),
      ]),
    }),
  ),
  v.description('The output from the GetThingShadow operation.'),
)

export type GetThingShadowResponse = v.InferOutput<typeof GetThingShadowResponseSchema>

export const ShadowNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ShadowName = v.InferOutput<typeof ShadowNameSchema>

export const NamedShadowListSchema = v.array(ShadowNameSchema)

export type NamedShadowList = v.InferOutput<typeof NamedShadowListSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListNamedShadowsForThingResponseSchema = v.partial(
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
      v.pipe(v.any(), v.description('The Epoch date and time the response was generated by IoT.')),
    ]),
  }),
)

export type ListNamedShadowsForThingResponse = v.InferOutput<
  typeof ListNamedShadowsForThingResponseSchema
>

export const PayloadSizeSchema = v.pipe(v.number(), v.integer())

export type PayloadSize = v.InferOutput<typeof PayloadSizeSchema>

export const RetainedMessageSummarySchema = v.pipe(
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
          v.description('The quality of service (QoS) level used to publish the retained message.'),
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
)

export type RetainedMessageSummary = v.InferOutput<typeof RetainedMessageSummarySchema>

export const RetainedMessageListSchema = v.array(RetainedMessageSummarySchema)

export type RetainedMessageList = v.InferOutput<typeof RetainedMessageListSchema>

export const ListRetainedMessagesResponseSchema = v.partial(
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
)

export type ListRetainedMessagesResponse = v.InferOutput<typeof ListRetainedMessagesResponseSchema>

export const UpdateThingShadowResponseSchema = v.pipe(
  v.partial(
    v.object({
      payload: v.intersect([
        JsonDocumentSchema,
        v.pipe(v.any(), v.description('The state information, in JSON format.')),
      ]),
    }),
  ),
  v.description('The output from the UpdateThingShadow operation.'),
)

export type UpdateThingShadowResponse = v.InferOutput<typeof UpdateThingShadowResponseSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const RequestEntityTooLargeExceptionSchema = v.any()

export type RequestEntityTooLargeException = v.InferOutput<
  typeof RequestEntityTooLargeExceptionSchema
>

export const ContentTypeSchema = v.string()

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const CorrelationDataSchema = v.string()

export type CorrelationData = v.InferOutput<typeof CorrelationDataSchema>

export const ThingNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ThingName = v.InferOutput<typeof ThingNameSchema>

export const DeleteThingShadowRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the DeleteThingShadow operation.'),
)

export type DeleteThingShadowRequest = v.InferOutput<typeof DeleteThingShadowRequestSchema>

export const GetRetainedMessageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the GetRetainedMessage operation.'),
)

export type GetRetainedMessageRequest = v.InferOutput<typeof GetRetainedMessageRequestSchema>

export const GetThingShadowRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for the GetThingShadow operation.'),
)

export type GetThingShadowRequest = v.InferOutput<typeof GetThingShadowRequestSchema>

export const PageSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const ListNamedShadowsForThingRequestSchema = v.partial(v.object({}))

export type ListNamedShadowsForThingRequest = v.InferOutput<
  typeof ListNamedShadowsForThingRequestSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListRetainedMessagesRequestSchema = v.partial(v.object({}))

export type ListRetainedMessagesRequest = v.InferOutput<typeof ListRetainedMessagesRequestSchema>

export const MessageExpirySchema = v.pipe(v.number(), v.integer())

export type MessageExpiry = v.InferOutput<typeof MessageExpirySchema>

export const PayloadFormatIndicatorSchema = v.picklist(['UNSPECIFIED_BYTES', 'UTF8_DATA'])

export type PayloadFormatIndicator = v.InferOutput<typeof PayloadFormatIndicatorSchema>

export const RetainSchema = v.boolean()

export type Retain = v.InferOutput<typeof RetainSchema>

export const UserPropertiesSchema = v.string()

export type UserProperties = v.InferOutput<typeof UserPropertiesSchema>

export const ResponseTopicSchema = v.string()

export type ResponseTopic = v.InferOutput<typeof ResponseTopicSchema>

export const PublishRequestSchema = v.pipe(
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
)

export type PublishRequest = v.InferOutput<typeof PublishRequestSchema>

export const UpdateThingShadowRequestSchema = v.pipe(
  v.object({
    payload: v.intersect([
      JsonDocumentSchema,
      v.pipe(v.any(), v.description('The state information, in JSON format.')),
    ]),
  }),
  v.description('The input for the UpdateThingShadow operation.'),
)

export type UpdateThingShadowRequest = v.InferOutput<typeof UpdateThingShadowRequestSchema>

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

export const getThingsThingNameShadowHandler = defineHandler({
  param: v.object({
    thingName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9:_-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      name: v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetThingShadowResponseSchema,
})

export const postThingsThingNameShadowHandler = defineHandler({
  param: v.object({
    thingName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9:_-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      name: v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    payload: v.pipe(v.string(), v.description('The state information, in JSON format.')),
  }),
  response: UpdateThingShadowResponseSchema,
})

export const deleteThingsThingNameShadowHandler = defineHandler({
  param: v.object({
    thingName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9:_-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      name: v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteThingShadowResponseSchema,
})

export const getRetainedMessageTopicHandler = defineHandler({
  param: v.object({ topic: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetRetainedMessageResponseSchema,
})

export const getRetainedMessageHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(200),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListRetainedMessagesResponseSchema,
})

export const getApiThingsShadowListNamedShadowsForThingThingNameHandler = defineHandler({
  param: v.object({
    thingName: v.pipe(
      v.string(),
      v.regex(/[a-zA-Z0-9:_-]+/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListNamedShadowsForThingResponseSchema,
})

export const postTopicsTopicHandler = defineHandler({
  param: v.object({ topic: v.string() }),
  query: v.partial(
    v.object({
      qos: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1),
      ),
      retain: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      contentType: v.string(),
      responseTopic: v.string(),
      messageExpiry: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-mqtt5-user-properties': v.string(),
      'x-amz-mqtt5-payload-format-indicator': v.picklist(['UNSPECIFIED_BYTES', 'UTF8_DATA']),
      'x-amz-mqtt5-correlation-data': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      payload: v.pipe(
        v.string(),
        v.description(
          '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
        ),
      ),
    }),
  ),
})
