import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CompleteAttachmentUploadResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CompleteAttachmentUploadResponse' }),
)

export type CompleteAttachmentUploadResponse = v.InferOutput<
  typeof CompleteAttachmentUploadResponseSchema
>

export const ArtifactIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ArtifactId' }),
)

export type ArtifactId = v.InferOutput<typeof ArtifactIdSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const PreSignedConnectionUrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
  v.metadata({ ref: 'PreSignedConnectionUrl' }),
)

export type PreSignedConnectionUrl = v.InferOutput<typeof PreSignedConnectionUrlSchema>

export const ISO8601DatetimeSchema = v.pipe(v.string(), v.metadata({ ref: 'ISO8601Datetime' }))

export type ISO8601Datetime = v.InferOutput<typeof ISO8601DatetimeSchema>

export const WebsocketSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Url: v.intersect([
          PreSignedConnectionUrlSchema,
          v.pipe(v.any(), v.description('The URL of the websocket.')),
        ]),
        ConnectionExpiry: v.intersect([
          ISO8601DatetimeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The URL expiration timestamp in ISO date format.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
            ),
          ),
        ]),
      }),
    ),
    v.description("The websocket for the participant's connection."),
  ),
  v.metadata({ ref: 'Websocket' }),
)

export type Websocket = v.InferOutput<typeof WebsocketSchema>

export const ParticipantTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ParticipantToken' }),
)

export type ParticipantToken = v.InferOutput<typeof ParticipantTokenSchema>

export const ConnectionCredentialsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConnectionToken: v.intersect([
          ParticipantTokenSchema,
          v.pipe(v.any(), v.description('The connection token.')),
        ]),
        Expiry: v.intersect([
          ISO8601DatetimeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The expiration of the token.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
            ),
          ),
        ]),
      }),
    ),
    v.description('Connection credentials. '),
  ),
  v.metadata({ ref: 'ConnectionCredentials' }),
)

export type ConnectionCredentials = v.InferOutput<typeof ConnectionCredentialsSchema>

export const CreateParticipantConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      Websocket: v.intersect([
        WebsocketSchema,
        v.pipe(v.any(), v.description("Creates the participant's websocket connection.")),
      ]),
      ConnectionCredentials: v.intersect([
        ConnectionCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            "Creates the participant's connection credentials. The authentication token associated with the participant's connection.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateParticipantConnectionResponse' }),
)

export type CreateParticipantConnectionResponse = v.InferOutput<
  typeof CreateParticipantConnectionResponseSchema
>

export const ConnectionTypeSchema = v.pipe(
  v.picklist(['WEBSOCKET', 'CONNECTION_CREDENTIALS']),
  v.metadata({ ref: 'ConnectionType' }),
)

export type ConnectionType = v.InferOutput<typeof ConnectionTypeSchema>

export const DisconnectParticipantResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisconnectParticipantResponse' }),
)

export type DisconnectParticipantResponse = v.InferOutput<
  typeof DisconnectParticipantResponseSchema
>

export const PreSignedAttachmentUrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
  v.metadata({ ref: 'PreSignedAttachmentUrl' }),
)

export type PreSignedAttachmentUrl = v.InferOutput<typeof PreSignedAttachmentUrlSchema>

export const GetAttachmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      Url: v.intersect([
        PreSignedAttachmentUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is the pre-signed URL that can be used for uploading the file to Amazon S3 when used in response to <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_StartAttachmentUpload.html">StartAttachmentUpload</a>.',
          ),
        ),
      ]),
      UrlExpiry: v.intersect([
        ISO8601DatetimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The expiration time of the URL in ISO timestamp. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAttachmentResponse' }),
)

export type GetAttachmentResponse = v.InferOutput<typeof GetAttachmentResponseSchema>

export const ContactIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ContactId' }),
)

export type ContactId = v.InferOutput<typeof ContactIdSchema>

export const InstantSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'Instant' }),
)

export type Instant = v.InferOutput<typeof InstantSchema>

export const ChatContentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
  v.metadata({ ref: 'ChatContent' }),
)

export type ChatContent = v.InferOutput<typeof ChatContentSchema>

