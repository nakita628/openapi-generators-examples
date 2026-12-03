import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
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
      z.object({
        messageId: z
          .string()
          .meta({
            description:
              "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        subject: z.string().meta({ description: 'Email Subject.' }),
        content: z.string().meta({ description: 'Email Content.' }),
        topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
        users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
        targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
        cc: z
          .array(z.string())
          .meta({ description: 'Array of target IDs to be added as CC.' })
          .exactOptional(),
        bcc: z
          .array(z.string())
          .meta({ description: 'Array of target IDs to be added as BCC.' })
          .exactOptional(),
        attachments: z
          .array(z.string())
          .meta({
            description:
              'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
          })
          .exactOptional(),
        draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
        html: z.boolean().meta({ description: 'Is content of type HTML' }).exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          })
          .exactOptional(),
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
    validator('param', z.object({ messageId: z.string() })),
    validator(
      'json',
      z.object({
        topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
        users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
        targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
        subject: z.string().meta({ description: 'Email Subject.' }).exactOptional(),
        content: z.string().meta({ description: 'Email Content.' }).exactOptional(),
        draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
        html: z.boolean().meta({ description: 'Is content of type HTML' }).exactOptional(),
        cc: z
          .array(z.string())
          .meta({ description: 'Array of target IDs to be added as CC.' })
          .exactOptional(),
        bcc: z
          .array(z.string())
          .meta({ description: 'Array of target IDs to be added as BCC.' })
          .exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          })
          .exactOptional(),
        attachments: z
          .array(z.string())
          .meta({
            description:
              'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
          })
          .exactOptional(),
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
      z.object({
        messageId: z
          .string()
          .meta({
            description:
              "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        title: z.string().meta({ description: 'Title for push notification.' }).exactOptional(),
        body: z.string().meta({ description: 'Body for push notification.' }).exactOptional(),
        topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
        users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
        targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
        data: z
          .object({})
          .meta({ description: 'Additional key-value pair data for push notification.' })
          .exactOptional(),
        action: z.string().meta({ description: 'Action for push notification.' }).exactOptional(),
        image: z
          .string()
          .meta({
            description:
              'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description: 'Icon for push notification. Available only for Android and Web Platform.',
          })
          .exactOptional(),
        sound: z
          .string()
          .meta({
            description:
              'Sound for push notification. Available only for Android and iOS Platform.',
          })
          .exactOptional(),
        color: z
          .string()
          .meta({
            description: 'Color for push notification. Available only for Android Platform.',
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({ description: 'Tag for push notification. Available only for Android Platform.' })
          .exactOptional(),
        badge: z
          .int()
          .meta({ description: 'Badge for push notification. Available only for iOS Platform.' })
          .exactOptional(),
        draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          })
          .exactOptional(),
        contentAvailable: z
          .boolean()
          .meta({
            description:
              'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
          })
          .exactOptional(),
        critical: z
          .boolean()
          .meta({
            description:
              'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
          })
          .exactOptional(),
        priority: z
          .enum(['normal', 'high'])
          .meta({
            description:
              'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
          })
          .exactOptional(),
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
    validator('param', z.object({ messageId: z.string() })),
    validator(
      'json',
      z.object({
        topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
        users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
        targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
        title: z.string().meta({ description: 'Title for push notification.' }).exactOptional(),
        body: z.string().meta({ description: 'Body for push notification.' }).exactOptional(),
        data: z
          .object({})
          .meta({ description: 'Additional Data for push notification.' })
          .exactOptional(),
        action: z.string().meta({ description: 'Action for push notification.' }).exactOptional(),
        image: z
          .string()
          .meta({
            description:
              'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description:
              'Icon for push notification. Available only for Android and Web platforms.',
          })
          .exactOptional(),
        sound: z
          .string()
          .meta({
            description:
              'Sound for push notification. Available only for Android and iOS platforms.',
          })
          .exactOptional(),
        color: z
          .string()
          .meta({
            description: 'Color for push notification. Available only for Android platforms.',
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({ description: 'Tag for push notification. Available only for Android platforms.' })
          .exactOptional(),
        badge: z
          .int()
          .meta({ description: 'Badge for push notification. Available only for iOS platforms.' })
          .exactOptional(),
        draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          })
          .exactOptional(),
        contentAvailable: z
          .boolean()
          .meta({
            description:
              'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
          })
          .exactOptional(),
        critical: z
          .boolean()
          .meta({
            description:
              'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
          })
          .exactOptional(),
        priority: z
          .enum(['normal', 'high'])
          .meta({
            description:
              'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
          })
          .exactOptional(),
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
      z.object({
        messageId: z
          .string()
          .meta({
            description:
              "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        content: z.string().meta({ description: 'SMS Content.' }),
        topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
        users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
        targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
        draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          })
          .exactOptional(),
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
    validator('param', z.object({ messageId: z.string() })),
    validator(
      'json',
      z.object({
        topics: z.array(z.string()).meta({ description: 'List of Topic IDs.' }).exactOptional(),
        users: z.array(z.string()).meta({ description: 'List of User IDs.' }).exactOptional(),
        targets: z.array(z.string()).meta({ description: 'List of Targets IDs.' }).exactOptional(),
        content: z.string().meta({ description: 'Email Content.' }).exactOptional(),
        draft: z.boolean().meta({ description: 'Is message a draft' }).exactOptional(),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
          })
          .exactOptional(),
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
    validator('param', z.object({ messageId: z.string() })),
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
    validator('param', z.object({ messageId: z.string() })),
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
    validator('param', z.object({ messageId: z.string() })),
    validator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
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
    validator('param', z.object({ messageId: z.string() })),
    validator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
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
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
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
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        authKey: z.string().meta({ description: 'APNS authentication key.' }).exactOptional(),
        authKeyId: z.string().meta({ description: 'APNS authentication key ID.' }).exactOptional(),
        teamId: z.string().meta({ description: 'APNS team ID.' }).exactOptional(),
        bundleId: z.string().meta({ description: 'APNS bundle ID.' }).exactOptional(),
        sandbox: z.boolean().meta({ description: 'Use APNS sandbox environment.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    validator('param', z.object({ providerId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        authKey: z.string().meta({ description: 'APNS authentication key.' }).exactOptional(),
        authKeyId: z.string().meta({ description: 'APNS authentication key ID.' }).exactOptional(),
        teamId: z.string().meta({ description: 'APNS team ID.' }).exactOptional(),
        bundleId: z.string().meta({ description: 'APNS bundle ID.' }).exactOptional(),
        sandbox: z.boolean().meta({ description: 'Use APNS sandbox environment.' }).exactOptional(),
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
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        serviceAccountJSON: z
          .object({})
          .meta({ description: 'FCM service account JSON.' })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    validator('param', z.object({ providerId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        serviceAccountJSON: z
          .object({})
          .meta({ description: 'FCM service account JSON.' })
          .exactOptional(),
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
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        apiKey: z.string().meta({ description: 'Mailgun API Key.' }).exactOptional(),
        domain: z.string().meta({ description: 'Mailgun Domain.' }).exactOptional(),
        isEuRegion: z.boolean().meta({ description: 'Set as EU region.' }).exactOptional(),
        fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
        fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
        replyToName: z
          .string()
          .meta({
            description:
              'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
          })
          .exactOptional(),
        replyToEmail: z
          .string()
          .meta({
            description:
              'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    validator('param', z.object({ providerId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Mailgun API Key.' }).exactOptional(),
        domain: z.string().meta({ description: 'Mailgun Domain.' }).exactOptional(),
        isEuRegion: z.boolean().meta({ description: 'Set as EU region.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
        fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
        replyToName: z
          .string()
          .meta({
            description:
              'Name set in the reply to field for the mail. Default value is sender name.',
          })
          .exactOptional(),
        replyToEmail: z
          .string()
          .meta({
            description:
              'Email set in the reply to field for the mail. Default value is sender email.',
          })
          .exactOptional(),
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
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        templateId: z.string().meta({ description: 'Msg91 template ID' }).exactOptional(),
        senderId: z.string().meta({ description: 'Msg91 sender ID.' }).exactOptional(),
        authKey: z.string().meta({ description: 'Msg91 auth key.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    validator('param', z.object({ providerId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        templateId: z.string().meta({ description: 'Msg91 template ID.' }).exactOptional(),
        senderId: z.string().meta({ description: 'Msg91 sender ID.' }).exactOptional(),
        authKey: z.string().meta({ description: 'Msg91 auth key.' }).exactOptional(),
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
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        apiKey: z.string().meta({ description: 'Sendgrid API key.' }).exactOptional(),
        fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
        fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
        replyToName: z
          .string()
          .meta({
            description:
              'Name set in the reply to field for the mail. Default value is sender name.',
          })
          .exactOptional(),
        replyToEmail: z
          .string()
          .meta({
            description:
              'Email set in the reply to field for the mail. Default value is sender email.',
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    validator('param', z.object({ providerId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Sendgrid API key.' }).exactOptional(),
        fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
        fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
        replyToName: z
          .string()
          .meta({
            description:
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
          })
          .exactOptional(),
        replyToEmail: z
          .string()
          .meta({
            description:
              'Email set in the Reply To field for the mail. Default value is Sender Email.',
          })
          .exactOptional(),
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
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        host: z
          .string()
          .meta({
            description:
              'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
          }),
        port: z.int().meta({ description: 'The default SMTP server port.' }).exactOptional(),
        username: z.string().meta({ description: 'Authentication username.' }).exactOptional(),
        password: z.string().meta({ description: 'Authentication password.' }).exactOptional(),
        encryption: z
          .enum(['none', 'ssl', 'tls'])
          .meta({ description: "Encryption type. Can be omitted, 'ssl', or 'tls'" })
          .exactOptional(),
        autoTLS: z.boolean().meta({ description: 'Enable SMTP AutoTLS feature.' }).exactOptional(),
        mailer: z
          .string()
          .meta({ description: 'The value to use for the X-Mailer header.' })
          .exactOptional(),
        fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
        fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
        replyToName: z
          .string()
          .meta({
            description:
              'Name set in the reply to field for the mail. Default value is sender name.',
          })
          .exactOptional(),
        replyToEmail: z
          .string()
          .meta({
            description:
              'Email set in the reply to field for the mail. Default value is sender email.',
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    validator('param', z.object({ providerId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        host: z
          .string()
          .meta({
            description:
              'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
          })
          .exactOptional(),
        port: z.int().meta({ description: 'SMTP port.' }).exactOptional(),
        username: z.string().meta({ description: 'Authentication username.' }).exactOptional(),
        password: z.string().meta({ description: 'Authentication password.' }).exactOptional(),
        encryption: z
          .enum(['none', 'ssl', 'tls'])
          .meta({ description: "Encryption type. Can be 'ssl' or 'tls'" })
          .exactOptional(),
        autoTLS: z.boolean().meta({ description: 'Enable SMTP AutoTLS feature.' }).exactOptional(),
        mailer: z
          .string()
          .meta({ description: 'The value to use for the X-Mailer header.' })
          .exactOptional(),
        fromName: z.string().meta({ description: 'Sender Name.' }).exactOptional(),
        fromEmail: z.string().meta({ description: 'Sender email address.' }).exactOptional(),
        replyToName: z
          .string()
          .meta({
            description:
              'Name set in the Reply To field for the mail. Default value is Sender Name.',
          })
          .exactOptional(),
        replyToEmail: z
          .string()
          .meta({
            description:
              'Email set in the Reply To field for the mail. Default value is Sender Email.',
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        from: z
          .string()
          .meta({
            description:
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          })
          .exactOptional(),
        customerId: z.string().meta({ description: 'Telesign customer ID.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Telesign API key.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    validator('param', z.object({ providerId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        customerId: z.string().meta({ description: 'Telesign customer ID.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Telesign API key.' }).exactOptional(),
        from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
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
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        from: z
          .string()
          .meta({
            description:
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          })
          .exactOptional(),
        username: z.string().meta({ description: 'Textmagic username.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Textmagic apiKey.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    validator('param', z.object({ providerId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        username: z.string().meta({ description: 'Textmagic username.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Textmagic apiKey.' }).exactOptional(),
        from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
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
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        from: z
          .string()
          .meta({
            description:
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          })
          .exactOptional(),
        accountSid: z.string().meta({ description: 'Twilio account secret ID.' }).exactOptional(),
        authToken: z.string().meta({ description: 'Twilio authentication token.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    validator('param', z.object({ providerId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        accountSid: z.string().meta({ description: 'Twilio account secret ID.' }).exactOptional(),
        authToken: z.string().meta({ description: 'Twilio authentication token.' }).exactOptional(),
        from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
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
      z.object({
        providerId: z
          .string()
          .meta({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Provider name.' }),
        from: z
          .string()
          .meta({
            description:
              "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          })
          .exactOptional(),
        apiKey: z.string().meta({ description: 'Vonage API key.' }).exactOptional(),
        apiSecret: z.string().meta({ description: 'Vonage API secret.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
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
    validator('param', z.object({ providerId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Provider name.' }).exactOptional(),
        enabled: z.boolean().meta({ description: 'Set as enabled.' }).exactOptional(),
        apiKey: z.string().meta({ description: 'Vonage API key.' }).exactOptional(),
        apiSecret: z.string().meta({ description: 'Vonage API secret.' }).exactOptional(),
        from: z.string().meta({ description: 'Sender number.' }).exactOptional(),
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
    validator('param', z.object({ providerId: z.string() })),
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
    validator('param', z.object({ providerId: z.string() })),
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
    validator('param', z.object({ providerId: z.string() })),
    validator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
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
    validator('param', z.object({ subscriberId: z.string() })),
    validator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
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
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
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
      z.object({
        topicId: z
          .string()
          .meta({ description: 'Topic ID. Choose a custom Topic ID or a new Topic ID.' }),
        name: z.string().meta({ description: 'Topic Name.' }),
        subscribe: z
          .array(z.string())
          .meta({
            description:
              'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
          })
          .exactOptional(),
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
    validator('param', z.object({ topicId: z.string() })),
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
    validator('param', z.object({ topicId: z.string() })),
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
    validator('param', z.object({ topicId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Topic Name.' }).exactOptional(),
        subscribe: z
          .array(z.string())
          .meta({
            description:
              'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
          })
          .exactOptional(),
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
    validator('param', z.object({ topicId: z.string() })),
    validator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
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
    validator('param', z.object({ topicId: z.string() })),
    validator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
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
    validator('param', z.object({ topicId: z.string() })),
    validator(
      'json',
      z.object({
        subscriberId: z
          .string()
          .meta({
            description: 'Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.',
          }),
        targetId: z
          .string()
          .meta({ description: 'Target ID. The target ID to link to the specified Topic ID.' }),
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
    validator('param', z.object({ topicId: z.string(), subscriberId: z.string() })),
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
    validator('param', z.object({ topicId: z.string(), subscriberId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
