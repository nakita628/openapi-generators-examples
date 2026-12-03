import { t, type UnwrapSchema } from 'elysia'
import {
  AttributeValueSchema,
  BooleanSchema,
  ChatContentSchema,
  ChatContentTypeSchema,
  ChatParticipantRoleConfigSchema,
  ChatStreamingEndpointARNSchema,
  ContactIdSchema,
  DisplayNameSchema,
  MonitorCapabilitySchema,
  ParticipantRoleSchema,
  ReferenceSchema,
  RehydrationTypeSchema,
  SupportedMessagingContentTypeSchema,
  VoiceRecordingTrackSchema,
} from '../../components/schemas'

export const ContactModel = {
  CreateParticipantHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateParticipantBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance. ',
    }),
    ContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description:
        'The identifier of the contact in this instance of Amazon Connect. Only contacts in the CHAT channel are supported.',
    }),
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
    ParticipantDetails: t.Object(
      {
        ParticipantRole: t.Optional(t.Intersect([ParticipantRoleSchema, t.Unknown()])),
        DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
      },
      { description: 'The details to add for the participant.' },
    ),
  }),
  GetContactAttributesParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    InitialContactId: t.String({ minLength: 1, maxLength: 256 }),
  }),
  GetContactAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  MonitorContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  MonitorContactBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can find the instanceId in the ARN of the instance.',
    }),
    ContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The identifier of the contact.',
    }),
    UserId: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The identifier of the user account.',
    }),
    AllowedMonitorCapabilities: t.Optional(
      t.Array(MonitorCapabilitySchema, {
        maxItems: 2,
        description:
          'Specify which monitoring actions the user is allowed to take. For example, whether the user is allowed to escalate from silent monitoring to barge.',
      }),
    ),
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
  }),
  ResumeContactRecordingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ResumeContactRecordingBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
    ContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The identifier of the contact.',
    }),
    InitialContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description:
        'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
    }),
  }),
  StartChatContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartChatContactBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
    ContactFlowId: t.String({
      maxLength: 500,
      description:
        '<p>The identifier of the flow for initiating the chat. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
    }),
    Attributes: t.Optional(
      t.Record(t.String(), AttributeValueSchema, {
        description:
          '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes. They can be accessed in flows just like any other contact attributes. </p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
      }),
    ),
    ParticipantDetails: t.Object(
      { DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])) },
      { description: "The customer's details." },
    ),
    InitialMessage: t.Optional(
      t.Object(
        {
          ContentType: t.Optional(t.Intersect([ChatContentTypeSchema, t.Unknown()])),
          Content: t.Optional(t.Intersect([ChatContentSchema, t.Unknown()])),
        },
        { description: 'A chat message.' },
      ),
    ),
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
    ChatDurationInMinutes: t.Optional(
      t.Integer({
        minimum: 60,
        maximum: 10080,
        description:
          'The total duration of the newly started chat session. If not specified, the chat session duration defaults to 25 hour. The minimum configurable time is 60 minutes. The maximum configurable time is 10,080 minutes (7 days).',
      }),
    ),
    SupportedMessagingContentTypes: t.Optional(
      t.Array(SupportedMessagingContentTypeSchema, {
        description:
          '<p>The supported chat message content types. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, <code>application/vnd.amazonaws.connect.message.interactive</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>. </p> <p>Content types must always contain <code>text/plain</code>. You can then put any other supported type in the list. For example, all the following lists are valid because they contain <code>text/plain</code>: <code>[text/plain, text/markdown, application/json]</code>, <code>[text/markdown, text/plain]</code>, <code>[text/plain, application/json, application/vnd.amazonaws.connect.message.interactive.response]</code>. </p> <note> <p>The type <code>application/vnd.amazonaws.connect.message.interactive</code> is required to use the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/show-view-block.html">Show view</a> flow block.</p> </note>',
      }),
    ),
    PersistentChat: t.Optional(
      t.Object(
        {
          RehydrationType: t.Optional(t.Intersect([RehydrationTypeSchema, t.Unknown()])),
          SourceContactId: t.Optional(t.Intersect([ContactIdSchema, t.Unknown()])),
        },
        {
          description:
            'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
        },
      ),
    ),
    RelatedContactId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        description:
          '<p>The unique identifier for an Amazon Connect contact. This identifier is related to the chat starting.</p> <note> <p>You cannot provide data for both RelatedContactId and PersistentChat. </p> </note>',
      }),
    ),
  }),
  StartContactRecordingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartContactRecordingBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
    ContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The identifier of the contact.',
    }),
    InitialContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description:
        'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
    }),
    VoiceRecordingConfiguration: t.Object(
      { VoiceRecordingTrack: t.Optional(t.Intersect([VoiceRecordingTrackSchema, t.Unknown()])) },
      { description: 'Contains information about the recording configuration settings.' },
    ),
  }),
  StartContactStreamingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartContactStreamingBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
    ContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description:
        'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
    }),
    ChatStreamingConfiguration: t.Object(
      {
        StreamingEndpointArn: t.Optional(
          t.Intersect([ChatStreamingEndpointARNSchema, t.Unknown()]),
        ),
      },
      { description: 'The streaming configuration, such as the Amazon SNS streaming endpoint.' },
    ),
    ClientToken: t.String({
      maxLength: 500,
      description:
        'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    }),
  }),
  StartOutboundVoiceContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartOutboundVoiceContactBody: t.Object({
    DestinationPhoneNumber: t.String({
      pattern: '\\\\+[1-9]\\\\d{1,14}$',
      description: 'The phone number of the customer, in E.164 format.',
    }),
    ContactFlowId: t.String({
      maxLength: 500,
      description:
        '<p>The identifier of the flow for the outbound call. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
    }),
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. The token is valid for 7 days after creation. If a contact is already started, the contact ID is returned. ',
      }),
    ),
    SourcePhoneNumber: t.Optional(
      t.String({
        pattern: '\\\\+[1-9]\\\\d{1,14}$',
        description:
          'The phone number associated with the Amazon Connect instance, in E.164 format. If you do not specify a source phone number, you must specify a queue.',
      }),
    ),
    QueueId: t.Optional(
      t.String({
        description:
          'The queue for the call. If you specify a queue, the phone displayed for caller ID is the phone number specified in the queue. If you do not specify a queue, the queue defined in the flow is used. If you do not specify a queue, you must specify a source phone number.',
      }),
    ),
    Attributes: t.Optional(
      t.Record(t.String(), AttributeValueSchema, {
        description:
          '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
      }),
    ),
    AnswerMachineDetectionConfig: t.Optional(
      t.Object(
        {
          EnableAnswerMachineDetection: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          AwaitAnswerMachinePrompt: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        { description: 'Configuration of the answering machine detection.' },
      ),
    ),
    CampaignId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        description: 'The campaign identifier of the outbound communication.',
      }),
    ),
    TrafficType: t.Optional(
      t.UnionEnum(['GENERAL', 'CAMPAIGN'], {
        description:
          'Denotes the class of traffic. Calls with different traffic types are handled differently by Amazon Connect. The default value is <code>GENERAL</code>. Use <code>CAMPAIGN</code> if <code>EnableAnswerMachineDetection</code> is set to <code>true</code>. For all other cases, use <code>GENERAL</code>. ',
        default: undefined,
      }),
    ),
  }),
  StartTaskContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartTaskContactBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
    PreviousContactId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        description: 'The identifier of the previous chat, voice, or task contact. ',
      }),
    ),
    ContactFlowId: t.Optional(
      t.String({
        maxLength: 500,
        description:
          '<p>The identifier of the flow for initiating the tasks. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
      }),
    ),
    Attributes: t.Optional(
      t.Record(t.String(), AttributeValueSchema, {
        description:
          '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
      }),
    ),
    Name: t.String({
      minLength: 0,
      maxLength: 512,
      description:
        'The name of a task that is shown to an agent in the Contact Control Panel (CCP).',
    }),
    References: t.Optional(
      t.Record(t.String(), ReferenceSchema, {
        description:
          'A formatted URL that is shown to an agent in the Contact Control Panel (CCP).',
      }),
    ),
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 4096,
        description:
          'A description of the task that is shown to an agent in the Contact Control Panel (CCP).',
      }),
    ),
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
    ScheduledTime: t.Optional(
      t.Date({
        description:
          'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
      }),
    ),
    TaskTemplateId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        description: 'A unique identifier for the task template.',
      }),
    ),
    QuickConnectId: t.Optional(t.String({ description: 'The identifier for the quick connect.' })),
    RelatedContactId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        description:
          'The contactId that is <a href="https://docs.aws.amazon.com/connect/latest/adminguide/tasks.html#linked-tasks">related</a> to this contact.',
      }),
    ),
  }),
  StopContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopContactBody: t.Object({
    ContactId: t.String({ minLength: 1, maxLength: 256, description: 'The ID of the contact.' }),
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
  }),
  StopContactRecordingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopContactRecordingBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
    ContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The identifier of the contact.',
    }),
    InitialContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description:
        'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
    }),
  }),
  StopContactStreamingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StopContactStreamingBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
    ContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description:
        'The identifier of the contact. This is the identifier of the contact that is associated with the first interaction with the contact center.',
    }),
    StreamingId: t.String({
      minLength: 1,
      maxLength: 100,
      description: 'The identifier of the streaming configuration enabled. ',
    }),
  }),
  SuspendContactRecordingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SuspendContactRecordingBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
    ContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The identifier of the contact.',
    }),
    InitialContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description:
        'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
    }),
  }),
  TransferContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TransferContactBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
    ContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The identifier of the contact in this instance of Amazon Connect. ',
    }),
    QueueId: t.Optional(t.String({ description: 'The identifier for the queue.' })),
    UserId: t.Optional(
      t.String({ minLength: 1, maxLength: 256, description: 'The identifier for the user.' }),
    ),
    ContactFlowId: t.String({ maxLength: 500, description: 'The identifier of the flow.' }),
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
  }),
  UpdateContactAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactAttributesBody: t.Object({
    InitialContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description:
        'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
    }),
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
    Attributes: t.Record(t.String(), AttributeValueSchema, {
      description:
        '<p>The Amazon Connect attributes. These attributes can be accessed in flows just like any other contact attributes.</p> <p>You can have up to 32,768 UTF-8 bytes across all attributes for a contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
    }),
  }),
  UpdateContactScheduleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactScheduleBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
    ContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The identifier of the contact.',
    }),
    ScheduledTime: t.Date({
      description:
        'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
    }),
  }),
  UpdateParticipantRoleConfigParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    ContactId: t.String({ minLength: 1, maxLength: 256 }),
  }),
  UpdateParticipantRoleConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateParticipantRoleConfigBody: t.Object({
    ChannelConfiguration: t.Object(
      { Chat: t.Optional(t.Intersect([ChatParticipantRoleConfigSchema, t.Unknown()])) },
      { description: 'Configuration information for the chat participant role.' },
    ),
  }),
} as const

export type ContactModel = {
  [k in keyof typeof ContactModel]: UnwrapSchema<(typeof ContactModel)[k]>
}
