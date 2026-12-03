import { Elysia, t } from 'elysia'
import { ActionCreatecustomverificationemailtemplateModel } from './model'

export const actionCreatecustomverificationemailtemplate = new Elysia()
  .get('/#Action=CreateCustomVerificationEmailTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatecustomverificationemailtemplateModel.GET_CreateCustomVerificationEmailTemplateQuery,
    headers:
      ActionCreatecustomverificationemailtemplateModel.GET_CreateCustomVerificationEmailTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a new custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_CreateCustomVerificationEmailTemplate',
    },
  })
  .post('/#Action=CreateCustomVerificationEmailTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionCreatecustomverificationemailtemplateModel.POST_CreateCustomVerificationEmailTemplateQuery,
    headers:
      ActionCreatecustomverificationemailtemplateModel.POST_CreateCustomVerificationEmailTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a new custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_CreateCustomVerificationEmailTemplate',
    },
  })
