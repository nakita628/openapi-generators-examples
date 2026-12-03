import { t } from 'elysia'

export const CompleteAttachmentUploadResponseSchema = t.Object({})

export const ArtifactIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const PreSignedConnectionUrlSchema = t.String({ minLength: 1, maxLength: 2000 })

export const ISO8601DatetimeSchema = t.String()

export const WebsocketSchema = t.Object(
  {
    Url: t.Optional(t.Intersect([PreSignedConnectionUrlSchema, t.Unknown()])),
    ConnectionExpiry: t.Optional(t.Intersect([ISO8601DatetimeSchema, t.Unknown()])),
  },
  { description: "The websocket for the participant's connection." },
)

export const ParticipantTokenSchema = t.String({ minLength: 1, maxLength: 1000 })

export const ConnectionCredentialsSchema = t.Object(
  {
    ConnectionToken: t.Optional(t.Intersect([ParticipantTokenSchema, t.Unknown()])),
    Expiry: t.Optional(t.Intersect([ISO8601DatetimeSchema, t.Unknown()])),
  },
  { description: 'Connection credentials. ' },
)

export const CreateParticipantConnectionResponseSchema = t.Object({
  Websocket: t.Optional(t.Intersect([WebsocketSchema, t.Unknown()])),
  ConnectionCredentials: t.Optional(t.Intersect([ConnectionCredentialsSchema, t.Unknown()])),
})

export const ConnectionTypeSchema = t.UnionEnum(['WEBSOCKET', 'CONNECTION_CREDENTIALS'], {
  default: undefined,
})

export const DisconnectParticipantResponseSchema = t.Object({})

export const PreSignedAttachmentUrlSchema = t.String({ minLength: 1, maxLength: 2000 })

export const GetAttachmentResponseSchema = t.Object({
  Url: t.Optional(t.Intersect([PreSignedAttachmentUrlSchema, t.Unknown()])),
  UrlExpiry: t.Optional(t.Intersect([ISO8601DatetimeSchema, t.Unknown()])),
})

export const ContactIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const InstantSchema = t.String({ minLength: 1, maxLength: 100 })

export const ChatContentSchema = t.String({ minLength: 1, maxLength: 16384 })

export const ChatContentTypeSchema = t.String({ minLength: 1, maxLength: 100 })

export const ChatItemIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const ChatItemTypeSchema = t.UnionEnum(
  [
    'TYPING',
    'PARTICIPANT_JOINED',
    'PARTICIPANT_LEFT',
    'CHAT_ENDED',
    'TRANSFER_SUCCEEDED',
    'TRANSFER_FAILED',
    'MESSAGE',
    'EVENT',
    'ATTACHMENT',
    'CONNECTION_ACK',
    'MESSAGE_DELIVERED',
    'MESSAGE_READ',
  ],
  { default: undefined },
)

export const ParticipantIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const DisplayNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const ParticipantRoleSchema = t.UnionEnum(['AGENT', 'CUSTOMER', 'SYSTEM'], {
  default: undefined,
})

export const ContentTypeSchema = t.String({ minLength: 1, maxLength: 255 })

export const AttachmentNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const ArtifactStatusSchema = t.UnionEnum(['APPROVED', 'REJECTED', 'IN_PROGRESS'], {
  default: undefined,
})

export const AttachmentItemSchema = t.Object(
  {
    ContentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
    AttachmentId: t.Optional(t.Intersect([ArtifactIdSchema, t.Unknown()])),
    AttachmentName: t.Optional(t.Intersect([AttachmentNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ArtifactStatusSchema, t.Unknown()])),
  },
  {
    description:
      'The case-insensitive input to indicate standard MIME type that describes the format of the file that will be uploaded.',
  },
)

export const AttachmentsSchema = t.Array(AttachmentItemSchema)

export const ReceiptSchema = t.Object(
  {
    DeliveredTimestamp: t.Optional(t.Intersect([InstantSchema, t.Unknown()])),
    ReadTimestamp: t.Optional(t.Intersect([InstantSchema, t.Unknown()])),
    RecipientParticipantId: t.Optional(t.Intersect([ParticipantIdSchema, t.Unknown()])),
  },
  { description: 'The receipt for the message delivered to the recipient.' },
)

export const ReceiptsSchema = t.Array(ReceiptSchema)

export const MessageMetadataSchema = t.Object(
  {
    MessageId: t.Optional(t.Intersect([ChatItemIdSchema, t.Unknown()])),
    Receipts: t.Optional(t.Intersect([ReceiptsSchema, t.Unknown()])),
  },
  { description: 'Contains metadata related to a message.' },
)

