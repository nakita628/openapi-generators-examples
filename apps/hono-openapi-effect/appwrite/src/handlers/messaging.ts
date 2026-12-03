import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({
            description:
              "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          subject: Schema.String.annotate({ description: 'Email Subject.' }),
          content: Schema.String.annotate({ description: 'Email Content.' }),
          topics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of Topic IDs.' }),
          ),
          users: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of User IDs.' }),
          ),
          targets: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of Targets IDs.' }),
          ),
          cc: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of target IDs to be added as CC.',
            }),
          ),
          bcc: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of target IDs to be added as BCC.',
            }),
          ),
          attachments: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
            }),
          ),
          draft: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is message a draft' })),
          html: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is content of type HTML' }),
          ),
          scheduledAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of Topic IDs.' }),
          ),
          users: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of User IDs.' }),
          ),
          targets: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of Targets IDs.' }),
          ),
          subject: Schema.optionalKey(Schema.String.annotate({ description: 'Email Subject.' })),
          content: Schema.optionalKey(Schema.String.annotate({ description: 'Email Content.' })),
          draft: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is message a draft' })),
          html: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is content of type HTML' }),
          ),
          cc: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of target IDs to be added as CC.',
            }),
          ),
          bcc: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of target IDs to be added as BCC.',
            }),
          ),
          scheduledAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            }),
          ),
          attachments: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.',
            }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({
            description:
              "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title for push notification.' }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({ description: 'Body for push notification.' }),
          ),
          topics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of Topic IDs.' }),
          ),
          users: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of User IDs.' }),
          ),
          targets: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of Targets IDs.' }),
          ),
          data: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Additional key-value pair data for push notification.',
            }),
          ),
          action: Schema.optionalKey(
            Schema.String.annotate({ description: 'Action for push notification.' }),
          ),
          image: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Icon for push notification. Available only for Android and Web Platform.',
            }),
          ),
          sound: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Sound for push notification. Available only for Android and iOS Platform.',
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Color for push notification. Available only for Android Platform.',
            }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tag for push notification. Available only for Android Platform.',
            }),
          ),
          badge: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Badge for push notification. Available only for iOS Platform.',
            }),
          ),
          draft: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is message a draft' })),
          scheduledAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            }),
          ),
          contentAvailable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
            }),
          ),
          critical: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Literals(['normal', 'high']).annotate({
              description:
                'Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of Topic IDs.' }),
          ),
          users: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of User IDs.' }),
          ),
          targets: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of Targets IDs.' }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title for push notification.' }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({ description: 'Body for push notification.' }),
          ),
          data: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Additional Data for push notification.' }),
          ),
          action: Schema.optionalKey(
            Schema.String.annotate({ description: 'Action for push notification.' }),
          ),
          image: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.',
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Icon for push notification. Available only for Android and Web platforms.',
            }),
          ),
          sound: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Sound for push notification. Available only for Android and iOS platforms.',
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Color for push notification. Available only for Android platforms.',
            }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tag for push notification. Available only for Android platforms.',
            }),
          ),
          badge: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Badge for push notification. Available only for iOS platforms.',
            }),
          ),
          draft: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is message a draft' })),
          scheduledAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            }),
          ),
          contentAvailable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to true, the notification will be delivered in the background. Available only for iOS Platform.',
            }),
          ),
          critical: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Literals(['normal', 'high']).annotate({
              description:
                'Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.',
            }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({
            description:
              "Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          content: Schema.String.annotate({ description: 'SMS Content.' }),
          topics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of Topic IDs.' }),
          ),
          users: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of User IDs.' }),
          ),
          targets: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of Targets IDs.' }),
          ),
          draft: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is message a draft' })),
          scheduledAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of Topic IDs.' }),
          ),
          users: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of User IDs.' }),
          ),
          targets: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'List of Targets IDs.' }),
          ),
          content: Schema.optionalKey(Schema.String.annotate({ description: 'Email Content.' })),
          draft: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is message a draft' })),
          scheduledAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.',
            }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TargetListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Provider name.' }),
          authKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'APNS authentication key.' }),
          ),
          authKeyId: Schema.optionalKey(
            Schema.String.annotate({ description: 'APNS authentication key ID.' }),
          ),
          teamId: Schema.optionalKey(Schema.String.annotate({ description: 'APNS team ID.' })),
          bundleId: Schema.optionalKey(Schema.String.annotate({ description: 'APNS bundle ID.' })),
          sandbox: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Use APNS sandbox environment.' }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
          authKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'APNS authentication key.' }),
          ),
          authKeyId: Schema.optionalKey(
            Schema.String.annotate({ description: 'APNS authentication key ID.' }),
          ),
          teamId: Schema.optionalKey(Schema.String.annotate({ description: 'APNS team ID.' })),
          bundleId: Schema.optionalKey(Schema.String.annotate({ description: 'APNS bundle ID.' })),
          sandbox: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Use APNS sandbox environment.' }),
          ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Provider name.' }),
          serviceAccountJSON: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'FCM service account JSON.' }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
          serviceAccountJSON: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'FCM service account JSON.' }),
          ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Provider name.' }),
          apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Mailgun API Key.' })),
          domain: Schema.optionalKey(Schema.String.annotate({ description: 'Mailgun Domain.' })),
          isEuRegion: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Set as EU region.' }),
          ),
          fromName: Schema.optionalKey(Schema.String.annotate({ description: 'Sender Name.' })),
          fromEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'Sender email address.' }),
          ),
          replyToName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.',
            }),
          ),
          replyToEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
          apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Mailgun API Key.' })),
          domain: Schema.optionalKey(Schema.String.annotate({ description: 'Mailgun Domain.' })),
          isEuRegion: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Set as EU region.' }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
          fromName: Schema.optionalKey(Schema.String.annotate({ description: 'Sender Name.' })),
          fromEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'Sender email address.' }),
          ),
          replyToName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name set in the reply to field for the mail. Default value is sender name.',
            }),
          ),
          replyToEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email set in the reply to field for the mail. Default value is sender email.',
            }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Provider name.' }),
          templateId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Msg91 template ID' }),
          ),
          senderId: Schema.optionalKey(Schema.String.annotate({ description: 'Msg91 sender ID.' })),
          authKey: Schema.optionalKey(Schema.String.annotate({ description: 'Msg91 auth key.' })),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
          templateId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Msg91 template ID.' }),
          ),
          senderId: Schema.optionalKey(Schema.String.annotate({ description: 'Msg91 sender ID.' })),
          authKey: Schema.optionalKey(Schema.String.annotate({ description: 'Msg91 auth key.' })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Provider name.' }),
          apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Sendgrid API key.' })),
          fromName: Schema.optionalKey(Schema.String.annotate({ description: 'Sender Name.' })),
          fromEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'Sender email address.' }),
          ),
          replyToName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name set in the reply to field for the mail. Default value is sender name.',
            }),
          ),
          replyToEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email set in the reply to field for the mail. Default value is sender email.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
          apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Sendgrid API key.' })),
          fromName: Schema.optionalKey(Schema.String.annotate({ description: 'Sender Name.' })),
          fromEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'Sender email address.' }),
          ),
          replyToName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name set in the Reply To field for the mail. Default value is Sender Name.',
            }),
          ),
          replyToEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email set in the Reply To field for the mail. Default value is Sender Email.',
            }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Provider name.' }),
          host: Schema.String.annotate({
            description:
              'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
          }),
          port: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The default SMTP server port.',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication username.' }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication password.' }),
          ),
          encryption: Schema.optionalKey(
            Schema.Literals(['none', 'ssl', 'tls']).annotate({
              description: "Encryption type. Can be omitted, 'ssl', or 'tls'",
            }),
          ),
          autoTLS: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable SMTP AutoTLS feature.' }),
          ),
          mailer: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value to use for the X-Mailer header.' }),
          ),
          fromName: Schema.optionalKey(Schema.String.annotate({ description: 'Sender Name.' })),
          fromEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'Sender email address.' }),
          ),
          replyToName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name set in the reply to field for the mail. Default value is sender name.',
            }),
          ),
          replyToEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email set in the reply to field for the mail. Default value is sender email.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
          host: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.',
            }),
          ),
          port: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'SMTP port.' }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication username.' }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication password.' }),
          ),
          encryption: Schema.optionalKey(
            Schema.Literals(['none', 'ssl', 'tls']).annotate({
              description: "Encryption type. Can be 'ssl' or 'tls'",
            }),
          ),
          autoTLS: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable SMTP AutoTLS feature.' }),
          ),
          mailer: Schema.optionalKey(
            Schema.String.annotate({ description: 'The value to use for the X-Mailer header.' }),
          ),
          fromName: Schema.optionalKey(Schema.String.annotate({ description: 'Sender Name.' })),
          fromEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'Sender email address.' }),
          ),
          replyToName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name set in the Reply To field for the mail. Default value is Sender Name.',
            }),
          ),
          replyToEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email set in the Reply To field for the mail. Default value is Sender Email.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Provider name.' }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            }),
          ),
          customerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Telesign customer ID.' }),
          ),
          apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Telesign API key.' })),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
          customerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Telesign customer ID.' }),
          ),
          apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Telesign API key.' })),
          from: Schema.optionalKey(Schema.String.annotate({ description: 'Sender number.' })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Provider name.' }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: 'Textmagic username.' }),
          ),
          apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Textmagic apiKey.' })),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: 'Textmagic username.' }),
          ),
          apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Textmagic apiKey.' })),
          from: Schema.optionalKey(Schema.String.annotate({ description: 'Sender number.' })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Provider name.' }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            }),
          ),
          accountSid: Schema.optionalKey(
            Schema.String.annotate({ description: 'Twilio account secret ID.' }),
          ),
          authToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Twilio authentication token.' }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
          accountSid: Schema.optionalKey(
            Schema.String.annotate({ description: 'Twilio account secret ID.' }),
          ),
          authToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Twilio authentication token.' }),
          ),
          from: Schema.optionalKey(Schema.String.annotate({ description: 'Sender number.' })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.String.annotate({
            description:
              "Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Provider name.' }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
            }),
          ),
          apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Vonage API key.' })),
          apiSecret: Schema.optionalKey(
            Schema.String.annotate({ description: 'Vonage API secret.' }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Provider name.' })),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Set as enabled.' })),
          apiKey: Schema.optionalKey(Schema.String.annotate({ description: 'Vonage API key.' })),
          apiSecret: Schema.optionalKey(
            Schema.String.annotate({ description: 'Vonage API secret.' }),
          ),
          from: Schema.optionalKey(Schema.String.annotate({ description: 'Sender number.' })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ providerId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ subscriberId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TopicListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TopicSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicId: Schema.String.annotate({
            description: 'Topic ID. Choose a custom Topic ID or a new Topic ID.',
          }),
          name: Schema.String.annotate({ description: 'Topic Name.' }),
          subscribe: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TopicSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TopicSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Topic Name.' })),
          subscribe: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriberListSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubscriberSchema)) },
          },
        },
      },
      security: [{ Project: [], JWT: [], Session: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ topicId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriberId: Schema.String.annotate({
            description: 'Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.',
          }),
          targetId: Schema.String.annotate({
            description: 'Target ID. The target ID to link to the specified Topic ID.',
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubscriberSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ topicId: Schema.String, subscriberId: Schema.String }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ topicId: Schema.String, subscriberId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
