import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const JsonDocumentSchema = z.string()

export type JsonDocument = z.infer<typeof JsonDocumentSchema>

export const DeleteThingShadowResponseSchema = z
  .object({
    payload: z.intersection(
      JsonDocumentSchema,
      z.any().meta({ description: 'The state information, in JSON format.' }),
    ),
  })
  .meta({ description: 'The output from the DeleteThingShadow operation.' })

export type DeleteThingShadowResponse = z.infer<typeof DeleteThingShadowResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const MethodNotAllowedExceptionSchema = z.any()

export type MethodNotAllowedException = z.infer<typeof MethodNotAllowedExceptionSchema>

export const UnsupportedDocumentEncodingExceptionSchema = z.any()

export type UnsupportedDocumentEncodingException = z.infer<
  typeof UnsupportedDocumentEncodingExceptionSchema
>

export const TopicSchema = z.string()

export type Topic = z.infer<typeof TopicSchema>

export const PayloadSchema = z.string()

export type Payload = z.infer<typeof PayloadSchema>

export const QosSchema = z.int().min(0).max(1)

export type Qos = z.infer<typeof QosSchema>

export const TimestampSchema = z.int()

export type Timestamp = z.infer<typeof TimestampSchema>

export const UserPropertiesBlobSchema = z.string()

export type UserPropertiesBlob = z.infer<typeof UserPropertiesBlobSchema>

