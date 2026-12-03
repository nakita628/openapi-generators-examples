import { Elysia, t } from 'elysia'
import { ActionListcustomverificationemailtemplatesModel } from './model'

export const actionListcustomverificationemailtemplates = new Elysia()
  .get('/#Action=ListCustomVerificationEmailTemplates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionListcustomverificationemailtemplatesModel.GET_ListCustomVerificationEmailTemplatesQuery,
    headers:
      ActionListcustomverificationemailtemplatesModel.GET_ListCustomVerificationEmailTemplatesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the existing custom verification email templates for your account in the current AWS Region.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_ListCustomVerificationEmailTemplates',
    },
  })
  .post('/#Action=ListCustomVerificationEmailTemplates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionListcustomverificationemailtemplatesModel.POST_ListCustomVerificationEmailTemplatesQuery,
    headers:
      ActionListcustomverificationemailtemplatesModel.POST_ListCustomVerificationEmailTemplatesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the existing custom verification email templates for your account in the current AWS Region.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_ListCustomVerificationEmailTemplates',
    },
  })
