import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CompleteAttachmentUploadResponseSchema = type({})

export type CompleteAttachmentUploadResponse = typeof CompleteAttachmentUploadResponseSchema.infer

export const ArtifactIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ArtifactId = typeof ArtifactIdSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const PreSignedConnectionUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type PreSignedConnectionUrl = typeof PreSignedConnectionUrlSchema.infer

export const ISO8601DatetimeSchema = type('string')

export type ISO8601Datetime = typeof ISO8601DatetimeSchema.infer

export const WebsocketSchema = type({
  'Url?': type(PreSignedConnectionUrlSchema).and(
    type('unknown').describe('The URL of the websocket.'),
  ),
  'ConnectionExpiry?': type(ISO8601DatetimeSchema).and(
    type('unknown').describe(
      "<p>The URL expiration timestamp in ISO date format.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
    ),
  ),
}).describe("The websocket for the participant's connection.")

export type Websocket = typeof WebsocketSchema.infer

export const ParticipantTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ParticipantToken = typeof ParticipantTokenSchema.infer

export const ConnectionCredentialsSchema = type({
  'ConnectionToken?': type(ParticipantTokenSchema).and(
    type('unknown').describe('The connection token.'),
  ),
  'Expiry?': type(ISO8601DatetimeSchema).and(
    type('unknown').describe(
      "<p>The expiration of the token.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
    ),
  ),
}).describe('Connection credentials. ')

export type ConnectionCredentials = typeof ConnectionCredentialsSchema.infer

export const CreateParticipantConnectionResponseSchema = type({
  'Websocket?': type(WebsocketSchema).and(
    type('unknown').describe("Creates the participant's websocket connection."),
  ),
  'ConnectionCredentials?': type(ConnectionCredentialsSchema).and(
    type('unknown').describe(
      "Creates the participant's connection credentials. The authentication token associated with the participant's connection.",
    ),
  ),
})

export type CreateParticipantConnectionResponse =
  typeof CreateParticipantConnectionResponseSchema.infer

export const ConnectionTypeSchema = type("'WEBSOCKET' | 'CONNECTION_CREDENTIALS'")

export type ConnectionType = typeof ConnectionTypeSchema.infer

export const DisconnectParticipantResponseSchema = type({})

export type DisconnectParticipantResponse = typeof DisconnectParticipantResponseSchema.infer

export const PreSignedAttachmentUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type PreSignedAttachmentUrl = typeof PreSignedAttachmentUrlSchema.infer

export const GetAttachmentResponseSchema = type({
  'Url?': type(PreSignedAttachmentUrlSchema).and(
    type('unknown').describe(
      'This is the pre-signed URL that can be used for uploading the file to Amazon S3 when used in response to <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_StartAttachmentUpload.html">StartAttachmentUpload</a>.',
    ),
  ),
  'UrlExpiry?': type(ISO8601DatetimeSchema).and(
    type('unknown').describe(
      "The expiration time of the URL in ISO timestamp. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.",
    ),
  ),
})

export type GetAttachmentResponse = typeof GetAttachmentResponseSchema.infer

export const ContactIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ContactId = typeof ContactIdSchema.infer

export const InstantSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Instant = typeof InstantSchema.infer

export const ChatContentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type ChatContent = typeof ChatContentSchema.infer

export const ChatContentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ChatContentType = typeof ChatContentTypeSchema.infer

export const ChatItemIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ChatItemId = typeof ChatItemIdSchema.infer

export const ChatItemTypeSchema = type(
  "'TYPING' | 'PARTICIPANT_JOINED' | 'PARTICIPANT_LEFT' | 'CHAT_ENDED' | 'TRANSFER_SUCCEEDED' | 'TRANSFER_FAILED' | 'MESSAGE' | 'EVENT' | 'ATTACHMENT' | 'CONNECTION_ACK' | 'MESSAGE_DELIVERED' | 'MESSAGE_READ'",
)

export type ChatItemType = typeof ChatItemTypeSchema.infer

export const ParticipantIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ParticipantId = typeof ParticipantIdSchema.infer

export const DisplayNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DisplayName = typeof DisplayNameSchema.infer

export const ParticipantRoleSchema = type("'AGENT' | 'CUSTOMER' | 'SYSTEM'")

export type ParticipantRole = typeof ParticipantRoleSchema.infer

export const ContentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ContentType = typeof ContentTypeSchema.infer

