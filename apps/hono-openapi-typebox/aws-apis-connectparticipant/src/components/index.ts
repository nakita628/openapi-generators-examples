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

export const CompleteAttachmentUploadResponseSchema = Type.Object(
  {},
  { ref: 'CompleteAttachmentUploadResponse' },
)

export type CompleteAttachmentUploadResponse = Static<typeof CompleteAttachmentUploadResponseSchema>

export const ArtifactIdSchema = Type.String({ ref: 'ArtifactId', minLength: 1, maxLength: 256 })

export type ArtifactId = Static<typeof ArtifactIdSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const PreSignedConnectionUrlSchema = Type.String({
  ref: 'PreSignedConnectionUrl',
  minLength: 1,
  maxLength: 2000,
})

export type PreSignedConnectionUrl = Static<typeof PreSignedConnectionUrlSchema>

export const ISO8601DatetimeSchema = Type.String({ ref: 'ISO8601Datetime' })

export type ISO8601Datetime = Static<typeof ISO8601DatetimeSchema>

export const WebsocketSchema = Type.Object(
  {
    Url: Type.Optional(
      Type.Intersect([
        PreSignedConnectionUrlSchema,
        Type.Any({ description: 'The URL of the websocket.' }),
      ]),
    ),
    ConnectionExpiry: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeSchema,
        Type.Any({
          description:
            "<p>The URL expiration timestamp in ISO date format.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
        }),
      ]),
    ),
  },
  { ref: 'Websocket', description: "The websocket for the participant's connection." },
)

export type Websocket = Static<typeof WebsocketSchema>

export const ParticipantTokenSchema = Type.String({
  ref: 'ParticipantToken',
  minLength: 1,
  maxLength: 1000,
})

export type ParticipantToken = Static<typeof ParticipantTokenSchema>

export const ConnectionCredentialsSchema = Type.Object(
  {
    ConnectionToken: Type.Optional(
      Type.Intersect([ParticipantTokenSchema, Type.Any({ description: 'The connection token.' })]),
    ),
    Expiry: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeSchema,
        Type.Any({
          description:
            "<p>The expiration of the token.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ConnectionCredentials', description: 'Connection credentials. ' },
)

export type ConnectionCredentials = Static<typeof ConnectionCredentialsSchema>

export const CreateParticipantConnectionResponseSchema = Type.Object(
  {
    Websocket: Type.Optional(
      Type.Intersect([
        WebsocketSchema,
        Type.Any({ description: "Creates the participant's websocket connection." }),
      ]),
    ),
    ConnectionCredentials: Type.Optional(
      Type.Intersect([
        ConnectionCredentialsSchema,
        Type.Any({
          description:
            "Creates the participant's connection credentials. The authentication token associated with the participant's connection.",
        }),
      ]),
    ),
  },
  { ref: 'CreateParticipantConnectionResponse' },
)

export type CreateParticipantConnectionResponse = Static<
  typeof CreateParticipantConnectionResponseSchema
>

export const ConnectionTypeSchema = Type.Union(
  [Type.Literal('WEBSOCKET'), Type.Literal('CONNECTION_CREDENTIALS')],
  { ref: 'ConnectionType' },
)

export type ConnectionType = Static<typeof ConnectionTypeSchema>

export const DisconnectParticipantResponseSchema = Type.Object(
  {},
  { ref: 'DisconnectParticipantResponse' },
)

export type DisconnectParticipantResponse = Static<typeof DisconnectParticipantResponseSchema>

export const PreSignedAttachmentUrlSchema = Type.String({
  ref: 'PreSignedAttachmentUrl',
  minLength: 1,
  maxLength: 2000,
})

export type PreSignedAttachmentUrl = Static<typeof PreSignedAttachmentUrlSchema>

export const GetAttachmentResponseSchema = Type.Object(
  {
    Url: Type.Optional(
      Type.Intersect([
        PreSignedAttachmentUrlSchema,
        Type.Any({
          description:
            'This is the pre-signed URL that can be used for uploading the file to Amazon S3 when used in response to <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_StartAttachmentUpload.html">StartAttachmentUpload</a>.',
        }),
      ]),
    ),
    UrlExpiry: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeSchema,
        Type.Any({
          description:
            "The expiration time of the URL in ISO timestamp. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.",
        }),
      ]),
    ),
  },
  { ref: 'GetAttachmentResponse' },
)

