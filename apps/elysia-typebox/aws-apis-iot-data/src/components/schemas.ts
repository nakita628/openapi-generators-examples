import { t } from 'elysia'

export const JsonDocumentSchema = t.String()

export const DeleteThingShadowResponseSchema = t.Object(
  { payload: t.Intersect([JsonDocumentSchema, t.Unknown()]) },
  { description: 'The output from the DeleteThingShadow operation.' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const UnauthorizedExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const MethodNotAllowedExceptionSchema = t.Unknown()

export const UnsupportedDocumentEncodingExceptionSchema = t.Unknown()

export const TopicSchema = t.String()

export const PayloadSchema = t.String()

export const QosSchema = t.Integer({ minimum: 0, maximum: 1 })

export const TimestampSchema = t.Integer({ maximum: 9007199254740991 })

export const UserPropertiesBlobSchema = t.String()

export const GetRetainedMessageResponseSchema = t.Object(
  {
    topic: t.Optional(t.Intersect([TopicSchema, t.Unknown()])),
    payload: t.Optional(t.Intersect([PayloadSchema, t.Unknown()])),
    qos: t.Optional(t.Intersect([QosSchema, t.Unknown()])),
    lastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    userProperties: t.Optional(t.Intersect([UserPropertiesBlobSchema, t.Unknown()])),
  },
  { description: 'The output from the GetRetainedMessage operation.' },
)

export const GetThingShadowResponseSchema = t.Object(
  { payload: t.Optional(t.Intersect([JsonDocumentSchema, t.Unknown()])) },
  { description: 'The output from the GetThingShadow operation.' },
)

export const ShadowNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 64,
})

export const NamedShadowListSchema = t.Array(ShadowNameSchema)

export const NextTokenSchema = t.String()

export const ListNamedShadowsForThingResponseSchema = t.Object({
  results: t.Optional(t.Intersect([NamedShadowListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const PayloadSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const RetainedMessageSummarySchema = t.Object(
  {
    topic: t.Optional(t.Intersect([TopicSchema, t.Unknown()])),
    payloadSize: t.Optional(t.Intersect([PayloadSizeSchema, t.Unknown()])),
    qos: t.Optional(t.Intersect([QosSchema, t.Unknown()])),
    lastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about a single retained message.' },
)

export const RetainedMessageListSchema = t.Array(RetainedMessageSummarySchema)

export const ListRetainedMessagesResponseSchema = t.Object({
  retainedTopics: t.Optional(t.Intersect([RetainedMessageListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const UpdateThingShadowResponseSchema = t.Object(
  { payload: t.Optional(t.Intersect([JsonDocumentSchema, t.Unknown()])) },
  { description: 'The output from the UpdateThingShadow operation.' },
)

export const ConflictExceptionSchema = t.Unknown()

export const RequestEntityTooLargeExceptionSchema = t.Unknown()

export const ContentTypeSchema = t.String()

export const CorrelationDataSchema = t.String()

export const ThingNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const DeleteThingShadowRequestSchema = t.Object(
  {},
  {
    title: 'DeleteThingShadowRequest',
    description: 'The input for the DeleteThingShadow operation.',
  },
)

export const GetRetainedMessageRequestSchema = t.Object(
  {},
  {
    title: 'GetRetainedMessageRequest',
    description: 'The input for the GetRetainedMessage operation.',
  },
)

export const GetThingShadowRequestSchema = t.Object(
  {},
  { title: 'GetThingShadowRequest', description: 'The input for the GetThingShadow operation.' },
)

export const PageSizeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListNamedShadowsForThingRequestSchema = t.Object(
  {},
  { title: 'ListNamedShadowsForThingRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 200 })

export const ListRetainedMessagesRequestSchema = t.Object(
  {},
  { title: 'ListRetainedMessagesRequest' },
)

export const MessageExpirySchema = t.Integer({ maximum: 9007199254740991 })

export const PayloadFormatIndicatorSchema = t.UnionEnum(['UNSPECIFIED_BYTES', 'UTF8_DATA'], {
  default: undefined,
})

export const RetainSchema = t.Boolean()

export const UserPropertiesSchema = t.String()

export const ResponseTopicSchema = t.String()

export const PublishRequestSchema = t.Object(
  { payload: t.Optional(t.Intersect([PayloadSchema, t.Unknown()])) },
  { title: 'PublishRequest', description: 'The input for the Publish operation.' },
)

export const UpdateThingShadowRequestSchema = t.Object(
  { payload: t.Intersect([JsonDocumentSchema, t.Unknown()]) },
  {
    title: 'UpdateThingShadowRequest',
    description: 'The input for the UpdateThingShadow operation.',
  },
)