export const GetRetainedMessageResponseSchema = z
  .object({
    topic: z
      .intersection(
        TopicSchema,
        z
          .any()
          .meta({ description: 'The topic name to which the retained message was published.' }),
      )
      .exactOptional(),
    payload: z
      .intersection(
        PayloadSchema,
        z
          .any()
          .meta({
            description: 'The Base64-encoded message payload of the retained message body.',
          }),
      )
      .exactOptional(),
    qos: z
      .intersection(
        QosSchema,
        z
          .any()
          .meta({
            description: 'The quality of service (QoS) level used to publish the retained message.',
          }),
      )
      .exactOptional(),
    lastModifiedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
          }),
      )
      .exactOptional(),
    userProperties: z
      .intersection(
        UserPropertiesBlobSchema,
        z
          .any()
          .meta({
            description:
              '<p>A base64-encoded JSON string that includes an array of JSON objects, or null if the retained message doesn\'t include any user properties.</p> <p>The following example <code>userProperties</code> parameter is a JSON string that represents two user properties. Note that it will be base64-encoded:</p> <p> <code>[{"deviceName": "alpha"}, {"deviceCnt": "45"}]</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the GetRetainedMessage operation.' })

export type GetRetainedMessageResponse = z.infer<typeof GetRetainedMessageResponseSchema>

export const GetThingShadowResponseSchema = z
  .object({
    payload: z
      .intersection(
        JsonDocumentSchema,
        z.any().meta({ description: 'The state information, in JSON format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the GetThingShadow operation.' })

export type GetThingShadowResponse = z.infer<typeof GetThingShadowResponseSchema>

export const ShadowNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(64)

export type ShadowName = z.infer<typeof ShadowNameSchema>

export const NamedShadowListSchema = z.array(ShadowNameSchema)

export type NamedShadowList = z.infer<typeof NamedShadowListSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListNamedShadowsForThingResponseSchema = z.object({
  results: z
    .intersection(
      NamedShadowListSchema,
      z.any().meta({ description: 'The list of shadows for the specified thing.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
  timestamp: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The Epoch date and time the response was generated by IoT.' }),
    )
    .exactOptional(),
})

export type ListNamedShadowsForThingResponse = z.infer<
  typeof ListNamedShadowsForThingResponseSchema
>

export const PayloadSizeSchema = z.int()

export type PayloadSize = z.infer<typeof PayloadSizeSchema>

export const RetainedMessageSummarySchema = z
  .object({
    topic: z
      .intersection(
        TopicSchema,
        z
          .any()
          .meta({ description: 'The topic name to which the retained message was published.' }),
      )
      .exactOptional(),
    payloadSize: z
      .intersection(
        PayloadSizeSchema,
        z.any().meta({ description: "The size of the retained message's payload in bytes." }),
      )
      .exactOptional(),
    qos: z
      .intersection(
        QosSchema,
        z
          .any()
          .meta({
            description: 'The quality of service (QoS) level used to publish the retained message.',
          }),
      )
      .exactOptional(),
    lastModifiedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a single retained message.' })

export type RetainedMessageSummary = z.infer<typeof RetainedMessageSummarySchema>

export const RetainedMessageListSchema = z.array(RetainedMessageSummarySchema)

export type RetainedMessageList = z.infer<typeof RetainedMessageListSchema>

export const ListRetainedMessagesResponseSchema = z.object({
  retainedTopics: z
    .intersection(
      RetainedMessageListSchema,
      z
        .any()
        .meta({
          description:
            "A summary list the account's retained messages. The information returned doesn't include the message payloads of the retained messages.",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListRetainedMessagesResponse = z.infer<typeof ListRetainedMessagesResponseSchema>

export const UpdateThingShadowResponseSchema = z
  .object({
    payload: z
      .intersection(
        JsonDocumentSchema,
        z.any().meta({ description: 'The state information, in JSON format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the UpdateThingShadow operation.' })

export type UpdateThingShadowResponse = z.infer<typeof UpdateThingShadowResponseSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const RequestEntityTooLargeExceptionSchema = z.any()

export type RequestEntityTooLargeException = z.infer<typeof RequestEntityTooLargeExceptionSchema>

export const ContentTypeSchema = z.string()

export type ContentType = z.infer<typeof ContentTypeSchema>

export const CorrelationDataSchema = z.string()

export type CorrelationData = z.infer<typeof CorrelationDataSchema>

export const ThingNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type ThingName = z.infer<typeof ThingNameSchema>

export const DeleteThingShadowRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteThingShadow operation.' })

export type DeleteThingShadowRequest = z.infer<typeof DeleteThingShadowRequestSchema>

export const GetRetainedMessageRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetRetainedMessage operation.' })

export type GetRetainedMessageRequest = z.infer<typeof GetRetainedMessageRequestSchema>

export const GetThingShadowRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetThingShadow operation.' })

export type GetThingShadowRequest = z.infer<typeof GetThingShadowRequestSchema>

export const PageSizeSchema = z.int().min(1).max(100)

export type PageSize = z.infer<typeof PageSizeSchema>

export const ListNamedShadowsForThingRequestSchema = z.object({})

export type ListNamedShadowsForThingRequest = z.infer<typeof ListNamedShadowsForThingRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(200)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListRetainedMessagesRequestSchema = z.object({})

export type ListRetainedMessagesRequest = z.infer<typeof ListRetainedMessagesRequestSchema>

export const MessageExpirySchema = z.int()

export type MessageExpiry = z.infer<typeof MessageExpirySchema>

export const PayloadFormatIndicatorSchema = z.enum(['UNSPECIFIED_BYTES', 'UTF8_DATA'])

export type PayloadFormatIndicator = z.infer<typeof PayloadFormatIndicatorSchema>

export const RetainSchema = z.boolean()

export type Retain = z.infer<typeof RetainSchema>

export const UserPropertiesSchema = z.string()

export type UserProperties = z.infer<typeof UserPropertiesSchema>

export const ResponseTopicSchema = z.string()

export type ResponseTopic = z.infer<typeof ResponseTopicSchema>

export const PublishRequestSchema = z
  .object({
    payload: z
      .intersection(
        PayloadSchema,
        z
          .any()
          .meta({
            description:
              '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the Publish operation.' })

export type PublishRequest = z.infer<typeof PublishRequestSchema>

export const UpdateThingShadowRequestSchema = z
  .object({
    payload: z.intersection(
      JsonDocumentSchema,
      z.any().meta({ description: 'The state information, in JSON format.' }),
    ),
  })
  .meta({ description: 'The input for the UpdateThingShadow operation.' })

export type UpdateThingShadowRequest = z.infer<typeof UpdateThingShadowRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getThingsThingNameShadowHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    name: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetThingShadowResponseSchema,
})

export const postThingsThingNameShadowHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    name: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    payload: z.string().meta({ description: 'The state information, in JSON format.' }),
  }),
  response: UpdateThingShadowResponseSchema,
})

export const deleteThingsThingNameShadowHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    name: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteThingShadowResponseSchema,
})

export const getRetainedMessageTopicHandler = defineHandler({
  param: z.object({ topic: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRetainedMessageResponseSchema,
})

export const getRetainedMessageHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListRetainedMessagesResponseSchema,
})

export const getApiThingsShadowListNamedShadowsForThingThingNameHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListNamedShadowsForThingResponseSchema,
})

export const postTopicsTopicHandler = defineHandler({
  param: z.object({ topic: z.string() }),
  query: z.object({
    qos: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1),
      )
      .exactOptional(),
    retain: z.stringbool().exactOptional(),
    contentType: z.string().exactOptional(),
    responseTopic: z.string().exactOptional(),
    messageExpiry: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-mqtt5-user-properties': z.string().exactOptional(),
    'x-amz-mqtt5-payload-format-indicator': z
      .enum(['UNSPECIFIED_BYTES', 'UTF8_DATA'])
      .exactOptional(),
    'x-amz-mqtt5-correlation-data': z.string().exactOptional(),
  }),
  json: z.object({
    payload: z
      .string()
      .meta({
        description:
          '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
      })
      .exactOptional(),
  }),
})
