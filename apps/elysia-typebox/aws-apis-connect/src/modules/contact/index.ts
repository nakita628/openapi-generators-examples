import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  AttributeValueSchema,
  AttributesSchema,
  BooleanSchema,
  ChatContentSchema,
  ChatContentTypeSchema,
  ChatParticipantRoleConfigSchema,
  ChatStreamingEndpointARNSchema,
  ContactIdSchema,
  ContactNotFoundExceptionSchema,
  CreateParticipantResponseSchema,
  DestinationNotAllowedExceptionSchema,
  DisplayNameSchema,
  GetContactAttributesResponseSchema,
  ISO8601DatetimeSchema,
  IdempotencyExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  MonitorCapabilitySchema,
  MonitorContactResponseSchema,
  OutboundContactNotPermittedExceptionSchema,
  ParticipantIdSchema,
  ParticipantRoleSchema,
  ParticipantTimerActionSchema,
  ParticipantTimerConfigListSchema,
  ParticipantTimerConfigurationSchema,
  ParticipantTimerDurationInMinutesSchema,
  ParticipantTimerTypeSchema,
  ParticipantTimerValueSchema,
  ParticipantTokenSchema,
  ParticipantTokenCredentialsSchema,
  ReferenceSchema,
  ReferenceTypeSchema,
  ReferenceValueSchema,
  RehydrationTypeSchema,
  ResourceNotFoundExceptionSchema,
  ResumeContactRecordingResponseSchema,
  ServiceQuotaExceededExceptionSchema,
  StartChatContactResponseSchema,
  StartContactRecordingResponseSchema,
  StartContactStreamingResponseSchema,
  StartOutboundVoiceContactResponseSchema,
  StartTaskContactResponseSchema,
  StopContactRecordingResponseSchema,
  StopContactResponseSchema,
  StopContactStreamingResponseSchema,
  StreamingIdSchema,
  SupportedMessagingContentTypeSchema,
  SuspendContactRecordingResponseSchema,
  ThrottlingExceptionSchema,
  TimerEligibleParticipantRolesSchema,
  TransferContactResponseSchema,
  UpdateContactAttributesResponseSchema,
  UpdateContactScheduleResponseSchema,
  UpdateParticipantRoleConfigResponseSchema,
  VoiceRecordingTrackSchema,
} from '../../components/schemas'
import { ContactModel } from './model'

