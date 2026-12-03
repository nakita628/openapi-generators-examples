import { Elysia, t } from 'elysia'
import { ActionUpdatecustomverificationemailtemplateModel } from './model'

export const actionUpdatecustomverificationemailtemplate = new Elysia()
  .get('/#Action=UpdateCustomVerificationEmailTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdatecustomverificationemailtemplateModel.GET_UpdateCustomVerificationEmailTemplateQuery,
    headers:
      ActionUpdatecustomverificationemailtemplateModel.GET_UpdateCustomVerificationEmailTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates an existing custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_UpdateCustomVerificationEmailTemplate',
    },
  })
  .post('/#Action=UpdateCustomVerificationEmailTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionUpdatecustomverificationemailtemplateModel.POST_UpdateCustomVerificationEmailTemplateQuery,
    headers:
      ActionUpdatecustomverificationemailtemplateModel.POST_UpdateCustomVerificationEmailTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates an existing custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_UpdateCustomVerificationEmailTemplate',
    },
  })