export const ChatContentTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'ChatContentType' }),
)

export type ChatContentType = v.InferOutput<typeof ChatContentTypeSchema>

export const ChatItemIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ChatItemId' }),
)

export type ChatItemId = v.InferOutput<typeof ChatItemIdSchema>

export const ChatItemTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ChatItemType' }),
)

export type ChatItemType = v.InferOutput<typeof ChatItemTypeSchema>

export const ParticipantIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ParticipantId' }),
)

export type ParticipantId = v.InferOutput<typeof ParticipantIdSchema>

export const DisplayNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'DisplayName' }),
)

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const ParticipantRoleSchema = v.pipe(
  v.picklist(['AGENT', 'CUSTOMER', 'SYSTEM']),
  v.metadata({ ref: 'ParticipantRole' }),
)

export type ParticipantRole = v.InferOutput<typeof ParticipantRoleSchema>

export const ContentTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ContentType' }),
)

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const AttachmentNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'AttachmentName' }),
)

export type AttachmentName = v.InferOutput<typeof AttachmentNameSchema>

export const ArtifactStatusSchema = v.pipe(
  v.picklist(['APPROVED', 'REJECTED', 'IN_PROGRESS']),
  v.metadata({ ref: 'ArtifactStatus' }),
)

export type ArtifactStatus = v.InferOutput<typeof ArtifactStatusSchema>

export const AttachmentItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ContentType: v.intersect([
          ContentTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
            ),
          ),
        ]),
        AttachmentId: v.intersect([
          ArtifactIdSchema,
          v.pipe(v.any(), v.description('A unique identifier for the attachment.')),
        ]),
        AttachmentName: v.intersect([
          AttachmentNameSchema,
          v.pipe(v.any(), v.description('A case-sensitive name of the attachment being uploaded.')),
        ]),
        Status: v.intersect([
          ArtifactStatusSchema,
          v.pipe(v.any(), v.description('Status of the attachment.')),
        ]),
      }),
    ),
    v.description(
      'The case-insensitive input to indicate standard MIME type that describes the format of the file that will be uploaded.',
    ),
  ),
  v.metadata({ ref: 'AttachmentItem' }),
)

export type AttachmentItem = v.InferOutput<typeof AttachmentItemSchema>

export const AttachmentsSchema = v.pipe(
  v.array(AttachmentItemSchema),
  v.metadata({ ref: 'Attachments' }),
)

export type Attachments = v.InferOutput<typeof AttachmentsSchema>

export const ReceiptSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeliveredTimestamp: v.intersect([
          InstantSchema,
          v.pipe(
            v.any(),
            v.description('The time when the message was delivered to the recipient.'),
          ),
        ]),
        ReadTimestamp: v.intersect([
          InstantSchema,
          v.pipe(v.any(), v.description('The time when the message was read by the recipient.')),
        ]),
        RecipientParticipantId: v.intersect([
          ParticipantIdSchema,
          v.pipe(v.any(), v.description('The identifier of the recipient of the message. ')),
        ]),
      }),
    ),
    v.description('The receipt for the message delivered to the recipient.'),
  ),
  v.metadata({ ref: 'Receipt' }),
)

export type Receipt = v.InferOutput<typeof ReceiptSchema>

export const ReceiptsSchema = v.pipe(v.array(ReceiptSchema), v.metadata({ ref: 'Receipts' }))

export type Receipts = v.InferOutput<typeof ReceiptsSchema>

export const MessageMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MessageId: v.intersect([
          ChatItemIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the message that contains the metadata information. '),
          ),
        ]),
        Receipts: v.intersect([
          ReceiptsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of receipt information for a message for different recipients.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains metadata related to a message.'),
  ),
  v.metadata({ ref: 'MessageMetadata' }),
)

export type MessageMetadata = v.InferOutput<typeof MessageMetadataSchema>