export const ItemSchema = t.Object(
  {
    AbsoluteTime: t.Optional(t.Intersect([InstantSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([ChatContentSchema, t.Unknown()])),
    ContentType: t.Optional(t.Intersect([ChatContentTypeSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([ChatItemIdSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ChatItemTypeSchema, t.Unknown()])),
    ParticipantId: t.Optional(t.Intersect([ParticipantIdSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    ParticipantRole: t.Optional(t.Intersect([ParticipantRoleSchema, t.Unknown()])),
    Attachments: t.Optional(t.Intersect([AttachmentsSchema, t.Unknown()])),
    MessageMetadata: t.Optional(t.Intersect([MessageMetadataSchema, t.Unknown()])),
    RelatedContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
    ContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
  },
  { description: 'An item - message or event - that has been sent. ' },
)

export const TranscriptSchema = t.Array(ItemSchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 1000 })

export const GetTranscriptResponseSchema = t.Object({
  InitialContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
  Transcript: t.Optional(t.Intersect([TranscriptSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MostRecentSchema = t.Integer({ minimum: 0, maximum: 100 })

export const SendEventResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([ChatItemIdSchema, t.Unknown()])),
  AbsoluteTime: t.Optional(t.Intersect([InstantSchema, t.Unknown()])),
})

export const SendMessageResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([ChatItemIdSchema, t.Unknown()])),
  AbsoluteTime: t.Optional(t.Intersect([InstantSchema, t.Unknown()])),
})

export const UploadMetadataUrlSchema = t.String({ minLength: 1, maxLength: 2000 })

export const UploadMetadataSignedHeadersValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const UploadMetadataSignedHeadersSchema = t.Record(
  t.String(),
  UploadMetadataSignedHeadersValueSchema,
)

export const UploadMetadataSchema = t.Object(
  {
    Url: t.Optional(t.Intersect([UploadMetadataUrlSchema, t.Unknown()])),
    UrlExpiry: t.Optional(t.Intersect([ISO8601DatetimeSchema, t.Unknown()])),
    HeadersToInclude: t.Optional(t.Intersect([UploadMetadataSignedHeadersSchema, t.Unknown()])),
  },
  { description: 'Fields to be used while uploading the attachment.' },
)

export const StartAttachmentUploadResponseSchema = t.Object({
  AttachmentId: t.Optional(t.Intersect([ArtifactIdSchema, t.Unknown()])),
  UploadMetadata: t.Optional(t.Intersect([UploadMetadataSchema, t.Unknown()])),
})

export const AttachmentIdListSchema = t.Array(ArtifactIdSchema, { minItems: 1, maxItems: 1 })

export const AttachmentSizeInBytesSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const BoolSchema = t.Boolean()

export const ClientTokenSchema = t.String({ maxLength: 500 })

export const NonEmptyClientTokenSchema = t.String({ minLength: 1, maxLength: 500 })

export const CompleteAttachmentUploadRequestSchema = t.Object(
  {
    AttachmentIds: t.Intersect([AttachmentIdListSchema, t.Unknown()]),
    ClientToken: t.Intersect([NonEmptyClientTokenSchema, t.Unknown()]),
  },
  { title: 'CompleteAttachmentUploadRequest' },
)

export const ConnectionTypeListSchema = t.Array(ConnectionTypeSchema, { minItems: 1 })

export const CreateParticipantConnectionRequestSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ConnectionTypeListSchema, t.Unknown()])),
    ConnectParticipant: t.Optional(t.Intersect([BoolSchema, t.Unknown()])),
  },
  { title: 'CreateParticipantConnectionRequest' },
)

export const DisconnectParticipantRequestSchema = t.Object(
  { ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])) },
  { title: 'DisconnectParticipantRequest' },
)

export const GetAttachmentRequestSchema = t.Object(
  { AttachmentId: t.Intersect([ArtifactIdSchema, t.Unknown()]) },
  { title: 'GetAttachmentRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ScanDirectionSchema = t.UnionEnum(['FORWARD', 'BACKWARD'], { default: undefined })

export const SortKeySchema = t.UnionEnum(['DESCENDING', 'ASCENDING'], { default: undefined })

export const StartPositionSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ChatItemIdSchema, t.Unknown()])),
    AbsoluteTime: t.Optional(t.Intersect([InstantSchema, t.Unknown()])),
    MostRecent: t.Optional(t.Intersect([MostRecentSchema, t.Unknown()])),
  },
  {
    description:
      'A filtering option for where to start. For example, if you sent 100 messages, start with message 50. ',
  },
)

export const GetTranscriptRequestSchema = t.Object(
  {
    ContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    ScanDirection: t.Optional(t.Intersect([ScanDirectionSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortKeySchema, t.Unknown()])),
    StartPosition: t.Optional(t.Intersect([StartPositionSchema, t.Unknown()])),
  },
  { title: 'GetTranscriptRequest' },
)

export const SendEventRequestSchema = t.Object(
  {
    ContentType: t.Intersect([ChatContentTypeSchema, t.Unknown()]),
    Content: t.Optional(t.Intersect([ChatContentSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'SendEventRequest' },
)

export const SendMessageRequestSchema = t.Object(
  {
    ContentType: t.Intersect([ChatContentTypeSchema, t.Unknown()]),
    Content: t.Intersect([ChatContentSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  { title: 'SendMessageRequest' },
)

export const StartAttachmentUploadRequestSchema = t.Object(
  {
    ContentType: t.Intersect([ContentTypeSchema, t.Unknown()]),
    AttachmentSizeInBytes: t.Intersect([AttachmentSizeInBytesSchema, t.Unknown()]),
    AttachmentName: t.Intersect([AttachmentNameSchema, t.Unknown()]),
    ClientToken: t.Intersect([NonEmptyClientTokenSchema, t.Unknown()]),
  },
  { title: 'StartAttachmentUploadRequest' },
)

export const UploadMetadataSignedHeadersKeySchema = t.String({ minLength: 1, maxLength: 128 })
