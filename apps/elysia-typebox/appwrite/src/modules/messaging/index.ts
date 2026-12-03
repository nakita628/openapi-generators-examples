import { Elysia, t } from 'elysia'
import {
  LogSchema,
  LogListSchema,
  MessageSchema,
  MessageListSchema,
  ProviderSchema,
  ProviderListSchema,
  SubscriberSchema,
  SubscriberListSchema,
  TargetSchema,
  TargetListSchema,
  TopicSchema,
  TopicListSchema,
} from '../../components/schemas'
import { MessagingModel } from './model'

export const messaging = new Elysia()
  .model({
    Log: LogSchema,
    LogList: LogListSchema,
    Message: MessageSchema,
    MessageList: MessageListSchema,
    Provider: ProviderSchema,
    ProviderList: ProviderListSchema,
    Subscriber: SubscriberSchema,
    SubscriberList: SubscriberListSchema,
    Target: TargetSchema,
    TargetList: TargetListSchema,
    Topic: TopicSchema,
    TopicList: TopicListSchema,
  })
  .get('/messaging/messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessagingModel.messagingListMessagesQuery,
    response: { 200: 'MessageList' },
    detail: {
      tags: ['messaging'],
      summary: 'List messages',
      description: 'Get a list of all messages from the current Appwrite project.',
      operationId: 'messagingListMessages',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/messages/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateEmailBody,
    response: { 201: 'Message' },
    detail: {
      tags: ['messaging'],
      summary: 'Create email',
      description: 'Create a new email message.',
      operationId: 'messagingCreateEmail',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/messages/email/:messageId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateEmailParams,
    body: MessagingModel.messagingUpdateEmailBody,
    response: { 200: 'Message' },
    detail: {
      tags: ['messaging'],
      summary: 'Update email',
      description:
        'Update an email message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.\n',
      operationId: 'messagingUpdateEmail',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/messages/push', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreatePushBody,
    response: { 201: 'Message' },
    detail: {
      tags: ['messaging'],
      summary: 'Create push notification',
      description: 'Create a new push notification.',
      operationId: 'messagingCreatePush',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/messages/push/:messageId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdatePushParams,
    body: MessagingModel.messagingUpdatePushBody,
    response: { 200: 'Message' },
    detail: {
      tags: ['messaging'],
      summary: 'Update push notification',
      description:
        'Update a push notification by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.\n',
      operationId: 'messagingUpdatePush',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/messages/sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateSmsBody,
    response: { 201: 'Message' },
    detail: {
      tags: ['messaging'],
      summary: 'Create SMS',
      description: 'Create a new SMS message.',
      operationId: 'messagingCreateSms',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/messages/sms/:messageId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateSmsParams,
    body: MessagingModel.messagingUpdateSmsBody,
    response: { 200: 'Message' },
    detail: {
      tags: ['messaging'],
      summary: 'Update SMS',
      description:
        'Update an SMS message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.\n',
      operationId: 'messagingUpdateSms',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/messaging/messages/:messageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingGetMessageParams,
    response: { 200: 'Message' },
    detail: {
      tags: ['messaging'],
      summary: 'Get message',
      description: 'Get a message by its unique ID.\n',
      operationId: 'messagingGetMessage',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/messaging/messages/:messageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingDeleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['messaging'],
      summary: 'Delete message',
      description:
        'Delete a message. If the message is not a draft or scheduled, but has been sent, this will not recall the message.',
      operationId: 'messagingDelete',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/messaging/messages/:messageId/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingListMessageLogsParams,
    query: MessagingModel.messagingListMessageLogsQuery,
    response: { 200: 'LogList' },
    detail: {
      tags: ['messaging'],
      summary: 'List message logs',
      description: 'Get the message activity logs listed by its unique ID.',
      operationId: 'messagingListMessageLogs',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/messaging/messages/:messageId/targets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingListTargetsParams,
    query: MessagingModel.messagingListTargetsQuery,
    response: { 200: 'TargetList' },
    detail: {
      tags: ['messaging'],
      summary: 'List message targets',
      description: 'Get a list of the targets associated with a message.',
      operationId: 'messagingListTargets',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/messaging/providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessagingModel.messagingListProvidersQuery,
    response: { 200: 'ProviderList' },
    detail: {
      tags: ['messaging'],
      summary: 'List providers',
      description: 'Get a list of all providers from the current Appwrite project.',
      operationId: 'messagingListProviders',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/providers/apns', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateApnsProviderBody,
    response: { 201: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Create APNS provider',
      description: 'Create a new Apple Push Notification service provider.',
      operationId: 'messagingCreateApnsProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/providers/apns/:providerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateApnsProviderParams,
    body: MessagingModel.messagingUpdateApnsProviderBody,
    response: { 200: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Update APNS provider',
      description: 'Update a Apple Push Notification service provider by its unique ID.',
      operationId: 'messagingUpdateApnsProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/providers/fcm', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateFcmProviderBody,
    response: { 201: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Create FCM provider',
      description: 'Create a new Firebase Cloud Messaging provider.',
      operationId: 'messagingCreateFcmProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/providers/fcm/:providerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateFcmProviderParams,
    body: MessagingModel.messagingUpdateFcmProviderBody,
    response: { 200: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Update FCM provider',
      description: 'Update a Firebase Cloud Messaging provider by its unique ID.',
      operationId: 'messagingUpdateFcmProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/providers/mailgun', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateMailgunProviderBody,
    response: { 201: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Create Mailgun provider',
      description: 'Create a new Mailgun provider.',
      operationId: 'messagingCreateMailgunProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/providers/mailgun/:providerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateMailgunProviderParams,
    body: MessagingModel.messagingUpdateMailgunProviderBody,
    response: { 200: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Update Mailgun provider',
      description: 'Update a Mailgun provider by its unique ID.',
      operationId: 'messagingUpdateMailgunProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/providers/msg91', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateMsg91ProviderBody,
    response: { 201: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Create Msg91 provider',
      description: 'Create a new MSG91 provider.',
      operationId: 'messagingCreateMsg91Provider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/providers/msg91/:providerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateMsg91ProviderParams,
    body: MessagingModel.messagingUpdateMsg91ProviderBody,
    response: { 200: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Update Msg91 provider',
      description: 'Update a MSG91 provider by its unique ID.',
      operationId: 'messagingUpdateMsg91Provider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/providers/sendgrid', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateSendgridProviderBody,
    response: { 201: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Create Sendgrid provider',
      description: 'Create a new Sendgrid provider.',
      operationId: 'messagingCreateSendgridProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/providers/sendgrid/:providerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateSendgridProviderParams,
    body: MessagingModel.messagingUpdateSendgridProviderBody,
    response: { 200: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Update Sendgrid provider',
      description: 'Update a Sendgrid provider by its unique ID.',
      operationId: 'messagingUpdateSendgridProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/providers/smtp', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateSmtpProviderBody,
    response: { 201: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Create SMTP provider',
      description: 'Create a new SMTP provider.',
      operationId: 'messagingCreateSmtpProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/providers/smtp/:providerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateSmtpProviderParams,
    body: MessagingModel.messagingUpdateSmtpProviderBody,
    response: { 200: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Update SMTP provider',
      description: 'Update a SMTP provider by its unique ID.',
      operationId: 'messagingUpdateSmtpProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/providers/telesign', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateTelesignProviderBody,
    response: { 201: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Create Telesign provider',
      description: 'Create a new Telesign provider.',
      operationId: 'messagingCreateTelesignProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/providers/telesign/:providerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateTelesignProviderParams,
    body: MessagingModel.messagingUpdateTelesignProviderBody,
    response: { 200: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Update Telesign provider',
      description: 'Update a Telesign provider by its unique ID.',
      operationId: 'messagingUpdateTelesignProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/providers/textmagic', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateTextmagicProviderBody,
    response: { 201: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Create Textmagic provider',
      description: 'Create a new Textmagic provider.',
      operationId: 'messagingCreateTextmagicProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/providers/textmagic/:providerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateTextmagicProviderParams,
    body: MessagingModel.messagingUpdateTextmagicProviderBody,
    response: { 200: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Update Textmagic provider',
      description: 'Update a Textmagic provider by its unique ID.',
      operationId: 'messagingUpdateTextmagicProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/providers/twilio', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateTwilioProviderBody,
    response: { 201: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Create Twilio provider',
      description: 'Create a new Twilio provider.',
      operationId: 'messagingCreateTwilioProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/providers/twilio/:providerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateTwilioProviderParams,
    body: MessagingModel.messagingUpdateTwilioProviderBody,
    response: { 200: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Update Twilio provider',
      description: 'Update a Twilio provider by its unique ID.',
      operationId: 'messagingUpdateTwilioProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/providers/vonage', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateVonageProviderBody,
    response: { 201: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Create Vonage provider',
      description: 'Create a new Vonage provider.',
      operationId: 'messagingCreateVonageProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/providers/vonage/:providerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateVonageProviderParams,
    body: MessagingModel.messagingUpdateVonageProviderBody,
    response: { 200: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Update Vonage provider',
      description: 'Update a Vonage provider by its unique ID.',
      operationId: 'messagingUpdateVonageProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/messaging/providers/:providerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingGetProviderParams,
    response: { 200: 'Provider' },
    detail: {
      tags: ['messaging'],
      summary: 'Get provider',
      description: 'Get a provider by its unique ID.\n',
      operationId: 'messagingGetProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/messaging/providers/:providerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingDeleteProviderParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['messaging'],
      summary: 'Delete provider',
      description: 'Delete a provider by its unique ID.',
      operationId: 'messagingDeleteProvider',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/messaging/providers/:providerId/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingListProviderLogsParams,
    query: MessagingModel.messagingListProviderLogsQuery,
    response: { 200: 'LogList' },
    detail: {
      tags: ['messaging'],
      summary: 'List provider logs',
      description: 'Get the provider activity logs listed by its unique ID.',
      operationId: 'messagingListProviderLogs',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/messaging/subscribers/:subscriberId/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingListSubscriberLogsParams,
    query: MessagingModel.messagingListSubscriberLogsQuery,
    response: { 200: 'LogList' },
    detail: {
      tags: ['messaging'],
      summary: 'List subscriber logs',
      description: 'Get the subscriber activity logs listed by its unique ID.',
      operationId: 'messagingListSubscriberLogs',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/messaging/topics', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessagingModel.messagingListTopicsQuery,
    response: { 200: 'TopicList' },
    detail: {
      tags: ['messaging'],
      summary: 'List topics',
      description: 'Get a list of all topics from the current Appwrite project.',
      operationId: 'messagingListTopics',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/topics', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagingModel.messagingCreateTopicBody,
    response: { 201: 'Topic' },
    detail: {
      tags: ['messaging'],
      summary: 'Create topic',
      description: 'Create a new topic.',
      operationId: 'messagingCreateTopic',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/messaging/topics/:topicId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingGetTopicParams,
    response: { 200: 'Topic' },
    detail: {
      tags: ['messaging'],
      summary: 'Get topic',
      description: 'Get a topic by its unique ID.\n',
      operationId: 'messagingGetTopic',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/messaging/topics/:topicId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingDeleteTopicParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['messaging'],
      summary: 'Delete topic',
      description: 'Delete a topic by its unique ID.',
      operationId: 'messagingDeleteTopic',
      security: [{ Project: [], Key: [] }],
    },
  })
  .patch('/messaging/topics/:topicId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingUpdateTopicParams,
    body: MessagingModel.messagingUpdateTopicBody,
    response: { 200: 'Topic' },
    detail: {
      tags: ['messaging'],
      summary: 'Update topic',
      description: 'Update a topic by its unique ID.\n',
      operationId: 'messagingUpdateTopic',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/messaging/topics/:topicId/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingListTopicLogsParams,
    query: MessagingModel.messagingListTopicLogsQuery,
    response: { 200: 'LogList' },
    detail: {
      tags: ['messaging'],
      summary: 'List topic logs',
      description: 'Get the topic activity logs listed by its unique ID.',
      operationId: 'messagingListTopicLogs',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/messaging/topics/:topicId/subscribers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingListSubscribersParams,
    query: MessagingModel.messagingListSubscribersQuery,
    response: { 200: 'SubscriberList' },
    detail: {
      tags: ['messaging'],
      summary: 'List subscribers',
      description: 'Get a list of all subscribers from the current Appwrite project.',
      operationId: 'messagingListSubscribers',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/messaging/topics/:topicId/subscribers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingCreateSubscriberParams,
    body: MessagingModel.messagingCreateSubscriberBody,
    response: { 201: 'Subscriber' },
    detail: {
      tags: ['messaging'],
      summary: 'Create subscriber',
      description: 'Create a new subscriber.',
      operationId: 'messagingCreateSubscriber',
      security: [{ Project: [], JWT: [], Session: [], Key: [] }],
    },
  })
  .get('/messaging/topics/:topicId/subscribers/:subscriberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingGetSubscriberParams,
    response: { 200: 'Subscriber' },
    detail: {
      tags: ['messaging'],
      summary: 'Get subscriber',
      description: 'Get a subscriber by its unique ID.\n',
      operationId: 'messagingGetSubscriber',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/messaging/topics/:topicId/subscribers/:subscriberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagingModel.messagingDeleteSubscriberParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['messaging'],
      summary: 'Delete subscriber',
      description: 'Delete a subscriber by its unique ID.',
      operationId: 'messagingDeleteSubscriber',
      security: [{ Project: [], JWT: [], Session: [], Key: [] }],
    },
  })