export const contact = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AttributeValue: AttributeValueSchema,
    Attributes: AttributesSchema,
    Boolean: BooleanSchema,
    ChatContent: ChatContentSchema,
    ChatContentType: ChatContentTypeSchema,
    ChatParticipantRoleConfig: ChatParticipantRoleConfigSchema,
    ChatStreamingEndpointARN: ChatStreamingEndpointARNSchema,
    ContactId: ContactIdSchema,
    ContactNotFoundException: ContactNotFoundExceptionSchema,
    CreateParticipantResponse: CreateParticipantResponseSchema,
    DestinationNotAllowedException: DestinationNotAllowedExceptionSchema,
    DisplayName: DisplayNameSchema,
    GetContactAttributesResponse: GetContactAttributesResponseSchema,
    ISO8601Datetime: ISO8601DatetimeSchema,
    IdempotencyException: IdempotencyExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MonitorCapability: MonitorCapabilitySchema,
    MonitorContactResponse: MonitorContactResponseSchema,
    OutboundContactNotPermittedException: OutboundContactNotPermittedExceptionSchema,
    ParticipantId: ParticipantIdSchema,
    ParticipantRole: ParticipantRoleSchema,
    ParticipantTimerAction: ParticipantTimerActionSchema,
    ParticipantTimerConfigList: ParticipantTimerConfigListSchema,
    ParticipantTimerConfiguration: ParticipantTimerConfigurationSchema,
    ParticipantTimerDurationInMinutes: ParticipantTimerDurationInMinutesSchema,
    ParticipantTimerType: ParticipantTimerTypeSchema,
    ParticipantTimerValue: ParticipantTimerValueSchema,
    ParticipantToken: ParticipantTokenSchema,
    ParticipantTokenCredentials: ParticipantTokenCredentialsSchema,
    Reference: ReferenceSchema,
    ReferenceType: ReferenceTypeSchema,
    ReferenceValue: ReferenceValueSchema,
    RehydrationType: RehydrationTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResumeContactRecordingResponse: ResumeContactRecordingResponseSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StartChatContactResponse: StartChatContactResponseSchema,
    StartContactRecordingResponse: StartContactRecordingResponseSchema,
    StartContactStreamingResponse: StartContactStreamingResponseSchema,
    StartOutboundVoiceContactResponse: StartOutboundVoiceContactResponseSchema,
    StartTaskContactResponse: StartTaskContactResponseSchema,
    StopContactRecordingResponse: StopContactRecordingResponseSchema,
    StopContactResponse: StopContactResponseSchema,
    StopContactStreamingResponse: StopContactStreamingResponseSchema,
    StreamingId: StreamingIdSchema,
    SupportedMessagingContentType: SupportedMessagingContentTypeSchema,
    SuspendContactRecordingResponse: SuspendContactRecordingResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TimerEligibleParticipantRoles: TimerEligibleParticipantRolesSchema,
    TransferContactResponse: TransferContactResponseSchema,
    UpdateContactAttributesResponse: UpdateContactAttributesResponseSchema,
    UpdateContactScheduleResponse: UpdateContactScheduleResponseSchema,
    UpdateParticipantRoleConfigResponse: UpdateParticipantRoleConfigResponseSchema,
    VoiceRecordingTrack: VoiceRecordingTrackSchema,
  })
  .post('/contact/create-participant', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.CreateParticipantHeaders,
    body: ContactModel.CreateParticipantBody,
    response: {
      200: 'CreateParticipantResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalServiceException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Adds a new participant into an on-going chat contact. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-customize-flow.html">Customize chat flow experiences by integrating custom participants</a>.',
      operationId: 'CreateParticipant',
    },
  })
  .get('/contact/attributes/:InstanceId/:InitialContactId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContactModel.GetContactAttributesParams,
    headers: ContactModel.GetContactAttributesHeaders,
    response: {
      200: 'GetContactAttributesResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the contact attributes for the specified contact.',
      operationId: 'GetContactAttributes',
    },
  })
  .post('/contact/monitor', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.MonitorContactHeaders,
    body: ContactModel.MonitorContactBody,
    response: {
      200: 'MonitorContactResponse',
      480: 'InvalidRequestException',
      481: 'IdempotencyException',
      482: 'AccessDeniedException',
      483: 'ResourceNotFoundException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
      486: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Initiates silent monitoring of a contact. The Contact Control Panel (CCP) of the user specified by <i>userId</i> will be set to silent monitoring mode on the contact.',
      operationId: 'MonitorContact',
    },
  })
  .post('/contact/resume-recording', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.ResumeContactRecordingHeaders,
    body: ContactModel.ResumeContactRecordingBody,
    response: {
      200: 'ResumeContactRecordingResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>When a contact is being recorded, and the recording has been suspended using SuspendContactRecording, this API resumes recording the call.</p> <p>Only voice recordings are supported at this time.</p>',
      operationId: 'ResumeContactRecording',
    },
  })
  .put('/contact/chat', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.StartChatContactHeaders,
    body: ContactModel.StartChatContactBody,
    response: {
      200: 'StartChatContactResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalServiceException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Initiates a flow to start a new chat for the customer. Response of this API provides a token required to obtain credentials from the <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html">CreateParticipantConnection</a> API in the Amazon Connect Participant Service.</p> <p>When a new chat contact is successfully created, clients must subscribe to the participant’s connection for the created chat within 5 minutes. This is achieved by invoking <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html">CreateParticipantConnection</a> with WEBSOCKET and CONNECTION_CREDENTIALS. </p> <p>A 429 error occurs in the following situations:</p> <ul> <li> <p>API rate limit is exceeded. API TPS throttling returns a <code>TooManyRequests</code> exception.</p> </li> <li> <p>The <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">quota for concurrent active chats</a> is exceeded. Active chat throttling returns a <code>LimitExceededException</code>.</p> </li> </ul> <p>If you use the <code>ChatDurationInMinutes</code> parameter and receive a 400 error, your account may not support the ability to configure custom chat durations. For more information, contact Amazon Web Services Support. </p> <p>For more information about chat, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat.html">Chat</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'StartChatContact',
    },
  })
  .post('/contact/start-recording', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.StartContactRecordingHeaders,
    body: ContactModel.StartContactRecordingBody,
    response: {
      200: 'StartContactRecordingResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Starts recording the contact: </p> <ul> <li> <p>If the API is called <i>before</i> the agent joins the call, recording starts when the agent joins the call.</p> </li> <li> <p>If the API is called <i>after</i> the agent joins the call, recording starts at the time of the API call.</p> </li> </ul> <p>StartContactRecording is a one-time action. For example, if you use StopContactRecording to stop recording an ongoing call, you can\'t use StartContactRecording to restart it. For scenarios where the recording has started and you want to suspend and resume it, such as when collecting sensitive information (for example, a credit card number), use SuspendContactRecording and ResumeContactRecording.</p> <p>You can use this API to override the recording behavior configured in the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/set-recording-behavior.html">Set recording behavior</a> block.</p> <p>Only voice recordings are supported at this time.</p>',
      operationId: 'StartContactRecording',
    },
  })
  .post('/contact/start-streaming', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.StartContactStreamingHeaders,
    body: ContactModel.StartContactStreamingBody,
    response: {
      200: 'StartContactStreamingResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalServiceException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p> Initiates real-time message streaming for a new chat contact.</p> <p> For more information about message streaming, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-message-streaming.html">Enable real-time chat message streaming</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'StartContactStreaming',
    },
  })
  .put('/contact/outbound-voice', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.StartOutboundVoiceContactHeaders,
    body: ContactModel.StartOutboundVoiceContactBody,
    response: {
      200: 'StartOutboundVoiceContactResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalServiceException',
      484: 'LimitExceededException',
      485: 'DestinationNotAllowedException',
      486: 'OutboundContactNotPermittedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Places an outbound call to a contact, and then initiates the flow. It performs the actions in the flow that\'s specified (in <code>ContactFlowId</code>).</p> <p>Agents do not initiate the outbound API, which means that they do not dial the contact. If the flow places an outbound call to a contact, and then puts the contact in queue, the call is then routed to the agent, like any other inbound case.</p> <p>There is a 60-second dialing timeout for this operation. If the call is not connected after 60 seconds, it fails.</p> <note> <p>UK numbers with a 447 prefix are not allowed by default. Before you can dial these UK mobile numbers, you must submit a service quota increase request. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect Service Quotas</a> in the <i>Amazon Connect Administrator Guide</i>. </p> </note> <note> <p>Campaign calls are not allowed by default. Before you can make a call with <code>TrafficType</code> = <code>CAMPAIGN</code>, you must submit a service quota increase request to the quota <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html#outbound-communications-quotas">Amazon Connect campaigns</a>. </p> </note>',
      operationId: 'StartOutboundVoiceContact',
    },
  })
  .put('/contact/task', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.StartTaskContactHeaders,
    body: ContactModel.StartTaskContactBody,
    response: {
      200: 'StartTaskContactResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ServiceQuotaExceededException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Initiates a flow to start a new task.',
      operationId: 'StartTaskContact',
    },
  })
  .post('/contact/stop', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.StopContactHeaders,
    body: ContactModel.StopContactBody,
    response: {
      200: 'StopContactResponse',
      480: 'InvalidRequestException',
      481: 'ContactNotFoundException',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Ends the specified contact. This call does not work for the following initiation methods:</p> <ul> <li> <p>DISCONNECT</p> </li> <li> <p>TRANSFER</p> </li> <li> <p>QUEUE_TRANSFER</p> </li> </ul>',
      operationId: 'StopContact',
    },
  })
  .post('/contact/stop-recording', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.StopContactRecordingHeaders,
    body: ContactModel.StopContactRecordingBody,
    response: {
      200: 'StopContactRecordingResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        "<p>Stops recording a call when a contact is being recorded. StopContactRecording is a one-time action. If you use StopContactRecording to stop recording an ongoing call, you can't use StartContactRecording to restart it. For scenarios where the recording has started and you want to suspend it for sensitive information (for example, to collect a credit card number), and then restart it, use SuspendContactRecording and ResumeContactRecording.</p> <p>Only voice recordings are supported at this time.</p>",
      operationId: 'StopContactRecording',
    },
  })
  .post('/contact/stop-streaming', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.StopContactStreamingHeaders,
    body: ContactModel.StopContactStreamingBody,
    response: {
      200: 'StopContactStreamingResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        ' Ends message streaming on a specified contact. To restart message streaming on that contact, call the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_StartContactStreaming.html">StartContactStreaming</a> API. ',
      operationId: 'StopContactStreaming',
    },
  })
  .post('/contact/suspend-recording', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.SuspendContactRecordingHeaders,
    body: ContactModel.SuspendContactRecordingBody,
    response: {
      200: 'SuspendContactRecordingResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>When a contact is being recorded, this API suspends recording the call. For example, you might suspend the call recording while collecting sensitive information, such as a credit card number. Then use ResumeContactRecording to restart recording. </p> <p>The period of time that the recording is suspended is filled with silence in the final recording. </p> <p>Only voice recordings are supported at this time.</p>',
      operationId: 'SuspendContactRecording',
    },
  })
  .post('/contact/transfer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.TransferContactHeaders,
    body: ContactModel.TransferContactBody,
    response: {
      200: 'TransferContactResponse',
      480: 'InvalidRequestException',
      481: 'IdempotencyException',
      482: 'AccessDeniedException',
      483: 'ResourceNotFoundException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
      486: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Transfers contacts from one agent or queue to another agent or queue at any point after a contact is created. You can transfer a contact to another queue by providing the flow which orchestrates the contact to the destination queue. This gives you more control over contact handling and helps you adhere to the service level agreement (SLA) guaranteed to your customers.</p> <p>Note the following requirements:</p> <ul> <li> <p>Transfer is supported for only <code>TASK</code> contacts.</p> </li> <li> <p>Do not use both <code>QueueId</code> and <code>UserId</code> in the same call.</p> </li> <li> <p>The following flow types are supported: Inbound flow, Transfer to agent flow, and Transfer to queue flow.</p> </li> <li> <p>The <code>TransferContact</code> API can be called only on active contacts.</p> </li> <li> <p>A contact cannot be transferred more than 11 times.</p> </li> </ul>',
      operationId: 'TransferContact',
    },
  })
  .post('/contact/attributes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.UpdateContactAttributesHeaders,
    body: ContactModel.UpdateContactAttributesBody,
    response: {
      200: 'UpdateContactAttributesResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates or updates user-defined contact attributes associated with the specified contact.</p> <p>You can create or update user-defined attributes for both ongoing and completed contacts. For example, while the call is active, you can update the customer\'s name or the reason the customer called. You can add notes about steps that the agent took during the call that display to the next agent that takes the call. You can also update attributes for a contact using data from your CRM application and save the data with the contact in Amazon Connect. You could also flag calls for additional analysis, such as legal review or to identify abusive callers.</p> <p>Contact attributes are available in Amazon Connect for 24 months, and are then deleted. For information about contact record retention and the maximum size of the contact record attributes section, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html#feature-limits">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>. </p>',
      operationId: 'UpdateContactAttributes',
    },
  })
  .post('/contact/schedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContactModel.UpdateContactScheduleHeaders,
    body: ContactModel.UpdateContactScheduleBody,
    response: {
      200: 'UpdateContactScheduleResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'LimitExceededException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Updates the scheduled time of a task contact that is already scheduled.',
      operationId: 'UpdateContactSchedule',
    },
  })
  .put(
    '/contact/participant-role-config/:InstanceId/:ContactId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ContactModel.UpdateParticipantRoleConfigParams,
      headers: ContactModel.UpdateParticipantRoleConfigHeaders,
      body: ContactModel.UpdateParticipantRoleConfigBody,
      response: {
        200: 'UpdateParticipantRoleConfigResponse',
        480: 'InvalidRequestException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'AccessDeniedException',
        484: 'ThrottlingException',
        485: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates timeouts for when human chat participants are to be considered idle, and when agents are automatically disconnected from a chat due to idleness. You can set four timers:</p> <ul> <li> <p>Customer idle timeout</p> </li> <li> <p>Customer auto-disconnect timeout</p> </li> <li> <p>Agent idle timeout</p> </li> <li> <p>Agent auto-disconnect timeout</p> </li> </ul> <p>For more information about how chat timeouts work, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html">Set up chat timeouts for human participants</a>. </p>',
        operationId: 'UpdateParticipantRoleConfig',
      },
    },
  )
