import { Elysia, t } from 'elysia'
import {
  HtmlPartSchema,
  SubjectPartSchema,
  TemplateNameSchema,
  TextPartSchema,
} from '../../components/schemas'
import { ActionUpdatetemplateModel } from './model'

export const actionUpdatetemplate = new Elysia()
  .model({
    HtmlPart: HtmlPartSchema,
    SubjectPart: SubjectPartSchema,
    TemplateName: TemplateNameSchema,
    TextPart: TextPartSchema,
  })
  .get('/#Action=UpdateTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatetemplateModel.GET_UpdateTemplateQuery,
    headers: ActionUpdatetemplateModel.GET_UpdateTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_UpdateTemplate',
    },
  })
  .post('/#Action=UpdateTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatetemplateModel.POST_UpdateTemplateQuery,
    headers: ActionUpdatetemplateModel.POST_UpdateTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_UpdateTemplate',
    },
  })