export type GetAttachmentResponse = Static<typeof GetAttachmentResponseSchema>

export const ContactIdSchema = Type.String({ ref: 'ContactId', minLength: 1, maxLength: 256 })

export type ContactId = Static<typeof ContactIdSchema>

export const InstantSchema = Type.String({ ref: 'Instant', minLength: 1, maxLength: 100 })

export type Instant = Static<typeof InstantSchema>

export const ChatContentSchema = Type.String({ ref: 'ChatContent', minLength: 1, maxLength: 16384 })

export type ChatContent = Static<typeof ChatContentSchema>

export const ChatContentTypeSchema = Type.String({
  ref: 'ChatContentType',
  minLength: 1,
  maxLength: 100,
})

export type ChatContentType = Static<typeof ChatContentTypeSchema>

export const ChatItemIdSchema = Type.String({ ref: 'ChatItemId', minLength: 1, maxLength: 256 })

export type ChatItemId = Static<typeof ChatItemIdSchema>

export const ChatItemTypeSchema = Type.Union(
  [
    Type.Literal('TYPING'),
    Type.Literal('PARTICIPANT_JOINED'),
    Type.Literal('PARTICIPANT_LEFT'),
    Type.Literal('CHAT_ENDED'),
    Type.Literal('TRANSFER_SUCCEEDED'),
    Type.Literal('TRANSFER_FAILED'),
    Type.Literal('MESSAGE'),
    Type.Literal('EVENT'),
    Type.Literal('ATTACHMENT'),
    Type.Literal('CONNECTION_ACK'),
    Type.Literal('MESSAGE_DELIVERED'),
    Type.Literal('MESSAGE_READ'),
  ],
  { ref: 'ChatItemType' },
)

export type ChatItemType = Static<typeof ChatItemTypeSchema>

export const ParticipantIdSchema = Type.String({
  ref: 'ParticipantId',
  minLength: 1,
  maxLength: 256,
})

export type ParticipantId = Static<typeof ParticipantIdSchema>

export const DisplayNameSchema = Type.String({ ref: 'DisplayName', minLength: 1, maxLength: 256 })

export type DisplayName = Static<typeof DisplayNameSchema>

export const ParticipantRoleSchema = Type.Union(
  [Type.Literal('AGENT'), Type.Literal('CUSTOMER'), Type.Literal('SYSTEM')],
  { ref: 'ParticipantRole' },
)

export type ParticipantRole = Static<typeof ParticipantRoleSchema>

export const ContentTypeSchema = Type.String({ ref: 'ContentType', minLength: 1, maxLength: 255 })

export type ContentType = Static<typeof ContentTypeSchema>

export const AttachmentNameSchema = Type.String({
  ref: 'AttachmentName',
  minLength: 1,
  maxLength: 256,
})

export type AttachmentName = Static<typeof AttachmentNameSchema>

export const ArtifactStatusSchema = Type.Union(
  [Type.Literal('APPROVED'), Type.Literal('REJECTED'), Type.Literal('IN_PROGRESS')],
  { ref: 'ArtifactStatus' },
)

export type ArtifactStatus = Static<typeof ArtifactStatusSchema>

