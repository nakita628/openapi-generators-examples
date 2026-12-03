import { Elysia, t } from 'elysia'
import { ActionSetidentityfeedbackforwardingenabledModel } from './model'

export const actionSetidentityfeedbackforwardingenabled = new Elysia()
  .get('/#Action=SetIdentityFeedbackForwardingEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionSetidentityfeedbackforwardingenabledModel.GET_SetIdentityFeedbackForwardingEnabledQuery,
    headers:
      ActionSetidentityfeedbackforwardingenabledModel.GET_SetIdentityFeedbackForwardingEnabledHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Given an identity (an email address or a domain), enables or disables whether Amazon SES forwards bounce and complaint notifications as email. Feedback forwarding can only be disabled when Amazon Simple Notification Service (Amazon SNS) topics are specified for both bounces and complaints.</p> <note> <p>Feedback forwarding does not apply to delivery notifications. Delivery notifications are only available through Amazon SNS.</p> </note> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'GET_SetIdentityFeedbackForwardingEnabled',
    },
  })
  .post('/#Action=SetIdentityFeedbackForwardingEnabled', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionSetidentityfeedbackforwardingenabledModel.POST_SetIdentityFeedbackForwardingEnabledQuery,
    headers:
      ActionSetidentityfeedbackforwardingenabledModel.POST_SetIdentityFeedbackForwardingEnabledHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Given an identity (an email address or a domain), enables or disables whether Amazon SES forwards bounce and complaint notifications as email. Feedback forwarding can only be disabled when Amazon Simple Notification Service (Amazon SNS) topics are specified for both bounces and complaints.</p> <note> <p>Feedback forwarding does not apply to delivery notifications. Delivery notifications are only available through Amazon SNS.</p> </note> <p>You can execute this operation no more than once per second.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
      operationId: 'POST_SetIdentityFeedbackForwardingEnabled',
    },
  })
