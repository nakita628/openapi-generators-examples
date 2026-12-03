import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArtifactIdSchema,
  ArtifactStatusSchema,
  AttachmentItemSchema,
  AttachmentNameSchema,
  AttachmentsSchema,
  ChatContentSchema,
  ChatContentTypeSchema,
  ChatItemIdSchema,
  ChatItemTypeSchema,
  CompleteAttachmentUploadResponseSchema,
  ConflictExceptionSchema,
  ConnectionCredentialsSchema,
  ConnectionTypeSchema,
  ContactIdSchema,
  ContentTypeSchema,
  CreateParticipantConnectionResponseSchema,
  DisconnectParticipantResponseSchema,
  DisplayNameSchema,
  GetAttachmentResponseSchema,
  GetTranscriptResponseSchema,
  ISO8601DatetimeSchema,
  InstantSchema,
  InternalServerExceptionSchema,
  ItemSchema,
  MessageMetadataSchema,
  MostRecentSchema,
  NextTokenSchema,
  ParticipantIdSchema,
  ParticipantRoleSchema,
  ParticipantTokenSchema,
  PreSignedAttachmentUrlSchema,
  PreSignedConnectionUrlSchema,
  ReceiptSchema,
  ReceiptsSchema,
  SendEventResponseSchema,
  SendMessageResponseSchema,
  ServiceQuotaExceededExceptionSchema,
  StartAttachmentUploadResponseSchema,
  ThrottlingExceptionSchema,
  TranscriptSchema,
  UploadMetadataSchema,
  UploadMetadataSignedHeadersSchema,
  UploadMetadataSignedHeadersValueSchema,
  UploadMetadataUrlSchema,
  ValidationExceptionSchema,
  WebsocketSchema,
} from '../../components/schemas'
import { ParticipantModel } from './model'

