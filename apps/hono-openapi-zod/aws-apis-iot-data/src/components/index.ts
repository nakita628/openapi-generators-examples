import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const JsonDocumentSchema = z.string().meta({ ref: 'JsonDocument' })

export type JsonDocument = z.infer<typeof JsonDocumentSchema>

export const DeleteThingShadowResponseSchema = z
  .object({
    payload: z.intersection(
      JsonDocumentSchema,
      z.any().meta({ description: 'The state information, in JSON format.' }),
    ),
  })
  .meta({ description: 'The output from the DeleteThingShadow operation.' })
  .meta({ ref: 'DeleteThingShadowResponse' })

export type DeleteThingShadowResponse = z.infer<typeof DeleteThingShadowResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = z.any().meta({ ref: 'UnauthorizedException' })

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const InternalFailureExceptionSchema = z.any().meta({ ref: 'InternalFailureException' })

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const MethodNotAllowedExceptionSchema = z.any().meta({ ref: 'MethodNotAllowedException' })

export type MethodNotAllowedException = z.infer<typeof MethodNotAllowedExceptionSchema>

export const UnsupportedDocumentEncodingExceptionSchema = z
  .any()
  .meta({ ref: 'UnsupportedDocumentEncodingException' })

export type UnsupportedDocumentEncodingException = z.infer<
  typeof UnsupportedDocumentEncodingExceptionSchema
>

export const TopicSchema = z.string().meta({ ref: 'Topic' })

export type Topic = z.infer<typeof TopicSchema>

export const PayloadSchema = z.string().meta({ ref: 'Payload' })

export type Payload = z.infer<typeof PayloadSchema>

export const QosSchema = z.int().min(0).max(1).meta({ ref: 'Qos' })

export type Qos = z.infer<typeof QosSchema>

export const TimestampSchema = z.int().meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const UserPropertiesBlobSchema = z.string().meta({ ref: 'UserPropertiesBlob' })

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
  .meta({ ref: 'GetRetainedMessageResponse' })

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
  .meta({ ref: 'GetThingShadowResponse' })

export type GetThingShadowResponse = z.infer<typeof GetThingShadowResponseSchema>

export const ShadowNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'ShadowName' })

export type ShadowName = z.infer<typeof ShadowNameSchema>

export const NamedShadowListSchema = z.array(ShadowNameSchema).meta({ ref: 'NamedShadowList' })

export type NamedShadowList = z.infer<typeof NamedShadowListSchema>

export const NextTokenSchema = z.string().meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListNamedShadowsForThingResponseSchema = z
  .object({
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
  .meta({ ref: 'ListNamedShadowsForThingResponse' })

export type ListNamedShadowsForThingResponse = z.infer<
  typeof ListNamedShadowsForThingResponseSchema
>

export const PayloadSizeSchema = z.int().meta({ ref: 'PayloadSize' })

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
  .meta({ ref: 'RetainedMessageSummary' })

export type RetainedMessageSummary = z.infer<typeof RetainedMessageSummarySchema>

export const RetainedMessageListSchema = z
  .array(RetainedMessageSummarySchema)
  .meta({ ref: 'RetainedMessageList' })

export type RetainedMessageList = z.infer<typeof RetainedMessageListSchema>

export const ListRetainedMessagesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListRetainedMessagesResponse' })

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
  .meta({ ref: 'UpdateThingShadowResponse' })

export type UpdateThingShadowResponse = z.infer<typeof UpdateThingShadowResponseSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const RequestEntityTooLargeExceptionSchema = z
  .any()
  .meta({ ref: 'RequestEntityTooLargeException' })

export type RequestEntityTooLargeException = z.infer<typeof RequestEntityTooLargeExceptionSchema>

export const ContentTypeSchema = z.string().meta({ ref: 'ContentType' })

export type ContentType = z.infer<typeof ContentTypeSchema>

export const CorrelationDataSchema = z.string().meta({ ref: 'CorrelationData' })

export type CorrelationData = z.infer<typeof CorrelationDataSchema>

export const ThingNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'ThingName' })

export type ThingName = z.infer<typeof ThingNameSchema>

export const DeleteThingShadowRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteThingShadow operation.' })
  .meta({ ref: 'DeleteThingShadowRequest' })

export type DeleteThingShadowRequest = z.infer<typeof DeleteThingShadowRequestSchema>

export const GetRetainedMessageRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetRetainedMessage operation.' })
  .meta({ ref: 'GetRetainedMessageRequest' })

export type GetRetainedMessageRequest = z.infer<typeof GetRetainedMessageRequestSchema>

export const GetThingShadowRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetThingShadow operation.' })
  .meta({ ref: 'GetThingShadowRequest' })

export type GetThingShadowRequest = z.infer<typeof GetThingShadowRequestSchema>

export const PageSizeSchema = z.int().min(1).max(100).meta({ ref: 'PageSize' })

export type PageSize = z.infer<typeof PageSizeSchema>

export const ListNamedShadowsForThingRequestSchema = z
  .object({})
  .meta({ ref: 'ListNamedShadowsForThingRequest' })

export type ListNamedShadowsForThingRequest = z.infer<typeof ListNamedShadowsForThingRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(200).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListRetainedMessagesRequestSchema = z
  .object({})
  .meta({ ref: 'ListRetainedMessagesRequest' })

export type ListRetainedMessagesRequest = z.infer<typeof ListRetainedMessagesRequestSchema>

export const MessageExpirySchema = z.int().meta({ ref: 'MessageExpiry' })

export type MessageExpiry = z.infer<typeof MessageExpirySchema>

export const PayloadFormatIndicatorSchema = z
  .enum(['UNSPECIFIED_BYTES', 'UTF8_DATA'])
  .meta({ ref: 'PayloadFormatIndicator' })

export type PayloadFormatIndicator = z.infer<typeof PayloadFormatIndicatorSchema>

export const RetainSchema = z.boolean().meta({ ref: 'Retain' })

export type Retain = z.infer<typeof RetainSchema>

export const UserPropertiesSchema = z.string().meta({ ref: 'UserProperties' })

export type UserProperties = z.infer<typeof UserPropertiesSchema>

export const ResponseTopicSchema = z.string().meta({ ref: 'ResponseTopic' })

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
  .meta({ ref: 'PublishRequest' })

export type PublishRequest = z.infer<typeof PublishRequestSchema>

export const UpdateThingShadowRequestSchema = z
  .object({
    payload: z.intersection(
      JsonDocumentSchema,
      z.any().meta({ description: 'The state information, in JSON format.' }),
    ),
  })
  .meta({ description: 'The input for the UpdateThingShadow operation.' })
  .meta({ ref: 'UpdateThingShadowRequest' })

export type UpdateThingShadowRequest = z.infer<typeof UpdateThingShadowRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
