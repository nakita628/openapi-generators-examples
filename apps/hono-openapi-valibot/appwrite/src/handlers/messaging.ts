import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LogListSchema,
  ProviderListSchema,
  MessageListSchema,
  TopicListSchema,
  SubscriberListSchema,
  TargetListSchema,
  ProviderSchema,
  MessageSchema,
  TopicSchema,
  SubscriberSchema,
} from '../components'

export const messagingHandler = new Hono()
  .get(
    '/messaging/messages',
    describeRoute({
      summary: 'List messages',
      operationId: 'messagingListMessages',
      tags: ['messaging'],
      description: 'Get a list of all messages from the current Appwrite project.',
      responses: {
        '200': {
          description: 'Message list',
          content: { 'application/json': { schema: resolver(MessageListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/messages/email',
    describeRoute({
      summary: 'Create email',
      operationId: 'messagingCreateEmail',
      tags: ['messaging'],
      description: 'Create a new email message.',
      responses: {
        '201': {
          description: 'Message',
          content: { 'application/json': { schema: resolver(MessageSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        messageId: v.pipe(
          v.string(),
          v.description(
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        subject: v.pipe(v.string(), v.description('Email Subject.')),
        content: v.pipe(v.string(), v.description('Email Content.')),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
        users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
        targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
        cc: v.optional(
          v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as CC.')),
        ),
        bcc: v.optional(
          v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as BCC.')),
        ),
        attachments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
            ),
          ),
        ),
        draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
        html: v.optional(v.pipe(v.boolean(), v.description('Is content of type HTML'))),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/messages/email/:messageId',
    describeRoute({
      summary: 'Update email',
      operationId: 'messagingUpdateEmail',
      tags: ['messaging'],
      description:
        'Update an email message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.\n',
      responses: {
        '200': {
          description: 'Message',
          content: { 'application/json': { schema: resolver(MessageSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ messageId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          topics: v.pipe(v.array(v.string()), v.description('List of Topic IDs.')),
          users: v.pipe(v.array(v.string()), v.description('List of User IDs.')),
          targets: v.pipe(v.array(v.string()), v.description('List of Targets IDs.')),
          subject: v.pipe(v.string(), v.description('Email Subject.')),
          content: v.pipe(v.string(), v.description('Email Content.')),
          draft: v.pipe(v.boolean(), v.description('Is message a draft')),
          html: v.pipe(v.boolean(), v.description('Is content of type HTML')),
          cc: v.pipe(v.array(v.string()), v.description('Array of target IDs to be added as CC.')),
          bcc: v.pipe(
            v.array(v.string()),
            v.description('Array of target IDs to be added as BCC.'),
          ),
          scheduledAt: v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
          attachments: v.pipe(
            v.array(v.string()),
            v.description(
              'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/messages/push',
    describeRoute({
      summary: 'Create push notification',
      operationId: 'messagingCreatePush',
      tags: ['messaging'],
      description: 'Create a new push notification.',
      responses: {
        '201': {
          description: 'Message',
          content: { 'application/json': { schema: resolver(MessageSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        messageId: v.pipe(
          v.string(),
          v.description(
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title for push notification.'))),
        body: v.optional(v.pipe(v.string(), v.description('Body for push notification.'))),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
        users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
        targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description('Additional key-value pair data for push notification.'),
          ),
        ),
        action: v.optional(v.pipe(v.string(), v.description('Action for push notification.'))),
        image: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
            ),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Icon for push notification. Available only for Android and Web Platform.',
            ),
          ),
        ),
        sound: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sound for push notification. Available only for Android and iOS Platform.',
            ),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('Color for push notification. Available only for Android Platform.'),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.string(),
            v.description('Tag for push notification. Available only for Android Platform.'),
          ),
        ),
        badge: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Badge for push notification. Available only for iOS Platform.'),
          ),
        ),
        draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        ),
        contentAvailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
            ),
          ),
        ),
        critical: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
            ),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.picklist(['normal', 'high']),
            v.description(
              'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/messages/push/:messageId',
    describeRoute({
      summary: 'Update push notification',
      operationId: 'messagingUpdatePush',
      tags: ['messaging'],
      description:
        'Update a push notification by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.\n',
      responses: {
        '200': {
          description: 'Message',
          content: { 'application/json': { schema: resolver(MessageSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ messageId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          topics: v.pipe(v.array(v.string()), v.description('List of Topic IDs.')),
          users: v.pipe(v.array(v.string()), v.description('List of User IDs.')),
          targets: v.pipe(v.array(v.string()), v.description('List of Targets IDs.')),
          title: v.pipe(v.string(), v.description('Title for push notification.')),
          body: v.pipe(v.string(), v.description('Body for push notification.')),
          data: v.pipe(v.object({}), v.description('Additional Data for push notification.')),
          action: v.pipe(v.string(), v.description('Action for push notification.')),
          image: v.pipe(
            v.string(),
            v.description(
              'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
            ),
          ),
          icon: v.pipe(
            v.string(),
            v.description(
              'Icon for push notification. Available only for Android and Web platforms.',
            ),
          ),
          sound: v.pipe(
            v.string(),
            v.description(
              'Sound for push notification. Available only for Android and iOS platforms.',
            ),
          ),
          color: v.pipe(
            v.string(),
            v.description('Color for push notification. Available only for Android platforms.'),
          ),
          tag: v.pipe(
            v.string(),
            v.description('Tag for push notification. Available only for Android platforms.'),
          ),
          badge: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Badge for push notification. Available only for iOS platforms.'),
          ),
          draft: v.pipe(v.boolean(), v.description('Is message a draft')),
          scheduledAt: v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
          contentAvailable: v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
            ),
          ),
          critical: v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
            ),
          ),
          priority: v.pipe(
            v.picklist(['normal', 'high']),
            v.description(
              'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/messages/sms',
    describeRoute({
      summary: 'Create SMS',
      operationId: 'messagingCreateSms',
      tags: ['messaging'],
      description: 'Create a new SMS message.',
      responses: {
        '201': {
          description: 'Message',
          content: { 'application/json': { schema: resolver(MessageSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        messageId: v.pipe(
          v.string(),
          v.description(
            "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        content: v.pipe(v.string(), v.description('SMS Content.')),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('List of Topic IDs.'))),
        users: v.optional(v.pipe(v.array(v.string()), v.description('List of User IDs.'))),
        targets: v.optional(v.pipe(v.array(v.string()), v.description('List of Targets IDs.'))),
        draft: v.optional(v.pipe(v.boolean(), v.description('Is message a draft'))),
        scheduledAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/messages/sms/:messageId',
    describeRoute({
      summary: 'Update SMS',
      operationId: 'messagingUpdateSms',
      tags: ['messaging'],
      description:
        'Update an SMS message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.\n',
      responses: {
        '200': {
          description: 'Message',
          content: { 'application/json': { schema: resolver(MessageSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ messageId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          topics: v.pipe(v.array(v.string()), v.description('List of Topic IDs.')),
          users: v.pipe(v.array(v.string()), v.description('List of User IDs.')),
          targets: v.pipe(v.array(v.string()), v.description('List of Targets IDs.')),
          content: v.pipe(v.string(), v.description('Email Content.')),
          draft: v.pipe(v.boolean(), v.description('Is message a draft')),
          scheduledAt: v.pipe(
            v.string(),
            v.description(
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/messages/:messageId',
    describeRoute({
      summary: 'Get message',
      operationId: 'messagingGetMessage',
      tags: ['messaging'],
      description: 'Get a message by its unique ID.\n',
      responses: {
        '200': {
          description: 'Message',
          content: { 'application/json': { schema: resolver(MessageSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/messages/:messageId',
    describeRoute({
      summary: 'Delete message',
      operationId: 'messagingDelete',
      tags: ['messaging'],
      description:
        'Delete a message. If the message is not a draft or scheduled, but has been sent, this will not recall the message.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/messages/:messageId/logs',
    describeRoute({
      summary: 'List message logs',
      operationId: 'messagingListMessageLogs',
      tags: ['messaging'],
      description: 'Get the message activity logs listed by its unique ID.',
      responses: {
        '200': {
          description: 'Logs List',
          content: { 'application/json': { schema: resolver(LogListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ messageId: v.string() })),
    validator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/messages/:messageId/targets',
    describeRoute({
      summary: 'List message targets',
      operationId: 'messagingListTargets',
      tags: ['messaging'],
      description: 'Get a list of the targets associated with a message.',
      responses: {
        '200': {
          description: 'Target list',
          content: { 'application/json': { schema: resolver(TargetListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ messageId: v.string() })),
    validator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/providers',
    describeRoute({
      summary: 'List providers',
      operationId: 'messagingListProviders',
      tags: ['messaging'],
      description: 'Get a list of all providers from the current Appwrite project.',
      responses: {
        '200': {
          description: 'Provider list',
          content: { 'application/json': { schema: resolver(ProviderListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/apns',
    describeRoute({
      summary: 'Create APNS provider',
      operationId: 'messagingCreateApnsProvider',
      tags: ['messaging'],
      description: 'Create a new Apple Push Notification service provider.',
      responses: {
        '201': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        authKey: v.optional(v.pipe(v.string(), v.description('APNS authentication key.'))),
        authKeyId: v.optional(v.pipe(v.string(), v.description('APNS authentication key ID.'))),
        teamId: v.optional(v.pipe(v.string(), v.description('APNS team ID.'))),
        bundleId: v.optional(v.pipe(v.string(), v.description('APNS bundle ID.'))),
        sandbox: v.optional(v.pipe(v.boolean(), v.description('Use APNS sandbox environment.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/apns/:providerId',
    describeRoute({
      summary: 'Update APNS provider',
      operationId: 'messagingUpdateApnsProvider',
      tags: ['messaging'],
      description: 'Update a Apple Push Notification service provider by its unique ID.',
      responses: {
        '200': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          authKey: v.pipe(v.string(), v.description('APNS authentication key.')),
          authKeyId: v.pipe(v.string(), v.description('APNS authentication key ID.')),
          teamId: v.pipe(v.string(), v.description('APNS team ID.')),
          bundleId: v.pipe(v.string(), v.description('APNS bundle ID.')),
          sandbox: v.pipe(v.boolean(), v.description('Use APNS sandbox environment.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/fcm',
    describeRoute({
      summary: 'Create FCM provider',
      operationId: 'messagingCreateFcmProvider',
      tags: ['messaging'],
      description: 'Create a new Firebase Cloud Messaging provider.',
      responses: {
        '201': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        serviceAccountJSON: v.optional(
          v.pipe(v.object({}), v.description('FCM service account JSON.')),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/fcm/:providerId',
    describeRoute({
      summary: 'Update FCM provider',
      operationId: 'messagingUpdateFcmProvider',
      tags: ['messaging'],
      description: 'Update a Firebase Cloud Messaging provider by its unique ID.',
      responses: {
        '200': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          serviceAccountJSON: v.pipe(v.object({}), v.description('FCM service account JSON.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/mailgun',
    describeRoute({
      summary: 'Create Mailgun provider',
      operationId: 'messagingCreateMailgunProvider',
      tags: ['messaging'],
      description: 'Create a new Mailgun provider.',
      responses: {
        '201': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        apiKey: v.optional(v.pipe(v.string(), v.description('Mailgun API Key.'))),
        domain: v.optional(v.pipe(v.string(), v.description('Mailgun Domain.'))),
        isEuRegion: v.optional(v.pipe(v.boolean(), v.description('Set as EU region.'))),
        fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
        fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
        replyToName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
            ),
          ),
        ),
        replyToEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
            ),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/mailgun/:providerId',
    describeRoute({
      summary: 'Update Mailgun provider',
      operationId: 'messagingUpdateMailgunProvider',
      tags: ['messaging'],
      description: 'Update a Mailgun provider by its unique ID.',
      responses: {
        '200': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          apiKey: v.pipe(v.string(), v.description('Mailgun API Key.')),
          domain: v.pipe(v.string(), v.description('Mailgun Domain.')),
          isEuRegion: v.pipe(v.boolean(), v.description('Set as EU region.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          fromName: v.pipe(v.string(), v.description('Sender Name.')),
          fromEmail: v.pipe(v.string(), v.description('Sender email address.')),
          replyToName: v.pipe(
            v.string(),
            v.description(
              'Name set in the reply to field for the mail. Default value is sender name.',
            ),
          ),
          replyToEmail: v.pipe(
            v.string(),
            v.description(
              'Email set in the reply to field for the mail. Default value is sender email.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/msg91',
    describeRoute({
      summary: 'Create Msg91 provider',
      operationId: 'messagingCreateMsg91Provider',
      tags: ['messaging'],
      description: 'Create a new MSG91 provider.',
      responses: {
        '201': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        templateId: v.optional(v.pipe(v.string(), v.description('Msg91 template ID'))),
        senderId: v.optional(v.pipe(v.string(), v.description('Msg91 sender ID.'))),
        authKey: v.optional(v.pipe(v.string(), v.description('Msg91 auth key.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/msg91/:providerId',
    describeRoute({
      summary: 'Update Msg91 provider',
      operationId: 'messagingUpdateMsg91Provider',
      tags: ['messaging'],
      description: 'Update a MSG91 provider by its unique ID.',
      responses: {
        '200': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          templateId: v.pipe(v.string(), v.description('Msg91 template ID.')),
          senderId: v.pipe(v.string(), v.description('Msg91 sender ID.')),
          authKey: v.pipe(v.string(), v.description('Msg91 auth key.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/sendgrid',
    describeRoute({
      summary: 'Create Sendgrid provider',
      operationId: 'messagingCreateSendgridProvider',
      tags: ['messaging'],
      description: 'Create a new Sendgrid provider.',
      responses: {
        '201': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        apiKey: v.optional(v.pipe(v.string(), v.description('Sendgrid API key.'))),
        fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
        fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
        replyToName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name set in the reply to field for the mail. Default value is sender name.',
            ),
          ),
        ),
        replyToEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email set in the reply to field for the mail. Default value is sender email.',
            ),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/sendgrid/:providerId',
    describeRoute({
      summary: 'Update Sendgrid provider',
      operationId: 'messagingUpdateSendgridProvider',
      tags: ['messaging'],
      description: 'Update a Sendgrid provider by its unique ID.',
      responses: {
        '200': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          apiKey: v.pipe(v.string(), v.description('Sendgrid API key.')),
          fromName: v.pipe(v.string(), v.description('Sender Name.')),
          fromEmail: v.pipe(v.string(), v.description('Sender email address.')),
          replyToName: v.pipe(
            v.string(),
            v.description(
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
            ),
          ),
          replyToEmail: v.pipe(
            v.string(),
            v.description(
              'Email set in the Reply To field for the mail. Default value is Sender Email.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/smtp',
    describeRoute({
      summary: 'Create SMTP provider',
      operationId: 'messagingCreateSmtpProvider',
      tags: ['messaging'],
      description: 'Create a new SMTP provider.',
      responses: {
        '201': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        host: v.pipe(
          v.string(),
          v.description(
            'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
          ),
        ),
        port: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('The default SMTP server port.')),
        ),
        username: v.optional(v.pipe(v.string(), v.description('Authentication username.'))),
        password: v.optional(v.pipe(v.string(), v.description('Authentication password.'))),
        encryption: v.optional(
          v.pipe(
            v.picklist(['none', 'ssl', 'tls']),
            v.description("Encryption type. Can be omitted, 'ssl', or 'tls'"),
          ),
        ),
        autoTLS: v.optional(v.pipe(v.boolean(), v.description('Enable SMTP AutoTLS feature.'))),
        mailer: v.optional(
          v.pipe(v.string(), v.description('The value to use for the X-Mailer header.')),
        ),
        fromName: v.optional(v.pipe(v.string(), v.description('Sender Name.'))),
        fromEmail: v.optional(v.pipe(v.string(), v.description('Sender email address.'))),
        replyToName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name set in the reply to field for the mail. Default value is sender name.',
            ),
          ),
        ),
        replyToEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email set in the reply to field for the mail. Default value is sender email.',
            ),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/smtp/:providerId',
    describeRoute({
      summary: 'Update SMTP provider',
      operationId: 'messagingUpdateSmtpProvider',
      tags: ['messaging'],
      description: 'Update a SMTP provider by its unique ID.',
      responses: {
        '200': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          host: v.pipe(
            v.string(),
            v.description(
              'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
            ),
          ),
          port: v.pipe(v.pipe(v.number(), v.integer()), v.description('SMTP port.')),
          username: v.pipe(v.string(), v.description('Authentication username.')),
          password: v.pipe(v.string(), v.description('Authentication password.')),
          encryption: v.pipe(
            v.picklist(['none', 'ssl', 'tls']),
            v.description("Encryption type. Can be 'ssl' or 'tls'"),
          ),
          autoTLS: v.pipe(v.boolean(), v.description('Enable SMTP AutoTLS feature.')),
          mailer: v.pipe(v.string(), v.description('The value to use for the X-Mailer header.')),
          fromName: v.pipe(v.string(), v.description('Sender Name.')),
          fromEmail: v.pipe(v.string(), v.description('Sender email address.')),
          replyToName: v.pipe(
            v.string(),
            v.description(
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
            ),
          ),
          replyToEmail: v.pipe(
            v.string(),
            v.description(
              'Email set in the Reply To field for the mail. Default value is Sender Email.',
            ),
          ),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/telesign',
    describeRoute({
      summary: 'Create Telesign provider',
      operationId: 'messagingCreateTelesignProvider',
      tags: ['messaging'],
      description: 'Create a new Telesign provider.',
      responses: {
        '201': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        customerId: v.optional(v.pipe(v.string(), v.description('Telesign customer ID.'))),
        apiKey: v.optional(v.pipe(v.string(), v.description('Telesign API key.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/telesign/:providerId',
    describeRoute({
      summary: 'Update Telesign provider',
      operationId: 'messagingUpdateTelesignProvider',
      tags: ['messaging'],
      description: 'Update a Telesign provider by its unique ID.',
      responses: {
        '200': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          customerId: v.pipe(v.string(), v.description('Telesign customer ID.')),
          apiKey: v.pipe(v.string(), v.description('Telesign API key.')),
          from: v.pipe(v.string(), v.description('Sender number.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/textmagic',
    describeRoute({
      summary: 'Create Textmagic provider',
      operationId: 'messagingCreateTextmagicProvider',
      tags: ['messaging'],
      description: 'Create a new Textmagic provider.',
      responses: {
        '201': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        username: v.optional(v.pipe(v.string(), v.description('Textmagic username.'))),
        apiKey: v.optional(v.pipe(v.string(), v.description('Textmagic apiKey.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/textmagic/:providerId',
    describeRoute({
      summary: 'Update Textmagic provider',
      operationId: 'messagingUpdateTextmagicProvider',
      tags: ['messaging'],
      description: 'Update a Textmagic provider by its unique ID.',
      responses: {
        '200': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          username: v.pipe(v.string(), v.description('Textmagic username.')),
          apiKey: v.pipe(v.string(), v.description('Textmagic apiKey.')),
          from: v.pipe(v.string(), v.description('Sender number.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/twilio',
    describeRoute({
      summary: 'Create Twilio provider',
      operationId: 'messagingCreateTwilioProvider',
      tags: ['messaging'],
      description: 'Create a new Twilio provider.',
      responses: {
        '201': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        accountSid: v.optional(v.pipe(v.string(), v.description('Twilio account secret ID.'))),
        authToken: v.optional(v.pipe(v.string(), v.description('Twilio authentication token.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/twilio/:providerId',
    describeRoute({
      summary: 'Update Twilio provider',
      operationId: 'messagingUpdateTwilioProvider',
      tags: ['messaging'],
      description: 'Update a Twilio provider by its unique ID.',
      responses: {
        '200': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          accountSid: v.pipe(v.string(), v.description('Twilio account secret ID.')),
          authToken: v.pipe(v.string(), v.description('Twilio authentication token.')),
          from: v.pipe(v.string(), v.description('Sender number.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/providers/vonage',
    describeRoute({
      summary: 'Create Vonage provider',
      operationId: 'messagingCreateVonageProvider',
      tags: ['messaging'],
      description: 'Create a new Vonage provider.',
      responses: {
        '201': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        providerId: v.pipe(
          v.string(),
          v.description(
            "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Provider name.')),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            ),
          ),
        ),
        apiKey: v.optional(v.pipe(v.string(), v.description('Vonage API key.'))),
        apiSecret: v.optional(v.pipe(v.string(), v.description('Vonage API secret.'))),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Set as enabled.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/providers/vonage/:providerId',
    describeRoute({
      summary: 'Update Vonage provider',
      operationId: 'messagingUpdateVonageProvider',
      tags: ['messaging'],
      description: 'Update a Vonage provider by its unique ID.',
      responses: {
        '200': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Provider name.')),
          enabled: v.pipe(v.boolean(), v.description('Set as enabled.')),
          apiKey: v.pipe(v.string(), v.description('Vonage API key.')),
          apiSecret: v.pipe(v.string(), v.description('Vonage API secret.')),
          from: v.pipe(v.string(), v.description('Sender number.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/providers/:providerId',
    describeRoute({
      summary: 'Get provider',
      operationId: 'messagingGetProvider',
      tags: ['messaging'],
      description: 'Get a provider by its unique ID.\n',
      responses: {
        '200': {
          description: 'Provider',
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/providers/:providerId',
    describeRoute({
      summary: 'Delete provider',
      operationId: 'messagingDeleteProvider',
      tags: ['messaging'],
      description: 'Delete a provider by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/providers/:providerId/logs',
    describeRoute({
      summary: 'List provider logs',
      operationId: 'messagingListProviderLogs',
      tags: ['messaging'],
      description: 'Get the provider activity logs listed by its unique ID.',
      responses: {
        '200': {
          description: 'Logs List',
          content: { 'application/json': { schema: resolver(LogListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ providerId: v.string() })),
    validator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/subscribers/:subscriberId/logs',
    describeRoute({
      summary: 'List subscriber logs',
      operationId: 'messagingListSubscriberLogs',
      tags: ['messaging'],
      description: 'Get the subscriber activity logs listed by its unique ID.',
      responses: {
        '200': {
          description: 'Logs List',
          content: { 'application/json': { schema: resolver(LogListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ subscriberId: v.string() })),
    validator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics',
    describeRoute({
      summary: 'List topics',
      operationId: 'messagingListTopics',
      tags: ['messaging'],
      description: 'Get a list of all topics from the current Appwrite project.',
      responses: {
        '200': {
          description: 'Topic list',
          content: { 'application/json': { schema: resolver(TopicListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/topics',
    describeRoute({
      summary: 'Create topic',
      operationId: 'messagingCreateTopic',
      tags: ['messaging'],
      description: 'Create a new topic.',
      responses: {
        '201': {
          description: 'Topic',
          content: { 'application/json': { schema: resolver(TopicSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      v.object({
        topicId: v.pipe(
          v.string(),
          v.description('Topic ID. Choose a custom Topic ID or a new Topic ID.'),
        ),
        name: v.pipe(v.string(), v.description('Topic Name.')),
        subscribe: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId',
    describeRoute({
      summary: 'Get topic',
      operationId: 'messagingGetTopic',
      tags: ['messaging'],
      description: 'Get a topic by its unique ID.\n',
      responses: {
        '200': {
          description: 'Topic',
          content: { 'application/json': { schema: resolver(TopicSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ topicId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/topics/:topicId',
    describeRoute({
      summary: 'Delete topic',
      operationId: 'messagingDeleteTopic',
      tags: ['messaging'],
      description: 'Delete a topic by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ topicId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging/topics/:topicId',
    describeRoute({
      summary: 'Update topic',
      operationId: 'messagingUpdateTopic',
      tags: ['messaging'],
      description: 'Update a topic by its unique ID.\n',
      responses: {
        '200': {
          description: 'Topic',
          content: { 'application/json': { schema: resolver(TopicSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ topicId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Topic Name.')),
          subscribe: v.pipe(
            v.array(v.string()),
            v.description(
              'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId/logs',
    describeRoute({
      summary: 'List topic logs',
      operationId: 'messagingListTopicLogs',
      tags: ['messaging'],
      description: 'Get the topic activity logs listed by its unique ID.',
      responses: {
        '200': {
          description: 'Logs List',
          content: { 'application/json': { schema: resolver(LogListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ topicId: v.string() })),
    validator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId/subscribers',
    describeRoute({
      summary: 'List subscribers',
      operationId: 'messagingListSubscribers',
      tags: ['messaging'],
      description: 'Get a list of all subscribers from the current Appwrite project.',
      responses: {
        '200': {
          description: 'Subscriber list',
          content: { 'application/json': { schema: resolver(SubscriberListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ topicId: v.string() })),
    validator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging/topics/:topicId/subscribers',
    describeRoute({
      summary: 'Create subscriber',
      operationId: 'messagingCreateSubscriber',
      tags: ['messaging'],
      description: 'Create a new subscriber.',
      responses: {
        '201': {
          description: 'Subscriber',
          content: { 'application/json': { schema: resolver(SubscriberSchema) } },
        },
      },
      security: [{ Project: [], JWT: [], Session: [], Key: [] }],
    }),
    validator('param', v.object({ topicId: v.string() })),
    validator(
      'json',
      v.object({
        subscriberId: v.pipe(
          v.string(),
          v.description('Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.'),
        ),
        targetId: v.pipe(
          v.string(),
          v.description('Target ID. The target ID to link to the specified Topic ID.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging/topics/:topicId/subscribers/:subscriberId',
    describeRoute({
      summary: 'Get subscriber',
      operationId: 'messagingGetSubscriber',
      tags: ['messaging'],
      description: 'Get a subscriber by its unique ID.\n',
      responses: {
        '200': {
          description: 'Subscriber',
          content: { 'application/json': { schema: resolver(SubscriberSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', v.object({ topicId: v.string(), subscriberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging/topics/:topicId/subscribers/:subscriberId',
    describeRoute({
      summary: 'Delete subscriber',
      operationId: 'messagingDeleteSubscriber',
      tags: ['messaging'],
      description: 'Delete a subscriber by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], JWT: [], Session: [], Key: [] }],
    }),
    validator('param', v.object({ topicId: v.string(), subscriberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
