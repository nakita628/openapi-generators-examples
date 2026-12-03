import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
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
      type({
        messageId: type('string').describe(
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        subject: type('string').describe('Email Subject.'),
        content: type('string').describe('Email Content.'),
        'topics?': type('string[]').describe('List of Topic IDs.'),
        'users?': type('string[]').describe('List of User IDs.'),
        'targets?': type('string[]').describe('List of Targets IDs.'),
        'cc?': type('string[]').describe('Array of target IDs to be added as CC.'),
        'bcc?': type('string[]').describe('Array of target IDs to be added as BCC.'),
        'attachments?': type('string[]').describe(
          'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
        ),
        'draft?': type('boolean').describe('Is message a draft'),
        'html?': type('boolean').describe('Is content of type HTML'),
        'scheduledAt?': type('string').describe(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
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
    validator('param', type({ messageId: 'string' })),
    validator(
      'json',
      type({
        'topics?': type('string[]').describe('List of Topic IDs.'),
        'users?': type('string[]').describe('List of User IDs.'),
        'targets?': type('string[]').describe('List of Targets IDs.'),
        'subject?': type('string').describe('Email Subject.'),
        'content?': type('string').describe('Email Content.'),
        'draft?': type('boolean').describe('Is message a draft'),
        'html?': type('boolean').describe('Is content of type HTML'),
        'cc?': type('string[]').describe('Array of target IDs to be added as CC.'),
        'bcc?': type('string[]').describe('Array of target IDs to be added as BCC.'),
        'scheduledAt?': type('string').describe(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
        'attachments?': type('string[]').describe(
          'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
        ),
      }),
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
      type({
        messageId: type('string').describe(
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        'title?': type('string').describe('Title for push notification.'),
        'body?': type('string').describe('Body for push notification.'),
        'topics?': type('string[]').describe('List of Topic IDs.'),
        'users?': type('string[]').describe('List of User IDs.'),
        'targets?': type('string[]').describe('List of Targets IDs.'),
        'data?': type({}).describe('Additional key-value pair data for push notification.'),
        'action?': type('string').describe('Action for push notification.'),
        'image?': type('string').describe(
          'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
        ),
        'icon?': type('string').describe(
          'Icon for push notification. Available only for Android and Web Platform.',
        ),
        'sound?': type('string').describe(
          'Sound for push notification. Available only for Android and iOS Platform.',
        ),
        'color?': type('string').describe(
          'Color for push notification. Available only for Android Platform.',
        ),
        'tag?': type('string').describe(
          'Tag for push notification. Available only for Android Platform.',
        ),
        'badge?': type('number.integer').describe(
          'Badge for push notification. Available only for iOS Platform.',
        ),
        'draft?': type('boolean').describe('Is message a draft'),
        'scheduledAt?': type('string').describe(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
        'contentAvailable?': type('boolean').describe(
          'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
        ),
        'critical?': type('boolean').describe(
          'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
        ),
        'priority?': type("'normal' | 'high'").describe(
          'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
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
    validator('param', type({ messageId: 'string' })),
    validator(
      'json',
      type({
        'topics?': type('string[]').describe('List of Topic IDs.'),
        'users?': type('string[]').describe('List of User IDs.'),
        'targets?': type('string[]').describe('List of Targets IDs.'),
        'title?': type('string').describe('Title for push notification.'),
        'body?': type('string').describe('Body for push notification.'),
        'data?': type({}).describe('Additional Data for push notification.'),
        'action?': type('string').describe('Action for push notification.'),
        'image?': type('string').describe(
          'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
        ),
        'icon?': type('string').describe(
          'Icon for push notification. Available only for Android and Web platforms.',
        ),
        'sound?': type('string').describe(
          'Sound for push notification. Available only for Android and iOS platforms.',
        ),
        'color?': type('string').describe(
          'Color for push notification. Available only for Android platforms.',
        ),
        'tag?': type('string').describe(
          'Tag for push notification. Available only for Android platforms.',
        ),
        'badge?': type('number.integer').describe(
          'Badge for push notification. Available only for iOS platforms.',
        ),
        'draft?': type('boolean').describe('Is message a draft'),
        'scheduledAt?': type('string').describe(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
        'contentAvailable?': type('boolean').describe(
          'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
        ),
        'critical?': type('boolean').describe(
          'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
        ),
        'priority?': type("'normal' | 'high'").describe(
          'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
        ),
      }),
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
      type({
        messageId: type('string').describe(
          "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        content: type('string').describe('SMS Content.'),
        'topics?': type('string[]').describe('List of Topic IDs.'),
        'users?': type('string[]').describe('List of User IDs.'),
        'targets?': type('string[]').describe('List of Targets IDs.'),
        'draft?': type('boolean').describe('Is message a draft'),
        'scheduledAt?': type('string').describe(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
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
    validator('param', type({ messageId: 'string' })),
    validator(
      'json',
      type({
        'topics?': type('string[]').describe('List of Topic IDs.'),
        'users?': type('string[]').describe('List of User IDs.'),
        'targets?': type('string[]').describe('List of Targets IDs.'),
        'content?': type('string').describe('Email Content.'),
        'draft?': type('boolean').describe('Is message a draft'),
        'scheduledAt?': type('string').describe(
          'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
        ),
      }),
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
    validator('param', type({ messageId: 'string' })),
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
    validator('param', type({ messageId: 'string' })),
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
    validator('param', type({ messageId: 'string' })),
    validator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ messageId: 'string' })),
    validator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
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
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'authKey?': type('string').describe('APNS authentication key.'),
        'authKeyId?': type('string').describe('APNS authentication key ID.'),
        'teamId?': type('string').describe('APNS team ID.'),
        'bundleId?': type('string').describe('APNS bundle ID.'),
        'sandbox?': type('boolean').describe('Use APNS sandbox environment.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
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
    validator('param', type({ providerId: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'authKey?': type('string').describe('APNS authentication key.'),
        'authKeyId?': type('string').describe('APNS authentication key ID.'),
        'teamId?': type('string').describe('APNS team ID.'),
        'bundleId?': type('string').describe('APNS bundle ID.'),
        'sandbox?': type('boolean').describe('Use APNS sandbox environment.'),
      }),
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
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'serviceAccountJSON?': type({}).describe('FCM service account JSON.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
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
    validator('param', type({ providerId: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'serviceAccountJSON?': type({}).describe('FCM service account JSON.'),
      }),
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
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'apiKey?': type('string').describe('Mailgun API Key.'),
        'domain?': type('string').describe('Mailgun Domain.'),
        'isEuRegion?': type('boolean').describe('Set as EU region.'),
        'fromName?': type('string').describe('Sender Name.'),
        'fromEmail?': type('string').describe('Sender email address.'),
        'replyToName?': type('string').describe(
          'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
        ),
        'replyToEmail?': type('string').describe(
          'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
        ),
        'enabled?': type('boolean').describe('Set as enabled.'),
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
    validator('param', type({ providerId: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('Provider name.'),
        'apiKey?': type('string').describe('Mailgun API Key.'),
        'domain?': type('string').describe('Mailgun Domain.'),
        'isEuRegion?': type('boolean').describe('Set as EU region.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'fromName?': type('string').describe('Sender Name.'),
        'fromEmail?': type('string').describe('Sender email address.'),
        'replyToName?': type('string').describe(
          'Name set in the reply to field for the mail. Default value is sender name.',
        ),
        'replyToEmail?': type('string').describe(
          'Email set in the reply to field for the mail. Default value is sender email.',
        ),
      }),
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
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'templateId?': type('string').describe('Msg91 template ID'),
        'senderId?': type('string').describe('Msg91 sender ID.'),
        'authKey?': type('string').describe('Msg91 auth key.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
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
    validator('param', type({ providerId: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'templateId?': type('string').describe('Msg91 template ID.'),
        'senderId?': type('string').describe('Msg91 sender ID.'),
        'authKey?': type('string').describe('Msg91 auth key.'),
      }),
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
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'apiKey?': type('string').describe('Sendgrid API key.'),
        'fromName?': type('string').describe('Sender Name.'),
        'fromEmail?': type('string').describe('Sender email address.'),
        'replyToName?': type('string').describe(
          'Name set in the reply to field for the mail. Default value is sender name.',
        ),
        'replyToEmail?': type('string').describe(
          'Email set in the reply to field for the mail. Default value is sender email.',
        ),
        'enabled?': type('boolean').describe('Set as enabled.'),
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
    validator('param', type({ providerId: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'apiKey?': type('string').describe('Sendgrid API key.'),
        'fromName?': type('string').describe('Sender Name.'),
        'fromEmail?': type('string').describe('Sender email address.'),
        'replyToName?': type('string').describe(
          'Name set in the Reply To field for the mail. Default value is Sender Name.',
        ),
        'replyToEmail?': type('string').describe(
          'Email set in the Reply To field for the mail. Default value is Sender Email.',
        ),
      }),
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
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        host: type('string').describe(
          'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
        ),
        'port?': type('number.integer').describe('The default SMTP server port.'),
        'username?': type('string').describe('Authentication username.'),
        'password?': type('string').describe('Authentication password.'),
        'encryption?': type("'none' | 'ssl' | 'tls'").describe(
          "Encryption type. Can be omitted, 'ssl', or 'tls'",
        ),
        'autoTLS?': type('boolean').describe('Enable SMTP AutoTLS feature.'),
        'mailer?': type('string').describe('The value to use for the X-Mailer header.'),
        'fromName?': type('string').describe('Sender Name.'),
        'fromEmail?': type('string').describe('Sender email address.'),
        'replyToName?': type('string').describe(
          'Name set in the reply to field for the mail. Default value is sender name.',
        ),
        'replyToEmail?': type('string').describe(
          'Email set in the reply to field for the mail. Default value is sender email.',
        ),
        'enabled?': type('boolean').describe('Set as enabled.'),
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
    validator('param', type({ providerId: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('Provider name.'),
        'host?': type('string').describe(
          'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
        ),
        'port?': type('number.integer').describe('SMTP port.'),
        'username?': type('string').describe('Authentication username.'),
        'password?': type('string').describe('Authentication password.'),
        'encryption?': type("'none' | 'ssl' | 'tls'").describe(
          "Encryption type. Can be 'ssl' or 'tls'",
        ),
        'autoTLS?': type('boolean').describe('Enable SMTP AutoTLS feature.'),
        'mailer?': type('string').describe('The value to use for the X-Mailer header.'),
        'fromName?': type('string').describe('Sender Name.'),
        'fromEmail?': type('string').describe('Sender email address.'),
        'replyToName?': type('string').describe(
          'Name set in the Reply To field for the mail. Default value is Sender Name.',
        ),
        'replyToEmail?': type('string').describe(
          'Email set in the Reply To field for the mail. Default value is Sender Email.',
        ),
        'enabled?': type('boolean').describe('Set as enabled.'),
      }),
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
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'from?': type('string').describe(
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        'customerId?': type('string').describe('Telesign customer ID.'),
        'apiKey?': type('string').describe('Telesign API key.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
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
    validator('param', type({ providerId: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'customerId?': type('string').describe('Telesign customer ID.'),
        'apiKey?': type('string').describe('Telesign API key.'),
        'from?': type('string').describe('Sender number.'),
      }),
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
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'from?': type('string').describe(
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        'username?': type('string').describe('Textmagic username.'),
        'apiKey?': type('string').describe('Textmagic apiKey.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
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
    validator('param', type({ providerId: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'username?': type('string').describe('Textmagic username.'),
        'apiKey?': type('string').describe('Textmagic apiKey.'),
        'from?': type('string').describe('Sender number.'),
      }),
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
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'from?': type('string').describe(
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        'accountSid?': type('string').describe('Twilio account secret ID.'),
        'authToken?': type('string').describe('Twilio authentication token.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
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
    validator('param', type({ providerId: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'accountSid?': type('string').describe('Twilio account secret ID.'),
        'authToken?': type('string').describe('Twilio authentication token.'),
        'from?': type('string').describe('Sender number.'),
      }),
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
      type({
        providerId: type('string').describe(
          "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Provider name.'),
        'from?': type('string').describe(
          "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        'apiKey?': type('string').describe('Vonage API key.'),
        'apiSecret?': type('string').describe('Vonage API secret.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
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
    validator('param', type({ providerId: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('Provider name.'),
        'enabled?': type('boolean').describe('Set as enabled.'),
        'apiKey?': type('string').describe('Vonage API key.'),
        'apiSecret?': type('string').describe('Vonage API secret.'),
        'from?': type('string').describe('Sender number.'),
      }),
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
    validator('param', type({ providerId: 'string' })),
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
    validator('param', type({ providerId: 'string' })),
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
    validator('param', type({ providerId: 'string' })),
    validator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ subscriberId: 'string' })),
    validator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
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
      type({
        topicId: type('string').describe('Topic ID. Choose a custom Topic ID or a new Topic ID.'),
        name: type('string').describe('Topic Name.'),
        'subscribe?': type('string[]').describe(
          'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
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
    validator('param', type({ topicId: 'string' })),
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
    validator('param', type({ topicId: 'string' })),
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
    validator('param', type({ topicId: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('Topic Name.'),
        'subscribe?': type('string[]').describe(
          'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        ),
      }),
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
    validator('param', type({ topicId: 'string' })),
    validator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ topicId: 'string' })),
    validator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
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
    validator('param', type({ topicId: 'string' })),
    validator(
      'json',
      type({
        subscriberId: type('string').describe(
          'Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.',
        ),
        targetId: type('string').describe(
          'Target ID. The target ID to link to the specified Topic ID.',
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
    validator('param', type({ topicId: 'string', subscriberId: 'string' })),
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
    validator('param', type({ topicId: 'string', subscriberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
