import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ParticipantRoleSchema,
  DisplayNameSchema,
  ReferenceTypeSchema,
  MonitorCapabilitySchema,
  AttributeValueSchema,
  ChatContentTypeSchema,
  ChatContentSchema,
  SupportedMessagingContentTypeSchema,
  RehydrationTypeSchema,
  ContactIdSchema,
  VoiceRecordingTrackSchema,
  ChatStreamingEndpointARNSchema,
  BooleanSchema,
  ReferenceSchema,
  ChatParticipantRoleConfigSchema,
} from '../components'

export const contactHandler = new Hono()
  .post(
    '/contact/create-participant',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance. ',
        }),
        ContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description:
            'The identifier of the contact in this instance of Amazon Connect. Only contacts in the CHAT channel are supported.',
        }),
        ClientToken: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
        ),
        ParticipantDetails: Type.Object(
          {
            ParticipantRole: Type.Optional(
              Type.Intersect([
                ParticipantRoleSchema,
                Type.Any({ description: 'The role of the participant being added.' }),
              ]),
            ),
            DisplayName: Type.Optional(
              Type.Intersect([
                DisplayNameSchema,
                Type.Any({ description: 'The display name of the participant.' }),
              ]),
            ),
          },
          { description: 'The details to add for the participant.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contact/attributes/:InstanceId/:InitialContactId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        InitialContactId: Type.String({ minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contact/references/:InstanceId/:ContactId#referenceTypes',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        ContactId: Type.String({ minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        referenceTypes: Type.Array(ReferenceTypeSchema, { maxItems: 6 }),
        nextToken: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/monitor',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can find the instanceId in the ARN of the instance.',
        }),
        ContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The identifier of the contact.',
        }),
        UserId: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The identifier of the user account.',
        }),
        AllowedMonitorCapabilities: Type.Optional(
          Type.Array(MonitorCapabilitySchema, {
            maxItems: 2,
            description:
              'Specify which monitoring actions the user is allowed to take. For example, whether the user is allowed to escalate from silent monitoring to barge.',
          }),
        ),
        ClientToken: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/resume-recording',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
        ContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The identifier of the contact.',
        }),
        InitialContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description:
            'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contact/chat',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
        ContactFlowId: Type.String({
          maxLength: 500,
          description:
            '<p>The identifier of the flow for initiating the chat. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
        }),
        Attributes: Type.Optional(
          Type.Record(Type.String(), AttributeValueSchema, {
            description:
              '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes. They can be accessed in flows just like any other contact attributes. </p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          }),
        ),
        ParticipantDetails: Type.Object(
          {
            DisplayName: Type.Optional(
              Type.Intersect([
                DisplayNameSchema,
                Type.Any({ description: 'Display name of the participant.' }),
              ]),
            ),
          },
          { description: "The customer's details." },
        ),
        InitialMessage: Type.Optional(
          Type.Object(
            {
              ContentType: Type.Optional(
                Type.Intersect([
                  ChatContentTypeSchema,
                  Type.Any({
                    description:
                      'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
                  }),
                ]),
              ),
              Content: Type.Optional(
                Type.Intersect([
                  ChatContentSchema,
                  Type.Any({
                    description:
                      '<p>The content of the chat message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
                  }),
                ]),
              ),
            },
            { description: 'A chat message.' },
          ),
        ),
        ClientToken: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
        ),
        ChatDurationInMinutes: Type.Optional(
          Type.Integer({
            minimum: 60,
            maximum: 10080,
            description:
              'The total duration of the newly started chat session. If not specified, the chat session duration defaults to 25 hour. The minimum configurable time is 60 minutes. The maximum configurable time is 10,080 minutes (7 days).',
          }),
        ),
        SupportedMessagingContentTypes: Type.Optional(
          Type.Array(SupportedMessagingContentTypeSchema, {
            description:
              '<p>The supported chat message content types. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, <code>application/vnd.amazonaws.connect.message.interactive</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>. </p> <p>Content types must always contain <code>text/plain</code>. You can then put any other supported type in the list. For example, all the following lists are valid because they contain <code>text/plain</code>: <code>[text/plain, text/markdown, application/json]</code>, <code>[text/markdown, text/plain]</code>, <code>[text/plain, application/json, application/vnd.amazonaws.connect.message.interactive.response]</code>. </p> <note> <p>The type <code>application/vnd.amazonaws.connect.message.interactive</code> is required to use the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/show-view-block.html">Show view</a> flow block.</p> </note>',
          }),
        ),
        PersistentChat: Type.Optional(
          Type.Object(
            {
              RehydrationType: Type.Optional(
                Type.Intersect([
                  RehydrationTypeSchema,
                  Type.Any({
                    description:
                      '<p>The contactId that is used for rehydration depends on the rehydration type. RehydrationType is required for persistent chat. </p> <ul> <li> <p> <code>ENTIRE_PAST_SESSION</code>: Rehydrates a chat from the most recently terminated past chat contact of the specified past ended chat session. To use this type, provide the <code>initialContactId</code> of the past ended chat session in the <code>sourceContactId</code> field. In this type, Amazon Connect determines the most recent chat contact on the specified chat session that has ended, and uses it to start a persistent chat. </p> </li> <li> <p> <code>FROM_SEGMENT</code>: Rehydrates a chat from the past chat contact that is specified in the <code>sourceContactId</code> field. </p> </li> </ul> <p>The actual contactId used for rehydration is provided in the response of this API. </p>',
                  }),
                ]),
              ),
              SourceContactId: Type.Optional(
                Type.Intersect([
                  ContactIdSchema,
                  Type.Any({
                    description:
                      'The contactId from which a persistent chat session must be started.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
            },
          ),
        ),
        RelatedContactId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 256,
            description:
              '<p>The unique identifier for an Amazon Connect contact. This identifier is related to the chat starting.</p> <note> <p>You cannot provide data for both RelatedContactId and PersistentChat. </p> </note>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/start-recording',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
        ContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The identifier of the contact.',
        }),
        InitialContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description:
            'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        }),
        VoiceRecordingConfiguration: Type.Object(
          {
            VoiceRecordingTrack: Type.Optional(
              Type.Intersect([
                VoiceRecordingTrackSchema,
                Type.Any({ description: 'Identifies which track is being recorded.' }),
              ]),
            ),
          },
          { description: 'Contains information about the recording configuration settings.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/start-streaming',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
        ContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description:
            'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        }),
        ChatStreamingConfiguration: Type.Object(
          {
            StreamingEndpointArn: Type.Optional(
              Type.Intersect([
                ChatStreamingEndpointARNSchema,
                Type.Any({
                  description:
                    'The Amazon Resource Name (ARN) of the standard Amazon SNS topic. The Amazon Resource Name (ARN) of the streaming endpoint that is used to publish real-time message streaming for chat conversations.',
                }),
              ]),
            ),
          },
          {
            description: 'The streaming configuration, such as the Amazon SNS streaming endpoint.',
          },
        ),
        ClientToken: Type.String({
          maxLength: 500,
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contact/outbound-voice',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DestinationPhoneNumber: Type.String({
          pattern: '\\\\+[1-9]\\\\d{1,14}$',
          description: 'The phone number of the customer, in E.164 format.',
        }),
        ContactFlowId: Type.String({
          maxLength: 500,
          description:
            '<p>The identifier of the flow for the outbound call. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
        }),
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
        ClientToken: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. The token is valid for 7 days after creation. If a contact is already started, the contact ID is returned. ',
          }),
        ),
        SourcePhoneNumber: Type.Optional(
          Type.String({
            pattern: '\\\\+[1-9]\\\\d{1,14}$',
            description:
              'The phone number associated with the Amazon Connect instance, in E.164 format. If you do not specify a source phone number, you must specify a queue.',
          }),
        ),
        QueueId: Type.Optional(
          Type.String({
            description:
              'The queue for the call. If you specify a queue, the phone displayed for caller ID is the phone number specified in the queue. If you do not specify a queue, the queue defined in the flow is used. If you do not specify a queue, you must specify a source phone number.',
          }),
        ),
        Attributes: Type.Optional(
          Type.Record(Type.String(), AttributeValueSchema, {
            description:
              '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          }),
        ),
        AnswerMachineDetectionConfig: Type.Optional(
          Type.Object(
            {
              EnableAnswerMachineDetection: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({
                    description:
                      'The flag to indicate if answer machine detection analysis needs to be performed for a voice call. If set to <code>true</code>, <code>TrafficType</code> must be set as <code>CAMPAIGN</code>. ',
                  }),
                ]),
              ),
              AwaitAnswerMachinePrompt: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'Wait for the answering machine prompt.' }),
                ]),
              ),
            },
            { description: 'Configuration of the answering machine detection.' },
          ),
        ),
        CampaignId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'The campaign identifier of the outbound communication.',
          }),
        ),
        TrafficType: Type.Optional(
          Type.Union([Type.Literal('GENERAL'), Type.Literal('CAMPAIGN')], {
            description:
              'Denotes the class of traffic. Calls with different traffic types are handled differently by Amazon Connect. The default value is <code>GENERAL</code>. Use <code>CAMPAIGN</code> if <code>EnableAnswerMachineDetection</code> is set to <code>true</code>. For all other cases, use <code>GENERAL</code>. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contact/task',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
        PreviousContactId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 256,
            description: 'The identifier of the previous chat, voice, or task contact. ',
          }),
        ),
        ContactFlowId: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              '<p>The identifier of the flow for initiating the tasks. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
          }),
        ),
        Attributes: Type.Optional(
          Type.Record(Type.String(), AttributeValueSchema, {
            description:
              '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          }),
        ),
        Name: Type.String({
          minLength: 0,
          maxLength: 512,
          description:
            'The name of a task that is shown to an agent in the Contact Control Panel (CCP).',
        }),
        References: Type.Optional(
          Type.Record(Type.String(), ReferenceSchema, {
            description:
              'A formatted URL that is shown to an agent in the Contact Control Panel (CCP).',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 4096,
            description:
              'A description of the task that is shown to an agent in the Contact Control Panel (CCP).',
          }),
        ),
        ClientToken: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
        ),
        ScheduledTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
          }),
        ),
        TaskTemplateId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 500,
            description: 'A unique identifier for the task template.',
          }),
        ),
        QuickConnectId: Type.Optional(
          Type.String({ description: 'The identifier for the quick connect.' }),
        ),
        RelatedContactId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 256,
            description:
              'The contactId that is <a href="https://docs.aws.amazon.com/connect/latest/adminguide/tasks.html#linked-tasks">related</a> to this contact.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/stop',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The ID of the contact.',
        }),
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/stop-recording',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
        ContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The identifier of the contact.',
        }),
        InitialContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description:
            'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/stop-streaming',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
        ContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description:
            'The identifier of the contact. This is the identifier of the contact that is associated with the first interaction with the contact center.',
        }),
        StreamingId: Type.String({
          minLength: 1,
          maxLength: 100,
          description: 'The identifier of the streaming configuration enabled. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/suspend-recording',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
        ContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The identifier of the contact.',
        }),
        InitialContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description:
            'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/transfer',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
        ContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The identifier of the contact in this instance of Amazon Connect. ',
        }),
        QueueId: Type.Optional(Type.String({ description: 'The identifier for the queue.' })),
        UserId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 256,
            description: 'The identifier for the user.',
          }),
        ),
        ContactFlowId: Type.String({ maxLength: 500, description: 'The identifier of the flow.' }),
        ClientToken: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/attributes',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InitialContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description:
            'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
        }),
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
        Attributes: Type.Record(Type.String(), AttributeValueSchema, {
          description:
            '<p>The Amazon Connect attributes. These attributes can be accessed in flows just like any other contact attributes.</p> <p>You can have up to 32,768 UTF-8 bytes across all attributes for a contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/schedule',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        InstanceId: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
        }),
        ContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The identifier of the contact.',
        }),
        ScheduledTime: Type.String({
          format: 'date-time',
          description:
            'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contact/participant-role-config/:InstanceId/:ContactId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        ContactId: Type.String({ minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ChannelConfiguration: Type.Object(
          {
            Chat: Type.Optional(
              Type.Intersect([
                ChatParticipantRoleConfigSchema,
                Type.Any({
                  description: 'Configuration information for the chat participant role.',
                }),
              ]),
            ),
          },
          { description: 'Configuration information for the chat participant role.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
