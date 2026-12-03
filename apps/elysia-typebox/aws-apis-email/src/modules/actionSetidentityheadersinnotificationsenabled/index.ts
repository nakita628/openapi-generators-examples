import { Elysia, t } from 'elysia'
import { ActionSetidentityheadersinnotificationsenabledModel } from './model'

export const actionSetidentityheadersinnotificationsenabled = new Elysia()
  .get('/#Action=SetIdentityHeadersInNotificationsEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionSetidentityheadersinnotificationsenabledModel.GET_SetIdentityHeadersInNotificationsEnabledQuery,
    headers:
      ActionSetidentityheadersinnotificationsenabledModel.GET_SetIdentityHeadersInNotificationsEnabledHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Given an identity (an email address or a domain), sets whether Amazon SES includes the original email headers in the Amazon Simple Notification Service (Amazon SNS) notifications of a specified type.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'GET_SetIdentityHeadersInNotificationsEnabled',
    },
  })
  .post('/#Action=SetIdentityHeadersInNotificationsEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionSetidentityheadersinnotificationsenabledModel.POST_SetIdentityHeadersInNotificationsEnabledQuery,
    headers:
      ActionSetidentityheadersinnotificationsenabledModel.POST_SetIdentityHeadersInNotificationsEnabledHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Given an identity (an email address or a domain), sets whether Amazon SES includes the original email headers in the Amazon Simple Notification Service (Amazon SNS) notifications of a specified type.</p> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'POST_SetIdentityHeadersInNotificationsEnabled',
    },
  })