export const AttachmentNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AttachmentName = typeof AttachmentNameSchema.infer

export const ArtifactStatusSchema = type("'APPROVED' | 'REJECTED' | 'IN_PROGRESS'")

export type ArtifactStatus = typeof ArtifactStatusSchema.infer

export const AttachmentItemSchema = type({
  'ContentType?': type(ContentTypeSchema).and(
    type('unknown').describe(
      'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
    ),
  ),
  'AttachmentId?': type(ArtifactIdSchema).and(
    type('unknown').describe('A unique identifier for the attachment.'),
  ),
  'AttachmentName?': type(AttachmentNameSchema).and(
    type('unknown').describe('A case-sensitive name of the attachment being uploaded.'),
  ),
  'Status?': type(ArtifactStatusSchema).and(type('unknown').describe('Status of the attachment.')),
}).describe(
  'The case-insensitive input to indicate standard MIME type that describes the format of the file that will be uploaded.',
)

export type AttachmentItem = typeof AttachmentItemSchema.infer

export const AttachmentsSchema = type(AttachmentItemSchema).array()

export type Attachments = typeof AttachmentsSchema.infer

export const ReceiptSchema = type({
  'DeliveredTimestamp?': type(InstantSchema).and(
    type('unknown').describe('The time when the message was delivered to the recipient.'),
  ),
  'ReadTimestamp?': type(InstantSchema).and(
    type('unknown').describe('The time when the message was read by the recipient.'),
  ),
  'RecipientParticipantId?': type(ParticipantIdSchema).and(
    type('unknown').describe('The identifier of the recipient of the message. '),
  ),
}).describe('The receipt for the message delivered to the recipient.')

export type Receipt = typeof ReceiptSchema.infer

export const ReceiptsSchema = type(ReceiptSchema).array()

export type Receipts = typeof ReceiptsSchema.infer

export const MessageMetadataSchema = type({
  'MessageId?': type(ChatItemIdSchema).and(
    type('unknown').describe(
      'The identifier of the message that contains the metadata information. ',
    ),
  ),
  'Receipts?': type(ReceiptsSchema).and(
    type('unknown').describe(
      'The list of receipt information for a message for different recipients.',
    ),
  ),
}).describe('Contains metadata related to a message.')

export type MessageMetadata = typeof MessageMetadataSchema.infer

export const ItemSchema = type({
  'AbsoluteTime?': type(InstantSchema).and(
    type('unknown').describe(
      "<p>The time when the message or event was sent.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
    ),
  ),
  'Content?': type(ChatContentSchema).and(
    type('unknown').describe('The content of the message or event.'),
  ),
  'ContentType?': type(ChatContentTypeSchema).and(
    type('unknown').describe('The type of content of the item.'),
  ),
  'Id?': type(ChatItemIdSchema).and(type('unknown').describe('The ID of the item.')),
  'Type?': type(ChatItemTypeSchema).and(
    type('unknown').describe('Type of the item: message or event. '),
  ),
  'ParticipantId?': type(ParticipantIdSchema).and(
    type('unknown').describe('The ID of the sender in the session.'),
  ),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The chat display name of the sender.'),
  ),
  'ParticipantRole?': type(ParticipantRoleSchema).and(
    type('unknown').describe(
      'The role of the sender. For example, is it a customer, agent, or system.',
    ),
  ),
  'Attachments?': type(AttachmentsSchema).and(
    type('unknown').describe('Provides information about the attachments.'),
  ),
  'MessageMetadata?': type(MessageMetadataSchema).and(
    type('unknown').describe(
      'The metadata related to the message. Currently this supports only information related to message receipts.',
    ),
  ),
  'RelatedContactId?': type(ContactIdSchema).and(
    type('unknown').describe(
      'The contactId on which the transcript item was originally sent. This field is only populated for persistent chats when the transcript item is from the past chat session. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
    ),
  ),
  'ContactId?': type(ContactIdSchema).and(
    type('unknown').describe(
      'The contactId on which the transcript item was originally sent. This field is populated only when the transcript item is from the current chat session.',
    ),
  ),
}).describe('An item - message or event - that has been sent. ')

export type Item = typeof ItemSchema.infer

export const TranscriptSchema = type(ItemSchema).array()

export type Transcript = typeof TranscriptSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const GetTranscriptResponseSchema = type({
  'InitialContactId?': type(ContactIdSchema).and(
    type('unknown').describe('The initial contact ID for the contact. '),
  ),
  'Transcript?': type(TranscriptSchema).and(
    type('unknown').describe('The list of messages in the session.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.',
    ),
  ),
})

