import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CompleteAttachmentUploadResponseSchema = z
  .object({})
  .meta({ ref: 'CompleteAttachmentUploadResponse' })

export type CompleteAttachmentUploadResponse = z.infer<
  typeof CompleteAttachmentUploadResponseSchema
>

export const ArtifactIdSchema = z.string().min(1).max(256).meta({ ref: 'ArtifactId' })

export type ArtifactId = z.infer<typeof ArtifactIdSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const PreSignedConnectionUrlSchema = z
  .string()
  .min(1)
  .max(2000)
  .meta({ ref: 'PreSignedConnectionUrl' })

export type PreSignedConnectionUrl = z.infer<typeof PreSignedConnectionUrlSchema>

export const ISO8601DatetimeSchema = z.string().meta({ ref: 'ISO8601Datetime' })

export type ISO8601Datetime = z.infer<typeof ISO8601DatetimeSchema>

export const WebsocketSchema = z
  .object({
    Url: z
      .intersection(
        PreSignedConnectionUrlSchema,
        z.any().meta({ description: 'The URL of the websocket.' }),
      )
      .exactOptional(),
    ConnectionExpiry: z
      .intersection(
        ISO8601DatetimeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The URL expiration timestamp in ISO date format.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "The websocket for the participant's connection." })
  .meta({ ref: 'Websocket' })

export type Websocket = z.infer<typeof WebsocketSchema>

export const ParticipantTokenSchema = z.string().min(1).max(1000).meta({ ref: 'ParticipantToken' })

export type ParticipantToken = z.infer<typeof ParticipantTokenSchema>

export const ConnectionCredentialsSchema = z
  .object({
    ConnectionToken: z
      .intersection(ParticipantTokenSchema, z.any().meta({ description: 'The connection token.' }))
      .exactOptional(),
    Expiry: z
      .intersection(
        ISO8601DatetimeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The expiration of the token.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Connection credentials. ' })
  .meta({ ref: 'ConnectionCredentials' })

export type ConnectionCredentials = z.infer<typeof ConnectionCredentialsSchema>

export const CreateParticipantConnectionResponseSchema = z
  .object({
    Websocket: z
      .intersection(
        WebsocketSchema,
        z.any().meta({ description: "Creates the participant's websocket connection." }),
      )
      .exactOptional(),
    ConnectionCredentials: z
      .intersection(
        ConnectionCredentialsSchema,
        z
          .any()
          .meta({
            description:
              "Creates the participant's connection credentials. The authentication token associated with the participant's connection.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateParticipantConnectionResponse' })

export type CreateParticipantConnectionResponse = z.infer<
  typeof CreateParticipantConnectionResponseSchema
>

export const ConnectionTypeSchema = z
  .enum(['WEBSOCKET', 'CONNECTION_CREDENTIALS'])
  .meta({ ref: 'ConnectionType' })

export type ConnectionType = z.infer<typeof ConnectionTypeSchema>

export const DisconnectParticipantResponseSchema = z
  .object({})
  .meta({ ref: 'DisconnectParticipantResponse' })

export type DisconnectParticipantResponse = z.infer<typeof DisconnectParticipantResponseSchema>

export const PreSignedAttachmentUrlSchema = z
  .string()
  .min(1)
  .max(2000)
  .meta({ ref: 'PreSignedAttachmentUrl' })

export type PreSignedAttachmentUrl = z.infer<typeof PreSignedAttachmentUrlSchema>

export const GetAttachmentResponseSchema = z
  .object({
    Url: z
      .intersection(
        PreSignedAttachmentUrlSchema,
        z
          .any()
          .meta({
            description:
              'This is the pre-signed URL that can be used for uploading the file to Amazon S3 when used in response to <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_StartAttachmentUpload.html">StartAttachmentUpload</a>.',
          }),
      )
      .exactOptional(),
    UrlExpiry: z
      .intersection(
        ISO8601DatetimeSchema,
        z
          .any()
          .meta({
            description:
              "The expiration time of the URL in ISO timestamp. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetAttachmentResponse' })

export type GetAttachmentResponse = z.infer<typeof GetAttachmentResponseSchema>

export const ContactIdSchema = z.string().min(1).max(256).meta({ ref: 'ContactId' })

export type ContactId = z.infer<typeof ContactIdSchema>

export const InstantSchema = z.string().min(1).max(100).meta({ ref: 'Instant' })

export type Instant = z.infer<typeof InstantSchema>

export const ChatContentSchema = z.string().min(1).max(16384).meta({ ref: 'ChatContent' })

export type ChatContent = z.infer<typeof ChatContentSchema>

export const ChatContentTypeSchema = z.string().min(1).max(100).meta({ ref: 'ChatContentType' })

export type ChatContentType = z.infer<typeof ChatContentTypeSchema>

export const ChatItemIdSchema = z.string().min(1).max(256).meta({ ref: 'ChatItemId' })

export type ChatItemId = z.infer<typeof ChatItemIdSchema>

export const ChatItemTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ChatItemType' })

export type ChatItemType = z.infer<typeof ChatItemTypeSchema>

export const ParticipantIdSchema = z.string().min(1).max(256).meta({ ref: 'ParticipantId' })

export type ParticipantId = z.infer<typeof ParticipantIdSchema>

export const DisplayNameSchema = z.string().min(1).max(256).meta({ ref: 'DisplayName' })

export type DisplayName = z.infer<typeof DisplayNameSchema>

export const ParticipantRoleSchema = z
  .enum(['AGENT', 'CUSTOMER', 'SYSTEM'])
  .meta({ ref: 'ParticipantRole' })

export type ParticipantRole = z.infer<typeof ParticipantRoleSchema>

export const ContentTypeSchema = z.string().min(1).max(255).meta({ ref: 'ContentType' })

export type ContentType = z.infer<typeof ContentTypeSchema>

export const AttachmentNameSchema = z.string().min(1).max(256).meta({ ref: 'AttachmentName' })

export type AttachmentName = z.infer<typeof AttachmentNameSchema>

export const ArtifactStatusSchema = z
  .enum(['APPROVED', 'REJECTED', 'IN_PROGRESS'])
  .meta({ ref: 'ArtifactStatus' })

export type ArtifactStatus = z.infer<typeof ArtifactStatusSchema>

export const AttachmentItemSchema = z
  .object({
    ContentType: z
      .intersection(
        ContentTypeSchema,
        z
          .any()
          .meta({
            description:
              'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
          }),
      )
      .exactOptional(),
    AttachmentId: z
      .intersection(
        ArtifactIdSchema,
        z.any().meta({ description: 'A unique identifier for the attachment.' }),
      )
      .exactOptional(),
    AttachmentName: z
      .intersection(
        AttachmentNameSchema,
        z.any().meta({ description: 'A case-sensitive name of the attachment being uploaded.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ArtifactStatusSchema,
        z.any().meta({ description: 'Status of the attachment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The case-insensitive input to indicate standard MIME type that describes the format of the file that will be uploaded.',
  })
  .meta({ ref: 'AttachmentItem' })

export type AttachmentItem = z.infer<typeof AttachmentItemSchema>

export const AttachmentsSchema = z.array(AttachmentItemSchema).meta({ ref: 'Attachments' })

export type Attachments = z.infer<typeof AttachmentsSchema>

export const ReceiptSchema = z
  .object({
    DeliveredTimestamp: z
      .intersection(
        InstantSchema,
        z.any().meta({ description: 'The time when the message was delivered to the recipient.' }),
      )
      .exactOptional(),
    ReadTimestamp: z
      .intersection(
        InstantSchema,
        z.any().meta({ description: 'The time when the message was read by the recipient.' }),
      )
      .exactOptional(),
    RecipientParticipantId: z
      .intersection(
        ParticipantIdSchema,
        z.any().meta({ description: 'The identifier of the recipient of the message. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The receipt for the message delivered to the recipient.' })
  .meta({ ref: 'Receipt' })

export type Receipt = z.infer<typeof ReceiptSchema>

export const ReceiptsSchema = z.array(ReceiptSchema).meta({ ref: 'Receipts' })

export type Receipts = z.infer<typeof ReceiptsSchema>

export const MessageMetadataSchema = z
  .object({
    MessageId: z
      .intersection(
        ChatItemIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the message that contains the metadata information. ',
          }),
      )
      .exactOptional(),
    Receipts: z
      .intersection(
        ReceiptsSchema,
        z
          .any()
          .meta({
            description: 'The list of receipt information for a message for different recipients.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata related to a message.' })
  .meta({ ref: 'MessageMetadata' })

export type MessageMetadata = z.infer<typeof MessageMetadataSchema>

export const ItemSchema = z
  .object({
    AbsoluteTime: z
      .intersection(
        InstantSchema,
        z
          .any()
          .meta({
            description:
              "<p>The time when the message or event was sent.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
          }),
      )
      .exactOptional(),
    Content: z
      .intersection(
        ChatContentSchema,
        z.any().meta({ description: 'The content of the message or event.' }),
      )
      .exactOptional(),
    ContentType: z
      .intersection(
        ChatContentTypeSchema,
        z.any().meta({ description: 'The type of content of the item.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(ChatItemIdSchema, z.any().meta({ description: 'The ID of the item.' }))
      .exactOptional(),
    Type: z
      .intersection(
        ChatItemTypeSchema,
        z.any().meta({ description: 'Type of the item: message or event. ' }),
      )
      .exactOptional(),
    ParticipantId: z
      .intersection(
        ParticipantIdSchema,
        z.any().meta({ description: 'The ID of the sender in the session.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(
        DisplayNameSchema,
        z.any().meta({ description: 'The chat display name of the sender.' }),
      )
      .exactOptional(),
    ParticipantRole: z
      .intersection(
        ParticipantRoleSchema,
        z
          .any()
          .meta({
            description: 'The role of the sender. For example, is it a customer, agent, or system.',
          }),
      )
      .exactOptional(),
    Attachments: z
      .intersection(
        AttachmentsSchema,
        z.any().meta({ description: 'Provides information about the attachments.' }),
      )
      .exactOptional(),
    MessageMetadata: z
      .intersection(
        MessageMetadataSchema,
        z
          .any()
          .meta({
            description:
              'The metadata related to the message. Currently this supports only information related to message receipts.',
          }),
      )
      .exactOptional(),
    RelatedContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description:
              'The contactId on which the transcript item was originally sent. This field is only populated for persistent chats when the transcript item is from the past chat session. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
          }),
      )
      .exactOptional(),
    ContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description:
              'The contactId on which the transcript item was originally sent. This field is populated only when the transcript item is from the current chat session.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An item - message or event - that has been sent. ' })
  .meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const TranscriptSchema = z.array(ItemSchema).meta({ ref: 'Transcript' })

export type Transcript = z.infer<typeof TranscriptSchema>

export const NextTokenSchema = z.string().min(1).max(1000).meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetTranscriptResponseSchema = z
  .object({
    InitialContactId: z
      .intersection(
        ContactIdSchema,
        z.any().meta({ description: 'The initial contact ID for the contact. ' }),
      )
      .exactOptional(),
    Transcript: z
      .intersection(
        TranscriptSchema,
        z.any().meta({ description: 'The list of messages in the session.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTranscriptResponse' })

export type GetTranscriptResponse = z.infer<typeof GetTranscriptResponseSchema>

export const MostRecentSchema = z.int().min(0).max(100).meta({ ref: 'MostRecent' })

export type MostRecent = z.infer<typeof MostRecentSchema>

export const SendEventResponseSchema = z
  .object({
    Id: z
      .intersection(ChatItemIdSchema, z.any().meta({ description: 'The ID of the response.' }))
      .exactOptional(),
    AbsoluteTime: z
      .intersection(
        InstantSchema,
        z
          .any()
          .meta({
            description:
              "<p>The time when the event was sent.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SendEventResponse' })

export type SendEventResponse = z.infer<typeof SendEventResponseSchema>

export const SendMessageResponseSchema = z
  .object({
    Id: z
      .intersection(ChatItemIdSchema, z.any().meta({ description: 'The ID of the message.' }))
      .exactOptional(),
    AbsoluteTime: z
      .intersection(
        InstantSchema,
        z
          .any()
          .meta({
            description:
              "<p>The time when the message was sent.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SendMessageResponse' })

export type SendMessageResponse = z.infer<typeof SendMessageResponseSchema>

export const UploadMetadataUrlSchema = z
  .string()
  .min(1)
  .max(2000)
  .meta({ ref: 'UploadMetadataUrl' })

export type UploadMetadataUrl = z.infer<typeof UploadMetadataUrlSchema>

export const UploadMetadataSignedHeadersValueSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({ ref: 'UploadMetadataSignedHeadersValue' })

export type UploadMetadataSignedHeadersValue = z.infer<
  typeof UploadMetadataSignedHeadersValueSchema
>

export const UploadMetadataSignedHeadersSchema = z
  .record(z.string(), UploadMetadataSignedHeadersValueSchema)
  .meta({ ref: 'UploadMetadataSignedHeaders' })

export type UploadMetadataSignedHeaders = z.infer<typeof UploadMetadataSignedHeadersSchema>

export const UploadMetadataSchema = z
  .object({
    Url: z
      .intersection(
        UploadMetadataUrlSchema,
        z
          .any()
          .meta({
            description:
              'This is the pre-signed URL that can be used for uploading the file to Amazon S3 when used in response to <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_StartAttachmentUpload.html">StartAttachmentUpload</a>.',
          }),
      )
      .exactOptional(),
    UrlExpiry: z
      .intersection(
        ISO8601DatetimeSchema,
        z
          .any()
          .meta({
            description:
              "The expiration time of the URL in ISO timestamp. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.",
          }),
      )
      .exactOptional(),
    HeadersToInclude: z
      .intersection(
        UploadMetadataSignedHeadersSchema,
        z
          .any()
          .meta({ description: 'The headers to be provided while uploading the file to the URL.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Fields to be used while uploading the attachment.' })
  .meta({ ref: 'UploadMetadata' })

export type UploadMetadata = z.infer<typeof UploadMetadataSchema>

export const StartAttachmentUploadResponseSchema = z
  .object({
    AttachmentId: z
      .intersection(
        ArtifactIdSchema,
        z.any().meta({ description: 'A unique identifier for the attachment.' }),
      )
      .exactOptional(),
    UploadMetadata: z
      .intersection(
        UploadMetadataSchema,
        z.any().meta({ description: 'Fields to be used while uploading the attachment.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartAttachmentUploadResponse' })

export type StartAttachmentUploadResponse = z.infer<typeof StartAttachmentUploadResponseSchema>

export const AttachmentIdListSchema = z
  .array(ArtifactIdSchema)
  .length(1)
  .meta({ ref: 'AttachmentIdList' })

export type AttachmentIdList = z.infer<typeof AttachmentIdListSchema>

export const AttachmentSizeInBytesSchema = z.int().min(1).meta({ ref: 'AttachmentSizeInBytes' })

export type AttachmentSizeInBytes = z.infer<typeof AttachmentSizeInBytesSchema>

export const BoolSchema = z.boolean().meta({ ref: 'Bool' })

export type Bool = z.infer<typeof BoolSchema>

export const ClientTokenSchema = z.string().max(500).meta({ ref: 'ClientToken' })

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const NonEmptyClientTokenSchema = z
  .string()
  .min(1)
  .max(500)
  .meta({ ref: 'NonEmptyClientToken' })

export type NonEmptyClientToken = z.infer<typeof NonEmptyClientTokenSchema>

export const CompleteAttachmentUploadRequestSchema = z
  .object({
    AttachmentIds: z.intersection(
      AttachmentIdListSchema,
      z.any().meta({ description: 'A list of unique identifiers for the attachments.' }),
    ),
    ClientToken: z.intersection(
      NonEmptyClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
    ),
  })
  .meta({ ref: 'CompleteAttachmentUploadRequest' })

export type CompleteAttachmentUploadRequest = z.infer<typeof CompleteAttachmentUploadRequestSchema>

export const ConnectionTypeListSchema = z
  .array(ConnectionTypeSchema)
  .min(1)
  .meta({ ref: 'ConnectionTypeList' })

export type ConnectionTypeList = z.infer<typeof ConnectionTypeListSchema>

export const CreateParticipantConnectionRequestSchema = z
  .object({
    Type: z
      .intersection(
        ConnectionTypeListSchema,
        z
          .any()
          .meta({
            description:
              'Type of connection information required. This can be omitted if <code>ConnectParticipant</code> is <code>true</code>.',
          }),
      )
      .exactOptional(),
    ConnectParticipant: z
      .intersection(
        BoolSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Connect Participant is used to mark the participant as connected for customer participant in message streaming, as well as for agent or manager participant in non-streaming chats.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateParticipantConnectionRequest' })

export type CreateParticipantConnectionRequest = z.infer<
  typeof CreateParticipantConnectionRequestSchema
>

export const DisconnectParticipantRequestSchema = z
  .object({
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DisconnectParticipantRequest' })

export type DisconnectParticipantRequest = z.infer<typeof DisconnectParticipantRequestSchema>

export const GetAttachmentRequestSchema = z
  .object({
    AttachmentId: z.intersection(
      ArtifactIdSchema,
      z.any().meta({ description: 'A unique identifier for the attachment.' }),
    ),
  })
  .meta({ ref: 'GetAttachmentRequest' })

export type GetAttachmentRequest = z.infer<typeof GetAttachmentRequestSchema>

export const MaxResultsSchema = z.int().min(0).max(100).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ScanDirectionSchema = z.enum(['FORWARD', 'BACKWARD']).meta({ ref: 'ScanDirection' })

export type ScanDirection = z.infer<typeof ScanDirectionSchema>

export const SortKeySchema = z.enum(['DESCENDING', 'ASCENDING']).meta({ ref: 'SortKey' })

export type SortKey = z.infer<typeof SortKeySchema>

export const StartPositionSchema = z
  .object({
    Id: z
      .intersection(
        ChatItemIdSchema,
        z.any().meta({ description: 'The ID of the message or event where to start. ' }),
      )
      .exactOptional(),
    AbsoluteTime: z
      .intersection(
        InstantSchema,
        z
          .any()
          .meta({
            description:
              "<p>The time in ISO format where to start.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
          }),
      )
      .exactOptional(),
    MostRecent: z
      .intersection(
        MostRecentSchema,
        z
          .any()
          .meta({
            description: 'The start position of the most recent message where you want to start. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A filtering option for where to start. For example, if you sent 100 messages, start with message 50. ',
  })
  .meta({ ref: 'StartPosition' })

export type StartPosition = z.infer<typeof StartPositionSchema>

export const GetTranscriptRequestSchema = z
  .object({
    ContactId: z
      .intersection(
        ContactIdSchema,
        z
          .any()
          .meta({
            description:
              'The contactId from the current contact chain for which transcript is needed.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of results to return in the page. Default: 10. ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
    ScanDirection: z
      .intersection(
        ScanDirectionSchema,
        z
          .any()
          .meta({
            description:
              'The direction from StartPosition from which to retrieve message. Default: BACKWARD when no StartPosition is provided, FORWARD with StartPosition. ',
          }),
      )
      .exactOptional(),
    SortOrder: z
      .intersection(
        SortKeySchema,
        z.any().meta({ description: 'The sort order for the records. Default: DESCENDING.' }),
      )
      .exactOptional(),
    StartPosition: z
      .intersection(
        StartPositionSchema,
        z.any().meta({ description: 'A filtering option for where to start.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTranscriptRequest' })

export type GetTranscriptRequest = z.infer<typeof GetTranscriptRequestSchema>

export const SendEventRequestSchema = z
  .object({
    ContentType: z.intersection(
      ChatContentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The content type of the request. Supported types are:</p> <ul> <li> <p>application/vnd.amazonaws.connect.event.typing</p> </li> <li> <p>application/vnd.amazonaws.connect.event.connection.acknowledged</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.delivered</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.read</p> </li> </ul>',
        }),
    ),
    Content: z
      .intersection(
        ChatContentSchema,
        z
          .any()
          .meta({
            description:
              '<p>The content of the event to be sent (for example, message text). For content related to message receipts, this is supported in the form of a JSON string.</p> <p>Sample Content: "{\\"messageId\\":\\"11111111-aaaa-bbbb-cccc-EXAMPLE01234\\"}"</p>',
          }),
      )
      .exactOptional(),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SendEventRequest' })

export type SendEventRequest = z.infer<typeof SendEventRequestSchema>

export const SendMessageRequestSchema = z
  .object({
    ContentType: z.intersection(
      ChatContentTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
        }),
    ),
    Content: z.intersection(
      ChatContentSchema,
      z
        .any()
        .meta({
          description:
            '<p>The content of the message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SendMessageRequest' })

export type SendMessageRequest = z.infer<typeof SendMessageRequestSchema>

export const StartAttachmentUploadRequestSchema = z
  .object({
    ContentType: z.intersection(
      ContentTypeSchema,
      z
        .any()
        .meta({
          description:
            'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
        }),
    ),
    AttachmentSizeInBytes: z.intersection(
      AttachmentSizeInBytesSchema,
      z.any().meta({ description: 'The size of the attachment in bytes.' }),
    ),
    AttachmentName: z.intersection(
      AttachmentNameSchema,
      z.any().meta({ description: 'A case-sensitive name of the attachment being uploaded.' }),
    ),
    ClientToken: z.intersection(
      NonEmptyClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
    ),
  })
  .meta({ ref: 'StartAttachmentUploadRequest' })

export type StartAttachmentUploadRequest = z.infer<typeof StartAttachmentUploadRequestSchema>

export const UploadMetadataSignedHeadersKeySchema = z
  .string()
  .min(1)
  .max(128)
  .meta({ ref: 'UploadMetadataSignedHeadersKey' })

export type UploadMetadataSignedHeadersKey = z.infer<typeof UploadMetadataSignedHeadersKeySchema>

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
