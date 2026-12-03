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

export const JsonDocumentSchema = Type.String({ ref: 'JsonDocument' })

export type JsonDocument = Static<typeof JsonDocumentSchema>

export const DeleteThingShadowResponseSchema = Type.Object(
  {
    payload: Type.Intersect([
      JsonDocumentSchema,
      Type.Any({ description: 'The state information, in JSON format.' }),
    ]),
  },
  {
    ref: 'DeleteThingShadowResponse',
    description: 'The output from the DeleteThingShadow operation.',
  },
)

export type DeleteThingShadowResponse = Static<typeof DeleteThingShadowResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const MethodNotAllowedExceptionSchema = Type.Any({ ref: 'MethodNotAllowedException' })

export type MethodNotAllowedException = Static<typeof MethodNotAllowedExceptionSchema>

export const UnsupportedDocumentEncodingExceptionSchema = Type.Any({
  ref: 'UnsupportedDocumentEncodingException',
})

export type UnsupportedDocumentEncodingException = Static<
  typeof UnsupportedDocumentEncodingExceptionSchema
>

export const TopicSchema = Type.String({ ref: 'Topic' })

export type Topic = Static<typeof TopicSchema>

export const PayloadSchema = Type.String({ ref: 'Payload' })

export type Payload = Static<typeof PayloadSchema>

export const QosSchema = Type.Integer({ ref: 'Qos', minimum: 0, maximum: 1 })

export type Qos = Static<typeof QosSchema>

export const TimestampSchema = Type.Integer({ ref: 'Timestamp' })

export type Timestamp = Static<typeof TimestampSchema>

export const UserPropertiesBlobSchema = Type.String({ ref: 'UserPropertiesBlob' })

export type UserPropertiesBlob = Static<typeof UserPropertiesBlobSchema>

export const GetRetainedMessageResponseSchema = Type.Object(
  {
    topic: Type.Optional(
      Type.Intersect([
        TopicSchema,
        Type.Any({ description: 'The topic name to which the retained message was published.' }),
      ]),
    ),
    payload: Type.Optional(
      Type.Intersect([
        PayloadSchema,
        Type.Any({
          description: 'The Base64-encoded message payload of the retained message body.',
        }),
      ]),
    ),
    qos: Type.Optional(
      Type.Intersect([
        QosSchema,
        Type.Any({
          description: 'The quality of service (QoS) level used to publish the retained message.',
        }),
      ]),
    ),
    lastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
        }),
      ]),
    ),
    userProperties: Type.Optional(
      Type.Intersect([
        UserPropertiesBlobSchema,
        Type.Any({
          description:
            '<p>A base64-encoded JSON string that includes an array of JSON objects, or null if the retained message doesn\'t include any user properties.</p> <p>The following example <code>userProperties</code> parameter is a JSON string that represents two user properties. Note that it will be base64-encoded:</p> <p> <code>[{"deviceName": "alpha"}, {"deviceCnt": "45"}]</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'GetRetainedMessageResponse',
    description: 'The output from the GetRetainedMessage operation.',
  },
)

export type GetRetainedMessageResponse = Static<typeof GetRetainedMessageResponseSchema>

export const GetThingShadowResponseSchema = Type.Object(
  {
    payload: Type.Optional(
      Type.Intersect([
        JsonDocumentSchema,
        Type.Any({ description: 'The state information, in JSON format.' }),
      ]),
    ),
  },
  { ref: 'GetThingShadowResponse', description: 'The output from the GetThingShadow operation.' },
)

export type GetThingShadowResponse = Static<typeof GetThingShadowResponseSchema>

export const ShadowNameSchema = Type.String({
  ref: 'ShadowName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 64,
})

export type ShadowName = Static<typeof ShadowNameSchema>

export const NamedShadowListSchema = Type.Array(ShadowNameSchema, { ref: 'NamedShadowList' })

export type NamedShadowList = Static<typeof NamedShadowListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const ListNamedShadowsForThingResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Intersect([
        NamedShadowListSchema,
        Type.Any({ description: 'The list of shadows for the specified thing.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
    timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The Epoch date and time the response was generated by IoT.' }),
      ]),
    ),
  },
  { ref: 'ListNamedShadowsForThingResponse' },
)

export type ListNamedShadowsForThingResponse = Static<typeof ListNamedShadowsForThingResponseSchema>

export const PayloadSizeSchema = Type.Integer({ ref: 'PayloadSize' })

export type PayloadSize = Static<typeof PayloadSizeSchema>

export const RetainedMessageSummarySchema = Type.Object(
  {
    topic: Type.Optional(
      Type.Intersect([
        TopicSchema,
        Type.Any({ description: 'The topic name to which the retained message was published.' }),
      ]),
    ),
    payloadSize: Type.Optional(
      Type.Intersect([
        PayloadSizeSchema,
        Type.Any({ description: "The size of the retained message's payload in bytes." }),
      ]),
    ),
    qos: Type.Optional(
      Type.Intersect([
        QosSchema,
        Type.Any({
          description: 'The quality of service (QoS) level used to publish the retained message.',
        }),
      ]),
    ),
    lastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Epoch date and time, in milliseconds, when the retained message was stored by IoT.',
        }),
      ]),
    ),
  },
  { ref: 'RetainedMessageSummary', description: 'Information about a single retained message.' },
)