export const participant = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ArtifactId: ArtifactIdSchema,
    ArtifactStatus: ArtifactStatusSchema,
    AttachmentItem: AttachmentItemSchema,
    AttachmentName: AttachmentNameSchema,
    Attachments: AttachmentsSchema,
    ChatContent: ChatContentSchema,
    ChatContentType: ChatContentTypeSchema,
    ChatItemId: ChatItemIdSchema,
    ChatItemType: ChatItemTypeSchema,
    CompleteAttachmentUploadResponse: CompleteAttachmentUploadResponseSchema,
    ConflictException: ConflictExceptionSchema,
    ConnectionCredentials: ConnectionCredentialsSchema,
    ConnectionType: ConnectionTypeSchema,
    ContactId: ContactIdSchema,
    ContentType: ContentTypeSchema,
    CreateParticipantConnectionResponse: CreateParticipantConnectionResponseSchema,
    DisconnectParticipantResponse: DisconnectParticipantResponseSchema,
    DisplayName: DisplayNameSchema,
    GetAttachmentResponse: GetAttachmentResponseSchema,
    GetTranscriptResponse: GetTranscriptResponseSchema,
    ISO8601Datetime: ISO8601DatetimeSchema,
    Instant: InstantSchema,
    InternalServerException: InternalServerExceptionSchema,
    Item: ItemSchema,
    MessageMetadata: MessageMetadataSchema,
    MostRecent: MostRecentSchema,
    NextToken: NextTokenSchema,
    ParticipantId: ParticipantIdSchema,
    ParticipantRole: ParticipantRoleSchema,
    ParticipantToken: ParticipantTokenSchema,
    PreSignedAttachmentUrl: PreSignedAttachmentUrlSchema,
    PreSignedConnectionUrl: PreSignedConnectionUrlSchema,
    Receipt: ReceiptSchema,
    Receipts: ReceiptsSchema,
    SendEventResponse: SendEventResponseSchema,
    SendMessageResponse: SendMessageResponseSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StartAttachmentUploadResponse: StartAttachmentUploadResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Transcript: TranscriptSchema,
    UploadMetadata: UploadMetadataSchema,
    UploadMetadataSignedHeaders: UploadMetadataSignedHeadersSchema,
    UploadMetadataSignedHeadersValue: UploadMetadataSignedHeadersValueSchema,
    UploadMetadataUrl: UploadMetadataUrlSchema,
    ValidationException: ValidationExceptionSchema,
    Websocket: WebsocketSchema,
  })
  .post('/participant/complete-attachment-upload#X-Amz-Bearer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ParticipantModel.CompleteAttachmentUploadHeaders,
    body: ParticipantModel.CompleteAttachmentUploadBody,
    response: {
      200: 'CompleteAttachmentUploadResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
      484: 'ServiceQuotaExceededException',
      485: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Allows you to confirm that the attachment has been uploaded using the pre-signed URL provided in StartAttachmentUpload API. </p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 authentication</a>.</p>',
      operationId: 'CompleteAttachmentUpload',
    },
  })
  .post('/participant/connection#X-Amz-Bearer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ParticipantModel.CreateParticipantConnectionHeaders,
    body: ParticipantModel.CreateParticipantConnectionBody,
    response: {
      200: 'CreateParticipantConnectionResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates the participant\'s connection. </p> <note> <p> <code>ParticipantToken</code> is used for invoking this API instead of <code>ConnectionToken</code>.</p> </note> <p>The participant token is valid for the lifetime of the participant – until they are part of a contact.</p> <p>The response URL for <code>WEBSOCKET</code> Type has a connect expiry timeout of 100s. Clients must manually connect to the returned websocket URL and subscribe to the desired topic. </p> <p>For chat, you need to publish the following on the established websocket connection:</p> <p> <code>{"topic":"aws/subscribe","content":{"topics":["aws/chat"]}}</code> </p> <p>Upon websocket URL expiry, as specified in the response ConnectionExpiry parameter, clients need to call this API again to obtain a new websocket URL and perform the same steps as before.</p> <p> <b>Message streaming support</b>: This API can also be used together with the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_StartContactStreaming.html">StartContactStreaming</a> API to create a participant connection for chat contacts that are not using a websocket. For more information about message streaming, <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-message-streaming.html">Enable real-time chat message streaming</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <p> <b>Feature specifications</b>: For information about feature specifications, such as the allowed number of open websocket connections per participant, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html#feature-limits">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>. </p> <note> <p>The Amazon Connect Participant Service APIs do not use <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 authentication</a>.</p> </note>',
      operationId: 'CreateParticipantConnection',
    },
  })
  .post('/participant/disconnect#X-Amz-Bearer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ParticipantModel.DisconnectParticipantHeaders,
    body: ParticipantModel.DisconnectParticipantBody,
    response: {
      200: 'DisconnectParticipantResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Disconnects a participant. </p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 authentication</a>.</p>',
      operationId: 'DisconnectParticipant',
    },
  })
  .post('/participant/attachment#X-Amz-Bearer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ParticipantModel.GetAttachmentHeaders,
    body: ParticipantModel.GetAttachmentBody,
    response: {
      200: 'GetAttachmentResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides a pre-signed URL for download of a completed attachment. This is an asynchronous API for use with active contacts.</p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 authentication</a>.</p>',
      operationId: 'GetAttachment',
    },
  })
  .post('/participant/transcript#X-Amz-Bearer', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ParticipantModel.GetTranscriptQuery,
    headers: ParticipantModel.GetTranscriptHeaders,
    body: ParticipantModel.GetTranscriptBody,
    response: {
      200: 'GetTranscriptResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves a transcript of the session, including details about any attachments. For information about accessing past chat contact transcripts for a persistent chat, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>. </p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 authentication</a>.</p>',
      operationId: 'GetTranscript',
    },
  })
  .post('/participant/event#X-Amz-Bearer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ParticipantModel.SendEventHeaders,
    body: ParticipantModel.SendEventBody,
    response: {
      200: 'SendEventResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sends an event. </p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 authentication</a>.</p>',
      operationId: 'SendEvent',
    },
  })
  .post('/participant/message#X-Amz-Bearer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ParticipantModel.SendMessageHeaders,
    body: ParticipantModel.SendMessageBody,
    response: {
      200: 'SendMessageResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sends a message.</p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 authentication</a>.</p>',
      operationId: 'SendMessage',
    },
  })
  .post('/participant/start-attachment-upload#X-Amz-Bearer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ParticipantModel.StartAttachmentUploadHeaders,
    body: ParticipantModel.StartAttachmentUploadBody,
    response: {
      200: 'StartAttachmentUploadResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'ValidationException',
      484: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides a pre-signed Amazon S3 URL in response for uploading the file directly to S3.</p> <note> <p> <code>ConnectionToken</code> is used for invoking this API instead of <code>ParticipantToken</code>.</p> </note> <p>The Amazon Connect Participant Service APIs do not use <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 authentication</a>.</p>',
      operationId: 'StartAttachmentUpload',
    },
  })