export type GetTranscriptResponse = typeof GetTranscriptResponseSchema.infer

export const MostRecentSchema = type('number.integer >= 0 & number.integer <= 100')

export type MostRecent = typeof MostRecentSchema.infer

export const SendEventResponseSchema = type({
  'Id?': type(ChatItemIdSchema).and(type('unknown').describe('The ID of the response.')),
  'AbsoluteTime?': type(InstantSchema).and(
    type('unknown').describe(
      "<p>The time when the event was sent.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
    ),
  ),
})

export type SendEventResponse = typeof SendEventResponseSchema.infer

export const SendMessageResponseSchema = type({
  'Id?': type(ChatItemIdSchema).and(type('unknown').describe('The ID of the message.')),
  'AbsoluteTime?': type(InstantSchema).and(
    type('unknown').describe(
      "<p>The time when the message was sent.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
    ),
  ),
})

export type SendMessageResponse = typeof SendMessageResponseSchema.infer

export const UploadMetadataUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type UploadMetadataUrl = typeof UploadMetadataUrlSchema.infer

export const UploadMetadataSignedHeadersValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type UploadMetadataSignedHeadersValue = typeof UploadMetadataSignedHeadersValueSchema.infer

export const UploadMetadataSignedHeadersSchema = type({
  '[string]': UploadMetadataSignedHeadersValueSchema,
})

export type UploadMetadataSignedHeaders = typeof UploadMetadataSignedHeadersSchema.infer

export const UploadMetadataSchema = type({
  'Url?': type(UploadMetadataUrlSchema).and(
    type('unknown').describe(
      'This is the pre-signed URL that can be used for uploading the file to Amazon S3 when used in response to <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_StartAttachmentUpload.html">StartAttachmentUpload</a>.',
    ),
  ),
  'UrlExpiry?': type(ISO8601DatetimeSchema).and(
    type('unknown').describe(
      "The expiration time of the URL in ISO timestamp. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.",
    ),
  ),
  'HeadersToInclude?': type(UploadMetadataSignedHeadersSchema).and(
    type('unknown').describe('The headers to be provided while uploading the file to the URL.'),
  ),
}).describe('Fields to be used while uploading the attachment.')

export type UploadMetadata = typeof UploadMetadataSchema.infer

export const StartAttachmentUploadResponseSchema = type({
  'AttachmentId?': type(ArtifactIdSchema).and(
    type('unknown').describe('A unique identifier for the attachment.'),
  ),
  'UploadMetadata?': type(UploadMetadataSchema).and(
    type('unknown').describe('Fields to be used while uploading the attachment.'),
  ),
})

export type StartAttachmentUploadResponse = typeof StartAttachmentUploadResponseSchema.infer

export const AttachmentIdListSchema = type(type(ArtifactIdSchema).array()).and(
  type('unknown[] == 1'),
)

export type AttachmentIdList = typeof AttachmentIdListSchema.infer

export const AttachmentSizeInBytesSchema = type('number.integer >= 1')

export type AttachmentSizeInBytes = typeof AttachmentSizeInBytesSchema.infer

export const BoolSchema = type('boolean')

export type Bool = typeof BoolSchema.infer

export const ClientTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
)

export type ClientToken = typeof ClientTokenSchema.infer

export const NonEmptyClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type NonEmptyClientToken = typeof NonEmptyClientTokenSchema.infer