export type RetainedMessageSummary = Static<typeof RetainedMessageSummarySchema>

export const RetainedMessageListSchema = Type.Array(RetainedMessageSummarySchema, {
  ref: 'RetainedMessageList',
})

export type RetainedMessageList = Static<typeof RetainedMessageListSchema>

export const ListRetainedMessagesResponseSchema = Type.Object(
  {
    retainedTopics: Type.Optional(
      Type.Intersect([
        RetainedMessageListSchema,
        Type.Any({
          description:
            "A summary list the account's retained messages. The information returned doesn't include the message payloads of the retained messages.",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListRetainedMessagesResponse' },
)

export type ListRetainedMessagesResponse = Static<typeof ListRetainedMessagesResponseSchema>

export const UpdateThingShadowResponseSchema = Type.Object(
  {
    payload: Type.Optional(
      Type.Intersect([
        JsonDocumentSchema,
        Type.Any({ description: 'The state information, in JSON format.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateThingShadowResponse',
    description: 'The output from the UpdateThingShadow operation.',
  },
)

export type UpdateThingShadowResponse = Static<typeof UpdateThingShadowResponseSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const RequestEntityTooLargeExceptionSchema = Type.Any({
  ref: 'RequestEntityTooLargeException',
})

export type RequestEntityTooLargeException = Static<typeof RequestEntityTooLargeExceptionSchema>

export const ContentTypeSchema = Type.String({ ref: 'ContentType' })

export type ContentType = Static<typeof ContentTypeSchema>

export const CorrelationDataSchema = Type.String({ ref: 'CorrelationData' })

export type CorrelationData = Static<typeof CorrelationDataSchema>

export const ThingNameSchema = Type.String({
  ref: 'ThingName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type ThingName = Static<typeof ThingNameSchema>

export const DeleteThingShadowRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteThingShadowRequest',
    description: 'The input for the DeleteThingShadow operation.',
  },
)

export type DeleteThingShadowRequest = Static<typeof DeleteThingShadowRequestSchema>

export const GetRetainedMessageRequestSchema = Type.Object(
  {},
  {
    ref: 'GetRetainedMessageRequest',
    description: 'The input for the GetRetainedMessage operation.',
  },
)

export type GetRetainedMessageRequest = Static<typeof GetRetainedMessageRequestSchema>

export const GetThingShadowRequestSchema = Type.Object(
  {},
  { ref: 'GetThingShadowRequest', description: 'The input for the GetThingShadow operation.' },
)

export type GetThingShadowRequest = Static<typeof GetThingShadowRequestSchema>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 1, maximum: 100 })

export type PageSize = Static<typeof PageSizeSchema>

export const ListNamedShadowsForThingRequestSchema = Type.Object(
  {},
  { ref: 'ListNamedShadowsForThingRequest' },
)

export type ListNamedShadowsForThingRequest = Static<typeof ListNamedShadowsForThingRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 200 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListRetainedMessagesRequestSchema = Type.Object(
  {},
  { ref: 'ListRetainedMessagesRequest' },
)

export type ListRetainedMessagesRequest = Static<typeof ListRetainedMessagesRequestSchema>

export const MessageExpirySchema = Type.Integer({ ref: 'MessageExpiry' })

export type MessageExpiry = Static<typeof MessageExpirySchema>

export const PayloadFormatIndicatorSchema = Type.Union(
  [Type.Literal('UNSPECIFIED_BYTES'), Type.Literal('UTF8_DATA')],
  { ref: 'PayloadFormatIndicator' },
)

export type PayloadFormatIndicator = Static<typeof PayloadFormatIndicatorSchema>

export const RetainSchema = Type.Boolean({ ref: 'Retain' })

export type Retain = Static<typeof RetainSchema>

export const UserPropertiesSchema = Type.String({ ref: 'UserProperties' })

export type UserProperties = Static<typeof UserPropertiesSchema>

export const ResponseTopicSchema = Type.String({ ref: 'ResponseTopic' })

export type ResponseTopic = Static<typeof ResponseTopicSchema>

export const PublishRequestSchema = Type.Object(
  {
    payload: Type.Optional(
      Type.Intersect([
        PayloadSchema,
        Type.Any({
          description:
            '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PublishRequest', description: 'The input for the Publish operation.' },
)

export type PublishRequest = Static<typeof PublishRequestSchema>

export const UpdateThingShadowRequestSchema = Type.Object(
  {
    payload: Type.Intersect([
      JsonDocumentSchema,
      Type.Any({ description: 'The state information, in JSON format.' }),
    ]),
  },
  {
    ref: 'UpdateThingShadowRequest',
    description: 'The input for the UpdateThingShadow operation.',
  },
)

export type UpdateThingShadowRequest = Static<typeof UpdateThingShadowRequestSchema>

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
