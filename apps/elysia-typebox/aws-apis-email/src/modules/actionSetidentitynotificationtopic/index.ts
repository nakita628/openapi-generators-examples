import { Elysia, t } from 'elysia'
import { ActionSetidentitynotificationtopicModel } from './model'

export const actionSetidentitynotificationtopic = new Elysia()
  .get('/#Action=SetIdentityNotificationTopic', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetidentitynotificationtopicModel.GET_SetIdentityNotificationTopicQuery,
    headers: ActionSetidentitynotificationtopicModel.GET_SetIdentityNotificationTopicHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets an Amazon Simple Notification Service (Amazon SNS) topic to use when delivering notifications. When you use this operation, you specify a verified identity, such as an email address or domain. When you send an email that uses the chosen identity in the Source field, Amazon SES sends notifications to the topic you specified. You can send bounce, complaint, or delivery notifications (or any combination of the three) to the Amazon SNS topic that you specify.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about feedback notification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'GET_SetIdentityNotificationTopic',
    },
  })
  .post('/#Action=SetIdentityNotificationTopic', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetidentitynotificationtopicModel.POST_SetIdentityNotificationTopicQuery,
    headers: ActionSetidentitynotificationtopicModel.POST_SetIdentityNotificationTopicHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets an Amazon Simple Notification Service (Amazon SNS) topic to use when delivering notifications. When you use this operation, you specify a verified identity, such as an email address or domain. When you send an email that uses the chosen identity in the Source field, Amazon SES sends notifications to the topic you specified. You can send bounce, complaint, or delivery notifications (or any combination of the three) to the Amazon SNS topic that you specify.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about feedback notification, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'POST_SetIdentityNotificationTopic',
    },
  })