export const ItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AbsoluteTime: v.intersect([
          InstantSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The time when the message or event was sent.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
            ),
          ),
        ]),
        Content: v.intersect([
          ChatContentSchema,
          v.pipe(v.any(), v.description('The content of the message or event.')),
        ]),
        ContentType: v.intersect([
          ChatContentTypeSchema,
          v.pipe(v.any(), v.description('The type of content of the item.')),
        ]),
        Id: v.intersect([ChatItemIdSchema, v.pipe(v.any(), v.description('The ID of the item.'))]),
        Type: v.intersect([
          ChatItemTypeSchema,
          v.pipe(v.any(), v.description('Type of the item: message or event. ')),
        ]),
        ParticipantId: v.intersect([
          ParticipantIdSchema,
          v.pipe(v.any(), v.description('The ID of the sender in the session.')),
        ]),
        DisplayName: v.intersect([
          DisplayNameSchema,
          v.pipe(v.any(), v.description('The chat display name of the sender.')),
        ]),
        ParticipantRole: v.intersect([
          ParticipantRoleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The role of the sender. For example, is it a customer, agent, or system.',
            ),
          ),
        ]),
        Attachments: v.intersect([
          AttachmentsSchema,
          v.pipe(v.any(), v.description('Provides information about the attachments.')),
        ]),
        MessageMetadata: v.intersect([
          MessageMetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The metadata related to the message. Currently this supports only information related to message receipts.',
            ),
          ),
        ]),
        RelatedContactId: v.intersect([
          ContactIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The contactId on which the transcript item was originally sent. This field is only populated for persistent chats when the transcript item is from the past chat session. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
            ),
          ),
        ]),
        ContactId: v.intersect([
          ContactIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The contactId on which the transcript item was originally sent. This field is populated only when the transcript item is from the current chat session.',
            ),
          ),
        ]),
      }),
    ),
    v.description('An item - message or event - that has been sent. '),
  ),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const TranscriptSchema = v.pipe(v.array(ItemSchema), v.metadata({ ref: 'Transcript' }))

export type Transcript = v.InferOutput<typeof TranscriptSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const GetTranscriptResponseSchema = v.pipe(
  v.partial(
    v.object({
      InitialContactId: v.intersect([
        ContactIdSchema,
        v.pipe(v.any(), v.description('The initial contact ID for the contact. ')),
      ]),
      Transcript: v.intersect([
        TranscriptSchema,
        v.pipe(v.any(), v.description('The list of messages in the session.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTranscriptResponse' }),
)

export type GetTranscriptResponse = v.InferOutput<typeof GetTranscriptResponseSchema>

export const MostRecentSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'MostRecent' }),
)

export type MostRecent = v.InferOutput<typeof MostRecentSchema>

export const SendEventResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ChatItemIdSchema,
        v.pipe(v.any(), v.description('The ID of the response.')),
      ]),
      AbsoluteTime: v.intersect([
        InstantSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The time when the event was sent.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SendEventResponse' }),
)

export type SendEventResponse = v.InferOutput<typeof SendEventResponseSchema>

export const SendMessageResponseSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([ChatItemIdSchema, v.pipe(v.any(), v.description('The ID of the message.'))]),
      AbsoluteTime: v.intersect([
        InstantSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The time when the message was sent.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SendMessageResponse' }),
)

export type SendMessageResponse = v.InferOutput<typeof SendMessageResponseSchema>

export const UploadMetadataUrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
  v.metadata({ ref: 'UploadMetadataUrl' }),
)

export type UploadMetadataUrl = v.InferOutput<typeof UploadMetadataUrlSchema>

export const UploadMetadataSignedHeadersValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'UploadMetadataSignedHeadersValue' }),
)

export type UploadMetadataSignedHeadersValue = v.InferOutput<
  typeof UploadMetadataSignedHeadersValueSchema
>

export const UploadMetadataSignedHeadersSchema = v.pipe(
  v.record(v.string(), UploadMetadataSignedHeadersValueSchema),
  v.metadata({ ref: 'UploadMetadataSignedHeaders' }),
)

export type UploadMetadataSignedHeaders = v.InferOutput<typeof UploadMetadataSignedHeadersSchema>