export const AttachmentItemSchema = Type.Object(
  {
    ContentType: Type.Optional(
      Type.Intersect([
        ContentTypeSchema,
        Type.Any({
          description:
            'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
        }),
      ]),
    ),
    AttachmentId: Type.Optional(
      Type.Intersect([
        ArtifactIdSchema,
        Type.Any({ description: 'A unique identifier for the attachment.' }),
      ]),
    ),
    AttachmentName: Type.Optional(
      Type.Intersect([
        AttachmentNameSchema,
        Type.Any({ description: 'A case-sensitive name of the attachment being uploaded.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ArtifactStatusSchema,
        Type.Any({ description: 'Status of the attachment.' }),
      ]),
    ),
  },
  {
    ref: 'AttachmentItem',
    description:
      'The case-insensitive input to indicate standard MIME type that describes the format of the file that will be uploaded.',
  },
)

export type AttachmentItem = Static<typeof AttachmentItemSchema>

export const AttachmentsSchema = Type.Array(AttachmentItemSchema, { ref: 'Attachments' })

export type Attachments = Static<typeof AttachmentsSchema>

export const ReceiptSchema = Type.Object(
  {
    DeliveredTimestamp: Type.Optional(
      Type.Intersect([
        InstantSchema,
        Type.Any({ description: 'The time when the message was delivered to the recipient.' }),
      ]),
    ),
    ReadTimestamp: Type.Optional(
      Type.Intersect([
        InstantSchema,
        Type.Any({ description: 'The time when the message was read by the recipient.' }),
      ]),
    ),
    RecipientParticipantId: Type.Optional(
      Type.Intersect([
        ParticipantIdSchema,
        Type.Any({ description: 'The identifier of the recipient of the message. ' }),
      ]),
    ),
  },
  { ref: 'Receipt', description: 'The receipt for the message delivered to the recipient.' },
)

export type Receipt = Static<typeof ReceiptSchema>

export const ReceiptsSchema = Type.Array(ReceiptSchema, { ref: 'Receipts' })

export type Receipts = Static<typeof ReceiptsSchema>

export const MessageMetadataSchema = Type.Object(
  {
    MessageId: Type.Optional(
      Type.Intersect([
        ChatItemIdSchema,
        Type.Any({
          description: 'The identifier of the message that contains the metadata information. ',
        }),
      ]),
    ),
    Receipts: Type.Optional(
      Type.Intersect([
        ReceiptsSchema,
        Type.Any({
          description: 'The list of receipt information for a message for different recipients.',
        }),
      ]),
    ),
  },
  { ref: 'MessageMetadata', description: 'Contains metadata related to a message.' },
)

export type MessageMetadata = Static<typeof MessageMetadataSchema>

export const ItemSchema = Type.Object(
  {
    AbsoluteTime: Type.Optional(
      Type.Intersect([
        InstantSchema,
        Type.Any({
          description:
            "<p>The time when the message or event was sent.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
        }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        ChatContentSchema,
        Type.Any({ description: 'The content of the message or event.' }),
      ]),
    ),
    ContentType: Type.Optional(
      Type.Intersect([
        ChatContentTypeSchema,
        Type.Any({ description: 'The type of content of the item.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([ChatItemIdSchema, Type.Any({ description: 'The ID of the item.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ChatItemTypeSchema,
        Type.Any({ description: 'Type of the item: message or event. ' }),
      ]),
    ),
    ParticipantId: Type.Optional(
      Type.Intersect([
        ParticipantIdSchema,
        Type.Any({ description: 'The ID of the sender in the session.' }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({ description: 'The chat display name of the sender.' }),
      ]),
    ),
    ParticipantRole: Type.Optional(
      Type.Intersect([
        ParticipantRoleSchema,
        Type.Any({
          description: 'The role of the sender. For example, is it a customer, agent, or system.',
        }),
      ]),
    ),
    Attachments: Type.Optional(
      Type.Intersect([
        AttachmentsSchema,
        Type.Any({ description: 'Provides information about the attachments.' }),
      ]),
    ),
    MessageMetadata: Type.Optional(
      Type.Intersect([
        MessageMetadataSchema,
        Type.Any({
          description:
            'The metadata related to the message. Currently this supports only information related to message receipts.',
        }),
      ]),
    ),
    RelatedContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description:
            'The contactId on which the transcript item was originally sent. This field is only populated for persistent chats when the transcript item is from the past chat session. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
        }),
      ]),
    ),
    ContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description:
            'The contactId on which the transcript item was originally sent. This field is populated only when the transcript item is from the current chat session.',
        }),
      ]),
    ),
  },
  { ref: 'Item', description: 'An item - message or event - that has been sent. ' },
)