export const CompleteAttachmentUploadRequestSchema = type({
  AttachmentIds: type(AttachmentIdListSchema).and(
    type('unknown').describe('A list of unique identifiers for the attachments.'),
  ),
  ClientToken: type(NonEmptyClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
})

export type CompleteAttachmentUploadRequest = typeof CompleteAttachmentUploadRequestSchema.infer

export const ConnectionTypeListSchema = type(type(ConnectionTypeSchema).array()).and(
  type('unknown[] >= 1'),
)

export type ConnectionTypeList = typeof ConnectionTypeListSchema.infer

export const CreateParticipantConnectionRequestSchema = type({
  'Type?': type(ConnectionTypeListSchema).and(
    type('unknown').describe(
      'Type of connection information required. This can be omitted if <code>ConnectParticipant</code> is <code>true</code>.',
    ),
  ),
  'ConnectParticipant?': type(BoolSchema).and(
    type('unknown').describe(
      'Amazon Connect Participant is used to mark the participant as connected for customer participant in message streaming, as well as for agent or manager participant in non-streaming chats.',
    ),
  ),
})

export type CreateParticipantConnectionRequest =
  typeof CreateParticipantConnectionRequestSchema.infer

export const DisconnectParticipantRequestSchema = type({
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
})

export type DisconnectParticipantRequest = typeof DisconnectParticipantRequestSchema.infer

export const GetAttachmentRequestSchema = type({
  AttachmentId: type(ArtifactIdSchema).and(
    type('unknown').describe('A unique identifier for the attachment.'),
  ),
})

export type GetAttachmentRequest = typeof GetAttachmentRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ScanDirectionSchema = type("'FORWARD' | 'BACKWARD'")

export type ScanDirection = typeof ScanDirectionSchema.infer

export const SortKeySchema = type("'DESCENDING' | 'ASCENDING'")

export type SortKey = typeof SortKeySchema.infer

export const StartPositionSchema = type({
  'Id?': type(ChatItemIdSchema).and(
    type('unknown').describe('The ID of the message or event where to start. '),
  ),
  'AbsoluteTime?': type(InstantSchema).and(
    type('unknown').describe(
      "<p>The time in ISO format where to start.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
    ),
  ),
  'MostRecent?': type(MostRecentSchema).and(
    type('unknown').describe(
      'The start position of the most recent message where you want to start. ',
    ),
  ),
}).describe(
  'A filtering option for where to start. For example, if you sent 100 messages, start with message 50. ',
)

export type StartPosition = typeof StartPositionSchema.infer

export const GetTranscriptRequestSchema = type({
  'ContactId?': type(ContactIdSchema).and(
    type('unknown').describe(
      'The contactId from the current contact chain for which transcript is needed.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in the page. Default: 10. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.',
    ),
  ),
  'ScanDirection?': type(ScanDirectionSchema).and(
    type('unknown').describe(
      'The direction from StartPosition from which to retrieve message. Default: BACKWARD when no StartPosition is provided, FORWARD with StartPosition. ',
    ),
  ),
  'SortOrder?': type(SortKeySchema).and(
    type('unknown').describe('The sort order for the records. Default: DESCENDING.'),
  ),
  'StartPosition?': type(StartPositionSchema).and(
    type('unknown').describe('A filtering option for where to start.'),
  ),
})

export type GetTranscriptRequest = typeof GetTranscriptRequestSchema.infer

export const SendEventRequestSchema = type({
  ContentType: type(ChatContentTypeSchema).and(
    type('unknown').describe(
      '<p>The content type of the request. Supported types are:</p> <ul> <li> <p>application/vnd.amazonaws.connect.event.typing</p> </li> <li> <p>application/vnd.amazonaws.connect.event.connection.acknowledged</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.delivered</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.read</p> </li> </ul>',
    ),
  ),
  'Content?': type(ChatContentSchema).and(
    type('unknown').describe(
      '<p>The content of the event to be sent (for example, message text). For content related to message receipts, this is supported in the form of a JSON string.</p> <p>Sample Content: "{\\"messageId\\":\\"11111111-aaaa-bbbb-cccc-EXAMPLE01234\\"}"</p>',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
})

export type SendEventRequest = typeof SendEventRequestSchema.infer

export const SendMessageRequestSchema = type({
  ContentType: type(ChatContentTypeSchema).and(
    type('unknown').describe(
      'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
    ),
  ),
  Content: type(ChatContentSchema).and(
    type('unknown').describe(
      '<p>The content of the message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
})

export type SendMessageRequest = typeof SendMessageRequestSchema.infer

export const StartAttachmentUploadRequestSchema = type({
  ContentType: type(ContentTypeSchema).and(
    type('unknown').describe(
      'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
    ),
  ),
  AttachmentSizeInBytes: type(AttachmentSizeInBytesSchema).and(
    type('unknown').describe('The size of the attachment in bytes.'),
  ),
  AttachmentName: type(AttachmentNameSchema).and(
    type('unknown').describe('A case-sensitive name of the attachment being uploaded.'),
  ),
  ClientToken: type(NonEmptyClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    ),
  ),
})

export type StartAttachmentUploadRequest = typeof StartAttachmentUploadRequestSchema.infer

export const UploadMetadataSignedHeadersKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type UploadMetadataSignedHeadersKey = typeof UploadMetadataSignedHeadersKeySchema.infer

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

export const postParticipantCompleteAttachmentUploadXAmzBearerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-bearer': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      AttachmentIds: type(type(ArtifactIdSchema).array())
        .and(type('unknown[] == 1'))
        .describe('A list of unique identifiers for the attachments.'),
      ClientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
    })['~standard'],
  },
  response: { '~standard': CompleteAttachmentUploadResponseSchema['~standard'] },
})

export const postParticipantConnectionXAmzBearerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-bearer': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Type?': type(type(ConnectionTypeSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'Type of connection information required. This can be omitted if <code>ConnectParticipant</code> is <code>true</code>.',
        ),
      'ConnectParticipant?': type('boolean').describe(
        'Amazon Connect Participant is used to mark the participant as connected for customer participant in message streaming, as well as for agent or manager participant in non-streaming chats.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateParticipantConnectionResponseSchema['~standard'] },
})

export const postParticipantDisconnectXAmzBearerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-bearer': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ClientToken?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
    })['~standard'],
  },
  response: { '~standard': DisconnectParticipantResponseSchema['~standard'] },
})

export const postParticipantAttachmentXAmzBearerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-bearer': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      AttachmentId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A unique identifier for the attachment.'),
    })['~standard'],
  },
  response: { '~standard': GetAttachmentResponseSchema['~standard'] },
})

export const postParticipantTranscriptXAmzBearerHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-bearer': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ContactId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The contactId from the current contact chain for which transcript is needed.'),
      'MaxResults?': type('number.integer >= 0 & number.integer <= 100').describe(
        'The maximum number of results to return in the page. Default: 10. ',
      ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.',
        ),
      'ScanDirection?': type("'FORWARD' | 'BACKWARD'").describe(
        'The direction from StartPosition from which to retrieve message. Default: BACKWARD when no StartPosition is provided, FORWARD with StartPosition. ',
      ),
      'SortOrder?': type("'DESCENDING' | 'ASCENDING'").describe(
        'The sort order for the records. Default: DESCENDING.',
      ),
      'StartPosition?': type({
        'Id?': type(ChatItemIdSchema).and(
          type('unknown').describe('The ID of the message or event where to start. '),
        ),
        'AbsoluteTime?': type(InstantSchema).and(
          type('unknown').describe(
            "<p>The time in ISO format where to start.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
          ),
        ),
        'MostRecent?': type(MostRecentSchema).and(
          type('unknown').describe(
            'The start position of the most recent message where you want to start. ',
          ),
        ),
      }).describe(
        'A filtering option for where to start. For example, if you sent 100 messages, start with message 50. ',
      ),
    })['~standard'],
  },
  response: { '~standard': GetTranscriptResponseSchema['~standard'] },
})

export const postParticipantEventXAmzBearerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-bearer': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      ContentType: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          '<p>The content type of the request. Supported types are:</p> <ul> <li> <p>application/vnd.amazonaws.connect.event.typing</p> </li> <li> <p>application/vnd.amazonaws.connect.event.connection.acknowledged</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.delivered</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.read</p> </li> </ul>',
        ),
      'Content?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
        .describe(
          '<p>The content of the event to be sent (for example, message text). For content related to message receipts, this is supported in the form of a JSON string.</p> <p>Sample Content: "{\\"messageId\\":\\"11111111-aaaa-bbbb-cccc-EXAMPLE01234\\"}"</p>',
        ),
      'ClientToken?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
    })['~standard'],
  },
  response: { '~standard': SendEventResponseSchema['~standard'] },
})

export const postParticipantMessageXAmzBearerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-bearer': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      ContentType: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
        ),
      Content: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
        .describe(
          '<p>The content of the message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
        ),
      'ClientToken?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
    })['~standard'],
  },
  response: { '~standard': SendMessageResponseSchema['~standard'] },
})

export const postParticipantStartAttachmentUploadXAmzBearerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-bearer': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    })['~standard'],
  },
  json: {
    '~standard': type({
      ContentType: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
        ),
      AttachmentSizeInBytes: type('number.integer >= 1').describe(
        'The size of the attachment in bytes.',
      ),
      AttachmentName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A case-sensitive name of the attachment being uploaded.'),
      ClientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
    })['~standard'],
  },
  response: { '~standard': StartAttachmentUploadResponseSchema['~standard'] },
})