export const UploadMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Url: v.intersect([
          UploadMetadataUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the pre-signed URL that can be used for uploading the file to Amazon S3 when used in response to <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_StartAttachmentUpload.html">StartAttachmentUpload</a>.',
            ),
          ),
        ]),
        UrlExpiry: v.intersect([
          ISO8601DatetimeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The expiration time of the URL in ISO timestamp. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.",
            ),
          ),
        ]),
        HeadersToInclude: v.intersect([
          UploadMetadataSignedHeadersSchema,
          v.pipe(
            v.any(),
            v.description('The headers to be provided while uploading the file to the URL.'),
          ),
        ]),
      }),
    ),
    v.description('Fields to be used while uploading the attachment.'),
  ),
  v.metadata({ ref: 'UploadMetadata' }),
)

export type UploadMetadata = v.InferOutput<typeof UploadMetadataSchema>

export const StartAttachmentUploadResponseSchema = v.pipe(
  v.partial(
    v.object({
      AttachmentId: v.intersect([
        ArtifactIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the attachment.')),
      ]),
      UploadMetadata: v.intersect([
        UploadMetadataSchema,
        v.pipe(v.any(), v.description('Fields to be used while uploading the attachment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartAttachmentUploadResponse' }),
)

export type StartAttachmentUploadResponse = v.InferOutput<
  typeof StartAttachmentUploadResponseSchema
>

export const AttachmentIdListSchema = v.pipe(
  v.pipe(v.array(ArtifactIdSchema), v.length(1)),
  v.metadata({ ref: 'AttachmentIdList' }),
)

export type AttachmentIdList = v.InferOutput<typeof AttachmentIdListSchema>

export const AttachmentSizeInBytesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'AttachmentSizeInBytes' }),
)

export type AttachmentSizeInBytes = v.InferOutput<typeof AttachmentSizeInBytesSchema>

export const BoolSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Bool' }))

export type Bool = v.InferOutput<typeof BoolSchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(500)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const NonEmptyClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  v.metadata({ ref: 'NonEmptyClientToken' }),
)

export type NonEmptyClientToken = v.InferOutput<typeof NonEmptyClientTokenSchema>

export const CompleteAttachmentUploadRequestSchema = v.pipe(
  v.object({
    AttachmentIds: v.intersect([
      AttachmentIdListSchema,
      v.pipe(v.any(), v.description('A list of unique identifiers for the attachments.')),
    ]),
    ClientToken: v.intersect([
      NonEmptyClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CompleteAttachmentUploadRequest' }),
)

export type CompleteAttachmentUploadRequest = v.InferOutput<
  typeof CompleteAttachmentUploadRequestSchema
>

export const ConnectionTypeListSchema = v.pipe(
  v.pipe(v.array(ConnectionTypeSchema), v.minLength(1)),
  v.metadata({ ref: 'ConnectionTypeList' }),
)

export type ConnectionTypeList = v.InferOutput<typeof ConnectionTypeListSchema>

export const CreateParticipantConnectionRequestSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        ConnectionTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Type of connection information required. This can be omitted if <code>ConnectParticipant</code> is <code>true</code>.',
          ),
        ),
      ]),
      ConnectParticipant: v.intersect([
        BoolSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Connect Participant is used to mark the participant as connected for customer participant in message streaming, as well as for agent or manager participant in non-streaming chats.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateParticipantConnectionRequest' }),
)

export type CreateParticipantConnectionRequest = v.InferOutput<
  typeof CreateParticipantConnectionRequestSchema
>

export const DisconnectParticipantRequestSchema = v.pipe(
  v.partial(
    v.object({
      ClientToken: v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisconnectParticipantRequest' }),
)

export type DisconnectParticipantRequest = v.InferOutput<typeof DisconnectParticipantRequestSchema>

export const GetAttachmentRequestSchema = v.pipe(
  v.object({
    AttachmentId: v.intersect([
      ArtifactIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the attachment.')),
    ]),
  }),
  v.metadata({ ref: 'GetAttachmentRequest' }),
)

export type GetAttachmentRequest = v.InferOutput<typeof GetAttachmentRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ScanDirectionSchema = v.pipe(
  v.picklist(['FORWARD', 'BACKWARD']),
  v.metadata({ ref: 'ScanDirection' }),
)

export type ScanDirection = v.InferOutput<typeof ScanDirectionSchema>

export const SortKeySchema = v.pipe(
  v.picklist(['DESCENDING', 'ASCENDING']),
  v.metadata({ ref: 'SortKey' }),
)

export type SortKey = v.InferOutput<typeof SortKeySchema>

export const StartPositionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ChatItemIdSchema,
          v.pipe(v.any(), v.description('The ID of the message or event where to start. ')),
        ]),
        AbsoluteTime: v.intersect([
          InstantSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The time in ISO format where to start.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
            ),
          ),
        ]),
        MostRecent: v.intersect([
          MostRecentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The start position of the most recent message where you want to start. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A filtering option for where to start. For example, if you sent 100 messages, start with message 50. ',
    ),
  ),
  v.metadata({ ref: 'StartPosition' }),
)

