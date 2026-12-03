import { Hono } from 'hono'
import {
  getMessagingMessagesHandler,
  postMessagingMessagesEmailHandler,
  patchMessagingMessagesEmailMessageIdHandler,
  postMessagingMessagesPushHandler,
  patchMessagingMessagesPushMessageIdHandler,
  postMessagingMessagesSmsHandler,
  patchMessagingMessagesSmsMessageIdHandler,
  getMessagingMessagesMessageIdHandler,
  deleteMessagingMessagesMessageIdHandler,
  getMessagingMessagesMessageIdLogsHandler,
  getMessagingMessagesMessageIdTargetsHandler,
  getMessagingProvidersHandler,
  postMessagingProvidersApnsHandler,
  patchMessagingProvidersApnsProviderIdHandler,
  postMessagingProvidersFcmHandler,
  patchMessagingProvidersFcmProviderIdHandler,
  postMessagingProvidersMailgunHandler,
  patchMessagingProvidersMailgunProviderIdHandler,
  postMessagingProvidersMsg91Handler,
  patchMessagingProvidersMsg91ProviderIdHandler,
  postMessagingProvidersSendgridHandler,
  patchMessagingProvidersSendgridProviderIdHandler,
  postMessagingProvidersSmtpHandler,
  patchMessagingProvidersSmtpProviderIdHandler,
  postMessagingProvidersTelesignHandler,
  patchMessagingProvidersTelesignProviderIdHandler,
  postMessagingProvidersTextmagicHandler,
  patchMessagingProvidersTextmagicProviderIdHandler,
  postMessagingProvidersTwilioHandler,
  patchMessagingProvidersTwilioProviderIdHandler,
  postMessagingProvidersVonageHandler,
  patchMessagingProvidersVonageProviderIdHandler,
  getMessagingProvidersProviderIdHandler,
  deleteMessagingProvidersProviderIdHandler,
  getMessagingProvidersProviderIdLogsHandler,
  getMessagingSubscribersSubscriberIdLogsHandler,
  getMessagingTopicsHandler,
  postMessagingTopicsHandler,
  getMessagingTopicsTopicIdHandler,
  deleteMessagingTopicsTopicIdHandler,
  patchMessagingTopicsTopicIdHandler,
  getMessagingTopicsTopicIdLogsHandler,
  getMessagingTopicsTopicIdSubscribersHandler,
  postMessagingTopicsTopicIdSubscribersHandler,
  getMessagingTopicsTopicIdSubscribersSubscriberIdHandler,
  deleteMessagingTopicsTopicIdSubscribersSubscriberIdHandler,
} from '../routes'

export const messagingHandler = new Hono()
  .get(
    '/messaging/messages',
    getMessagingMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/messages/email',
    postMessagingMessagesEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/messages/email/:messageId',
    patchMessagingMessagesEmailMessageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/messages/push',
    postMessagingMessagesPushHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/messages/push/:messageId',
    patchMessagingMessagesPushMessageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/messages/sms',
    postMessagingMessagesSmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/messages/sms/:messageId',
    patchMessagingMessagesSmsMessageIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging/messages/:messageId',
    getMessagingMessagesMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/messaging/messages/:messageId',
    deleteMessagingMessagesMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging/messages/:messageId/logs',
    getMessagingMessagesMessageIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging/messages/:messageId/targets',
    getMessagingMessagesMessageIdTargetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging/providers',
    getMessagingProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/providers/apns',
    postMessagingProvidersApnsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/providers/apns/:providerId',
    patchMessagingProvidersApnsProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/providers/fcm',
    postMessagingProvidersFcmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/providers/fcm/:providerId',
    patchMessagingProvidersFcmProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/providers/mailgun',
    postMessagingProvidersMailgunHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/providers/mailgun/:providerId',
    patchMessagingProvidersMailgunProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/providers/msg91',
    postMessagingProvidersMsg91Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/providers/msg91/:providerId',
    patchMessagingProvidersMsg91ProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/providers/sendgrid',
    postMessagingProvidersSendgridHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/providers/sendgrid/:providerId',
    patchMessagingProvidersSendgridProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/providers/smtp',
    postMessagingProvidersSmtpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/providers/smtp/:providerId',
    patchMessagingProvidersSmtpProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/providers/telesign',
    postMessagingProvidersTelesignHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/providers/telesign/:providerId',
    patchMessagingProvidersTelesignProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/providers/textmagic',
    postMessagingProvidersTextmagicHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/providers/textmagic/:providerId',
    patchMessagingProvidersTextmagicProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/providers/twilio',
    postMessagingProvidersTwilioHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/providers/twilio/:providerId',
    patchMessagingProvidersTwilioProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/providers/vonage',
    postMessagingProvidersVonageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/providers/vonage/:providerId',
    patchMessagingProvidersVonageProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging/providers/:providerId',
    getMessagingProvidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/messaging/providers/:providerId',
    deleteMessagingProvidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging/providers/:providerId/logs',
    getMessagingProvidersProviderIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging/subscribers/:subscriberId/logs',
    getMessagingSubscribersSubscriberIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging/topics',
    getMessagingTopicsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/topics',
    postMessagingTopicsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging/topics/:topicId',
    getMessagingTopicsTopicIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/messaging/topics/:topicId',
    deleteMessagingTopicsTopicIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messaging/topics/:topicId',
    patchMessagingTopicsTopicIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging/topics/:topicId/logs',
    getMessagingTopicsTopicIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging/topics/:topicId/subscribers',
    getMessagingTopicsTopicIdSubscribersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging/topics/:topicId/subscribers',
    postMessagingTopicsTopicIdSubscribersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging/topics/:topicId/subscribers/:subscriberId',
    getMessagingTopicsTopicIdSubscribersSubscriberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/messaging/topics/:topicId/subscribers/:subscriberId',
    deleteMessagingTopicsTopicIdSubscribersSubscriberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
