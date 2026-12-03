import { Elysia, t } from 'elysia'
import { ActionGetcustomverificationemailtemplateModel } from './model'

export const actionGetcustomverificationemailtemplate = new Elysia()
  .get('/#Action=GetCustomVerificationEmailTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetcustomverificationemailtemplateModel.GET_GetCustomVerificationEmailTemplateQuery,
    headers:
      ActionGetcustomverificationemailtemplateModel.GET_GetCustomVerificationEmailTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the custom email verification template for the template name you specify.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_GetCustomVerificationEmailTemplate',
    },
  })
  .post('/#Action=GetCustomVerificationEmailTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetcustomverificationemailtemplateModel.POST_GetCustomVerificationEmailTemplateQuery,
    headers:
      ActionGetcustomverificationemailtemplateModel.POST_GetCustomVerificationEmailTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the custom email verification template for the template name you specify.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_GetCustomVerificationEmailTemplate',
    },
  })
