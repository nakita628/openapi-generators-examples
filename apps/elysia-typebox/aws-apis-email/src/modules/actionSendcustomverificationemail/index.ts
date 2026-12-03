import { Elysia, t } from 'elysia'
import { ActionSendcustomverificationemailModel } from './model'

export const actionSendcustomverificationemail = new Elysia()
  .get('/#Action=SendCustomVerificationEmail', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSendcustomverificationemailModel.GET_SendCustomVerificationEmailQuery,
    headers: ActionSendcustomverificationemailModel.GET_SendCustomVerificationEmailHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address.</p> <p>To use this operation, you must first create a custom verification email template. For more information about creating and using custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_SendCustomVerificationEmail',
    },
  })
  .post('/#Action=SendCustomVerificationEmail', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSendcustomverificationemailModel.POST_SendCustomVerificationEmailQuery,
    headers: ActionSendcustomverificationemailModel.POST_SendCustomVerificationEmailHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address.</p> <p>To use this operation, you must first create a custom verification email template. For more information about creating and using custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_SendCustomVerificationEmail',
    },
  })