export type Item = Static<typeof ItemSchema>

export const TranscriptSchema = Type.Array(ItemSchema, { ref: 'Transcript' })

export type Transcript = Static<typeof TranscriptSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 1000 })

export type NextToken = Static<typeof NextTokenSchema>

export const GetTranscriptResponseSchema = Type.Object(
  {
    InitialContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({ description: 'The initial contact ID for the contact. ' }),
      ]),
    ),
    Transcript: Type.Optional(
      Type.Intersect([
        TranscriptSchema,
        Type.Any({ description: 'The list of messages in the session.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetTranscriptResponse' },
)

export type GetTranscriptResponse = Static<typeof GetTranscriptResponseSchema>

export const MostRecentSchema = Type.Integer({ ref: 'MostRecent', minimum: 0, maximum: 100 })

export type MostRecent = Static<typeof MostRecentSchema>

export const SendEventResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ChatItemIdSchema, Type.Any({ description: 'The ID of the response.' })]),
    ),
    AbsoluteTime: Type.Optional(
      Type.Intersect([
        InstantSchema,
        Type.Any({
          description:
            "<p>The time when the event was sent.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
        }),
      ]),
    ),
  },
  { ref: 'SendEventResponse' },
)

export type SendEventResponse = Static<typeof SendEventResponseSchema>

export const SendMessageResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ChatItemIdSchema, Type.Any({ description: 'The ID of the message.' })]),
    ),
    AbsoluteTime: Type.Optional(
      Type.Intersect([
        InstantSchema,
        Type.Any({
          description:
            "<p>The time when the message was sent.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
        }),
      ]),
    ),
  },
  { ref: 'SendMessageResponse' },
)

export type SendMessageResponse = Static<typeof SendMessageResponseSchema>

export const UploadMetadataUrlSchema = Type.String({
  ref: 'UploadMetadataUrl',
  minLength: 1,
  maxLength: 2000,
})

export type UploadMetadataUrl = Static<typeof UploadMetadataUrlSchema>

export const UploadMetadataSignedHeadersValueSchema = Type.String({
  ref: 'UploadMetadataSignedHeadersValue',
  minLength: 1,
  maxLength: 256,
})

export type UploadMetadataSignedHeadersValue = Static<typeof UploadMetadataSignedHeadersValueSchema>

export const UploadMetadataSignedHeadersSchema = Type.Record(
  Type.String(),
  UploadMetadataSignedHeadersValueSchema,
  { ref: 'UploadMetadataSignedHeaders' },
)

export type UploadMetadataSignedHeaders = Static<typeof UploadMetadataSignedHeadersSchema>

export const UploadMetadataSchema = Type.Object(
  {
    Url: Type.Optional(
      Type.Intersect([
        UploadMetadataUrlSchema,
        Type.Any({
          description:
            'This is the pre-signed URL that can be used for uploading the file to Amazon S3 when used in response to <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_StartAttachmentUpload.html">StartAttachmentUpload</a>.',
        }),
      ]),
    ),
    UrlExpiry: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeSchema,
        Type.Any({
          description:
            "The expiration time of the URL in ISO timestamp. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.",
        }),
      ]),
    ),
    HeadersToInclude: Type.Optional(
      Type.Intersect([
        UploadMetadataSignedHeadersSchema,
        Type.Any({
          description: 'The headers to be provided while uploading the file to the URL.',
        }),
      ]),
    ),
  },
  { ref: 'UploadMetadata', description: 'Fields to be used while uploading the attachment.' },
)

export type UploadMetadata = Static<typeof UploadMetadataSchema>

export const StartAttachmentUploadResponseSchema = Type.Object(
  {
    AttachmentId: Type.Optional(
      Type.Intersect([
        ArtifactIdSchema,
        Type.Any({ description: 'A unique identifier for the attachment.' }),
      ]),
    ),
    UploadMetadata: Type.Optional(
      Type.Intersect([
        UploadMetadataSchema,
        Type.Any({ description: 'Fields to be used while uploading the attachment.' }),
      ]),
    ),
  },
  { ref: 'StartAttachmentUploadResponse' },
)

