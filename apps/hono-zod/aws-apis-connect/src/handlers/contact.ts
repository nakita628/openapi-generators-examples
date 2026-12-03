import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance. ',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact in this instance of Amazon Connect. Only contacts in the CHAT channel are supported.',
          }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        ParticipantDetails: z
          .object({
            ParticipantRole: z
              .intersection(
                ParticipantRoleSchema,
                z.any().meta({ description: 'The role of the participant being added.' }),
              )
              .exactOptional(),
            DisplayName: z
              .intersection(
                DisplayNameSchema,
                z.any().meta({ description: 'The display name of the participant.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The details to add for the participant.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contact/attributes/:InstanceId/:InitialContactId',
    sValidator(
      'param',
      z.object({
        InstanceId: z.string().min(1).max(100),
        InitialContactId: z.string().min(1).max(256),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contact/references/:InstanceId/:ContactId#referenceTypes',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), ContactId: z.string().min(1).max(256) }),
    ),
    sValidator(
      'query',
      z.object({
        referenceTypes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReferenceTypeSchema).max(6),
        ),
        nextToken: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/monitor',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can find the instanceId in the ARN of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
        UserId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the user account.' }),
        AllowedMonitorCapabilities: z
          .array(MonitorCapabilitySchema)
          .max(2)
          .meta({
            description:
              'Specify which monitoring actions the user is allowed to take. For example, whether the user is allowed to escalate from silent monitoring to barge.',
          })
          .exactOptional(),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/resume-recording',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
        InitialContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contact/chat',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactFlowId: z
          .string()
          .max(500)
          .meta({
            description:
              '<p>The identifier of the flow for initiating the chat. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
          }),
        Attributes: z
          .record(z.string(), AttributeValueSchema)
          .meta({
            description:
              '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes. They can be accessed in flows just like any other contact attributes. </p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          })
          .exactOptional(),
        ParticipantDetails: z
          .object({
            DisplayName: z
              .intersection(
                DisplayNameSchema,
                z.any().meta({ description: 'Display name of the participant.' }),
              )
              .exactOptional(),
          })
          .meta({ description: "The customer's details." }),
        InitialMessage: z
          .object({
            ContentType: z
              .intersection(
                ChatContentTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
                  }),
              )
              .exactOptional(),
            Content: z
              .intersection(
                ChatContentSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The content of the chat message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A chat message.' })
          .exactOptional(),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        ChatDurationInMinutes: z
          .int()
          .min(60)
          .max(10080)
          .meta({
            description:
              'The total duration of the newly started chat session. If not specified, the chat session duration defaults to 25 hour. The minimum configurable time is 60 minutes. The maximum configurable time is 10,080 minutes (7 days).',
          })
          .exactOptional(),
        SupportedMessagingContentTypes: z
          .array(SupportedMessagingContentTypeSchema)
          .meta({
            description:
              '<p>The supported chat message content types. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, <code>application/vnd.amazonaws.connect.message.interactive</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>. </p> <p>Content types must always contain <code>text/plain</code>. You can then put any other supported type in the list. For example, all the following lists are valid because they contain <code>text/plain</code>: <code>[text/plain, text/markdown, application/json]</code>, <code>[text/markdown, text/plain]</code>, <code>[text/plain, application/json, application/vnd.amazonaws.connect.message.interactive.response]</code>. </p> <note> <p>The type <code>application/vnd.amazonaws.connect.message.interactive</code> is required to use the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/show-view-block.html">Show view</a> flow block.</p> </note>',
          })
          .exactOptional(),
        PersistentChat: z
          .object({
            RehydrationType: z
              .intersection(
                RehydrationTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The contactId that is used for rehydration depends on the rehydration type. RehydrationType is required for persistent chat. </p> <ul> <li> <p> <code>ENTIRE_PAST_SESSION</code>: Rehydrates a chat from the most recently terminated past chat contact of the specified past ended chat session. To use this type, provide the <code>initialContactId</code> of the past ended chat session in the <code>sourceContactId</code> field. In this type, Amazon Connect determines the most recent chat contact on the specified chat session that has ended, and uses it to start a persistent chat. </p> </li> <li> <p> <code>FROM_SEGMENT</code>: Rehydrates a chat from the past chat contact that is specified in the <code>sourceContactId</code> field. </p> </li> </ul> <p>The actual contactId used for rehydration is provided in the response of this API. </p>',
                  }),
              )
              .exactOptional(),
            SourceContactId: z
              .intersection(
                ContactIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The contactId from which a persistent chat session must be started.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
          })
          .exactOptional(),
        RelatedContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              '<p>The unique identifier for an Amazon Connect contact. This identifier is related to the chat starting.</p> <note> <p>You cannot provide data for both RelatedContactId and PersistentChat. </p> </note>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/start-recording',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
        InitialContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
          }),
        VoiceRecordingConfiguration: z
          .object({
            VoiceRecordingTrack: z
              .intersection(
                VoiceRecordingTrackSchema,
                z.any().meta({ description: 'Identifies which track is being recorded.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the recording configuration settings.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/start-streaming',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
          }),
        ChatStreamingConfiguration: z
          .object({
            StreamingEndpointArn: z
              .intersection(
                ChatStreamingEndpointARNSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the standard Amazon SNS topic. The Amazon Resource Name (ARN) of the streaming endpoint that is used to publish real-time message streaming for chat conversations.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The streaming configuration, such as the Amazon SNS streaming endpoint.',
          }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contact/outbound-voice',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DestinationPhoneNumber: z
          .string()
          .regex(/\\+[1-9]\\d{1,14}$/)
          .meta({ description: 'The phone number of the customer, in E.164 format.' }),
        ContactFlowId: z
          .string()
          .max(500)
          .meta({
            description:
              '<p>The identifier of the flow for the outbound call. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
          }),
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. The token is valid for 7 days after creation. If a contact is already started, the contact ID is returned. ',
          })
          .exactOptional(),
        SourcePhoneNumber: z
          .string()
          .regex(/\\+[1-9]\\d{1,14}$/)
          .meta({
            description:
              'The phone number associated with the Amazon Connect instance, in E.164 format. If you do not specify a source phone number, you must specify a queue.',
          })
          .exactOptional(),
        QueueId: z
          .string()
          .meta({
            description:
              'The queue for the call. If you specify a queue, the phone displayed for caller ID is the phone number specified in the queue. If you do not specify a queue, the queue defined in the flow is used. If you do not specify a queue, you must specify a source phone number.',
          })
          .exactOptional(),
        Attributes: z
          .record(z.string(), AttributeValueSchema)
          .meta({
            description:
              '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          })
          .exactOptional(),
        AnswerMachineDetectionConfig: z
          .object({
            EnableAnswerMachineDetection: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The flag to indicate if answer machine detection analysis needs to be performed for a voice call. If set to <code>true</code>, <code>TrafficType</code> must be set as <code>CAMPAIGN</code>. ',
                  }),
              )
              .exactOptional(),
            AwaitAnswerMachinePrompt: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Wait for the answering machine prompt.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration of the answering machine detection.' })
          .exactOptional(),
        CampaignId: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'The campaign identifier of the outbound communication.' })
          .exactOptional(),
        TrafficType: z
          .enum(['GENERAL', 'CAMPAIGN'])
          .meta({
            description:
              'Denotes the class of traffic. Calls with different traffic types are handled differently by Amazon Connect. The default value is <code>GENERAL</code>. Use <code>CAMPAIGN</code> if <code>EnableAnswerMachineDetection</code> is set to <code>true</code>. For all other cases, use <code>GENERAL</code>. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contact/task',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        PreviousContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the previous chat, voice, or task contact. ' })
          .exactOptional(),
        ContactFlowId: z
          .string()
          .max(500)
          .meta({
            description:
              '<p>The identifier of the flow for initiating the tasks. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
          })
          .exactOptional(),
        Attributes: z
          .record(z.string(), AttributeValueSchema)
          .meta({
            description:
              '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          })
          .exactOptional(),
        Name: z
          .string()
          .min(0)
          .max(512)
          .meta({
            description:
              'The name of a task that is shown to an agent in the Contact Control Panel (CCP).',
          }),
        References: z
          .record(z.string(), ReferenceSchema)
          .meta({
            description:
              'A formatted URL that is shown to an agent in the Contact Control Panel (CCP).',
          })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(4096)
          .meta({
            description:
              'A description of the task that is shown to an agent in the Contact Control Panel (CCP).',
          })
          .exactOptional(),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        ScheduledTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
          })
          .exactOptional(),
        TaskTemplateId: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: 'A unique identifier for the task template.' })
          .exactOptional(),
        QuickConnectId: z
          .string()
          .meta({ description: 'The identifier for the quick connect.' })
          .exactOptional(),
        RelatedContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The contactId that is <a href="https://docs.aws.amazon.com/connect/latest/adminguide/tasks.html#linked-tasks">related</a> to this contact.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/stop',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ContactId: z.string().min(1).max(256).meta({ description: 'The ID of the contact.' }),
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/stop-recording',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
        InitialContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/stop-streaming',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact that is associated with the first interaction with the contact center.',
          }),
        StreamingId: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'The identifier of the streaming configuration enabled. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/suspend-recording',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
        InitialContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/transfer',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description: 'The identifier of the contact in this instance of Amazon Connect. ',
          }),
        QueueId: z.string().meta({ description: 'The identifier for the queue.' }).exactOptional(),
        UserId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier for the user.' })
          .exactOptional(),
        ContactFlowId: z.string().max(500).meta({ description: 'The identifier of the flow.' }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/attributes',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InitialContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
          }),
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        Attributes: z
          .record(z.string(), AttributeValueSchema)
          .meta({
            description:
              '<p>The Amazon Connect attributes. These attributes can be accessed in flows just like any other contact attributes.</p> <p>You can have up to 32,768 UTF-8 bytes across all attributes for a contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact/schedule',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
        ScheduledTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contact/participant-role-config/:InstanceId/:ContactId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), ContactId: z.string().min(1).max(256) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ChannelConfiguration: z
          .object({
            Chat: z
              .intersection(
                ChatParticipantRoleConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'Configuration information for the chat participant role.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information for the chat participant role.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