export type StartPosition = v.InferOutput<typeof StartPositionSchema>

export const GetTranscriptRequestSchema = v.pipe(
  v.partial(
    v.object({
      ContactId: v.intersect([
        ContactIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The contactId from the current contact chain for which transcript is needed.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of results to return in the page. Default: 10. '),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.',
          ),
        ),
      ]),
      ScanDirection: v.intersect([
        ScanDirectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The direction from StartPosition from which to retrieve message. Default: BACKWARD when no StartPosition is provided, FORWARD with StartPosition. ',
          ),
        ),
      ]),
      SortOrder: v.intersect([
        SortKeySchema,
        v.pipe(v.any(), v.description('The sort order for the records. Default: DESCENDING.')),
      ]),
      StartPosition: v.intersect([
        StartPositionSchema,
        v.pipe(v.any(), v.description('A filtering option for where to start.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTranscriptRequest' }),
)

export type GetTranscriptRequest = v.InferOutput<typeof GetTranscriptRequestSchema>

export const SendEventRequestSchema = v.pipe(
  v.object({
    ContentType: v.intersect([
      ChatContentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The content type of the request. Supported types are:</p> <ul> <li> <p>application/vnd.amazonaws.connect.event.typing</p> </li> <li> <p>application/vnd.amazonaws.connect.event.connection.acknowledged</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.delivered</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.read</p> </li> </ul>',
        ),
      ),
    ]),
    Content: v.optional(
      v.intersect([
        ChatContentSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The content of the event to be sent (for example, message text). For content related to message receipts, this is supported in the form of a JSON string.</p> <p>Sample Content: "{\\"messageId\\":\\"11111111-aaaa-bbbb-cccc-EXAMPLE01234\\"}"</p>',
          ),
        ),
      ]),
    ),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SendEventRequest' }),
)

export type SendEventRequest = v.InferOutput<typeof SendEventRequestSchema>

export const SendMessageRequestSchema = v.pipe(
  v.object({
    ContentType: v.intersect([
      ChatContentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
        ),
      ),
    ]),
    Content: v.intersect([
      ChatContentSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The content of the message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
        ),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SendMessageRequest' }),
)

export type SendMessageRequest = v.InferOutput<typeof SendMessageRequestSchema>

export const StartAttachmentUploadRequestSchema = v.pipe(
  v.object({
    ContentType: v.intersect([
      ContentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
        ),
      ),
    ]),
    AttachmentSizeInBytes: v.intersect([
      AttachmentSizeInBytesSchema,
      v.pipe(v.any(), v.description('The size of the attachment in bytes.')),
    ]),
    AttachmentName: v.intersect([
      AttachmentNameSchema,
      v.pipe(v.any(), v.description('A case-sensitive name of the attachment being uploaded.')),
    ]),
    ClientToken: v.intersect([
      NonEmptyClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartAttachmentUploadRequest' }),
)

export type StartAttachmentUploadRequest = v.InferOutput<typeof StartAttachmentUploadRequestSchema>

export const UploadMetadataSignedHeadersKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'UploadMetadataSignedHeadersKey' }),
)

export type UploadMetadataSignedHeadersKey = v.InferOutput<
  typeof UploadMetadataSignedHeadersKeySchema
>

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