export type StartAttachmentUploadResponse = Static<typeof StartAttachmentUploadResponseSchema>

export const AttachmentIdListSchema = Type.Array(ArtifactIdSchema, {
  ref: 'AttachmentIdList',
  minItems: 1,
  maxItems: 1,
})

export type AttachmentIdList = Static<typeof AttachmentIdListSchema>

export const AttachmentSizeInBytesSchema = Type.Integer({
  ref: 'AttachmentSizeInBytes',
  minimum: 1,
})

export type AttachmentSizeInBytes = Static<typeof AttachmentSizeInBytesSchema>

export const BoolSchema = Type.Boolean({ ref: 'Bool' })

export type Bool = Static<typeof BoolSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', maxLength: 500 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const NonEmptyClientTokenSchema = Type.String({
  ref: 'NonEmptyClientToken',
  minLength: 1,
  maxLength: 500,
})

export type NonEmptyClientToken = Static<typeof NonEmptyClientTokenSchema>

export const CompleteAttachmentUploadRequestSchema = Type.Object(
  {
    AttachmentIds: Type.Intersect([
      AttachmentIdListSchema,
      Type.Any({ description: 'A list of unique identifiers for the attachments.' }),
    ]),
    ClientToken: Type.Intersect([
      NonEmptyClientTokenSchema,
      Type.Any({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ]),
  },
  { ref: 'CompleteAttachmentUploadRequest' },
)

export type CompleteAttachmentUploadRequest = Static<typeof CompleteAttachmentUploadRequestSchema>

export const ConnectionTypeListSchema = Type.Array(ConnectionTypeSchema, {
  ref: 'ConnectionTypeList',
  minItems: 1,
})

export type ConnectionTypeList = Static<typeof ConnectionTypeListSchema>

export const CreateParticipantConnectionRequestSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ConnectionTypeListSchema,
        Type.Any({
          description:
            'Type of connection information required. This can be omitted if <code>ConnectParticipant</code> is <code>true</code>.',
        }),
      ]),
    ),
    ConnectParticipant: Type.Optional(
      Type.Intersect([
        BoolSchema,
        Type.Any({
          description:
            'Amazon Connect Participant is used to mark the participant as connected for customer participant in message streaming, as well as for agent or manager participant in non-streaming chats.',
        }),
      ]),
    ),
  },
  { ref: 'CreateParticipantConnectionRequest' },
)

export type CreateParticipantConnectionRequest = Static<
  typeof CreateParticipantConnectionRequestSchema
>

export const DisconnectParticipantRequestSchema = Type.Object(
  {
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
  },
  { ref: 'DisconnectParticipantRequest' },
)

export type DisconnectParticipantRequest = Static<typeof DisconnectParticipantRequestSchema>

export const GetAttachmentRequestSchema = Type.Object(
  {
    AttachmentId: Type.Intersect([
      ArtifactIdSchema,
      Type.Any({ description: 'A unique identifier for the attachment.' }),
    ]),
  },
  { ref: 'GetAttachmentRequest' },
)

export type GetAttachmentRequest = Static<typeof GetAttachmentRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 0, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ScanDirectionSchema = Type.Union([Type.Literal('FORWARD'), Type.Literal('BACKWARD')], {
  ref: 'ScanDirection',
})

export type ScanDirection = Static<typeof ScanDirectionSchema>

export const SortKeySchema = Type.Union([Type.Literal('DESCENDING'), Type.Literal('ASCENDING')], {
  ref: 'SortKey',
})

export type SortKey = Static<typeof SortKeySchema>

export const StartPositionSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ChatItemIdSchema,
        Type.Any({ description: 'The ID of the message or event where to start. ' }),
      ]),
    ),
    AbsoluteTime: Type.Optional(
      Type.Intersect([
        InstantSchema,
        Type.Any({
          description:
            "<p>The time in ISO format where to start.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
        }),
      ]),
    ),
    MostRecent: Type.Optional(
      Type.Intersect([
        MostRecentSchema,
        Type.Any({
          description: 'The start position of the most recent message where you want to start. ',
        }),
      ]),
    ),
  },
  {
    ref: 'StartPosition',
    description:
      'A filtering option for where to start. For example, if you sent 100 messages, start with message 50. ',
  },
)

