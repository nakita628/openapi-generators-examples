import { Elysia, t } from 'elysia'
import { ActionDeletecustomverificationemailtemplateModel } from './model'

export const actionDeletecustomverificationemailtemplate = new Elysia()
  .get('/#Action=DeleteCustomVerificationEmailTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletecustomverificationemailtemplateModel.GET_DeleteCustomVerificationEmailTemplateQuery,
    headers:
      ActionDeletecustomverificationemailtemplateModel.GET_DeleteCustomVerificationEmailTemplateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an existing custom verification email template. </p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DeleteCustomVerificationEmailTemplate',
    },
  })
  .post('/#Action=DeleteCustomVerificationEmailTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletecustomverificationemailtemplateModel.POST_DeleteCustomVerificationEmailTemplateQuery,
    headers:
      ActionDeletecustomverificationemailtemplateModel.POST_DeleteCustomVerificationEmailTemplateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an existing custom verification email template. </p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DeleteCustomVerificationEmailTemplate',
    },
  })