export type StartPosition = Static<typeof StartPositionSchema>

export const GetTranscriptRequestSchema = Type.Object(
  {
    ContactId: Type.Optional(
      Type.Intersect([
        ContactIdSchema,
        Type.Any({
          description:
            'The contactId from the current contact chain for which transcript is needed.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'The maximum number of results to return in the page. Default: 10. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.',
        }),
      ]),
    ),
    ScanDirection: Type.Optional(
      Type.Intersect([
        ScanDirectionSchema,
        Type.Any({
          description:
            'The direction from StartPosition from which to retrieve message. Default: BACKWARD when no StartPosition is provided, FORWARD with StartPosition. ',
        }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortKeySchema,
        Type.Any({ description: 'The sort order for the records. Default: DESCENDING.' }),
      ]),
    ),
    StartPosition: Type.Optional(
      Type.Intersect([
        StartPositionSchema,
        Type.Any({ description: 'A filtering option for where to start.' }),
      ]),
    ),
  },
  { ref: 'GetTranscriptRequest' },
)

export type GetTranscriptRequest = Static<typeof GetTranscriptRequestSchema>

export const SendEventRequestSchema = Type.Object(
  {
    ContentType: Type.Intersect([
      ChatContentTypeSchema,
      Type.Any({
        description:
          '<p>The content type of the request. Supported types are:</p> <ul> <li> <p>application/vnd.amazonaws.connect.event.typing</p> </li> <li> <p>application/vnd.amazonaws.connect.event.connection.acknowledged</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.delivered</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.read</p> </li> </ul>',
      }),
    ]),
    Content: Type.Optional(
      Type.Intersect([
        ChatContentSchema,
        Type.Any({
          description:
            '<p>The content of the event to be sent (for example, message text). For content related to message receipts, this is supported in the form of a JSON string.</p> <p>Sample Content: "{\\"messageId\\":\\"11111111-aaaa-bbbb-cccc-EXAMPLE01234\\"}"</p>',
        }),
      ]),
    ),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
  },
  { ref: 'SendEventRequest' },
)

export type SendEventRequest = Static<typeof SendEventRequestSchema>

export const SendMessageRequestSchema = Type.Object(
  {
    ContentType: Type.Intersect([
      ChatContentTypeSchema,
      Type.Any({
        description:
          'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
      }),
    ]),
    Content: Type.Intersect([
      ChatContentSchema,
      Type.Any({
        description:
          '<p>The content of the message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      ]),
    ),
  },
  { ref: 'SendMessageRequest' },
)

export type SendMessageRequest = Static<typeof SendMessageRequestSchema>

export const StartAttachmentUploadRequestSchema = Type.Object(
  {
    ContentType: Type.Intersect([
      ContentTypeSchema,
      Type.Any({
        description:
          'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
      }),
    ]),
    AttachmentSizeInBytes: Type.Intersect([
      AttachmentSizeInBytesSchema,
      Type.Any({ description: 'The size of the attachment in bytes.' }),
    ]),
    AttachmentName: Type.Intersect([
      AttachmentNameSchema,
      Type.Any({ description: 'A case-sensitive name of the attachment being uploaded.' }),
    ]),
    ClientToken: Type.Intersect([
      NonEmptyClientTokenSchema,
      Type.Any({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ]),
  },
  { ref: 'StartAttachmentUploadRequest' },
)

export type StartAttachmentUploadRequest = Static<typeof StartAttachmentUploadRequestSchema>

export const UploadMetadataSignedHeadersKeySchema = Type.String({
  ref: 'UploadMetadataSignedHeadersKey',
  minLength: 1,
  maxLength: 128,
})

export type UploadMetadataSignedHeadersKey = Static<typeof UploadMetadataSignedHeadersKeySchema>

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
