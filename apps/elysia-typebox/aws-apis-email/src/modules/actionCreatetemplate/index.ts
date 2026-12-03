import { Elysia, t } from 'elysia'
import {
  HtmlPartSchema,
  SubjectPartSchema,
  TemplateNameSchema,
  TextPartSchema,
} from '../../components/schemas'
import { ActionCreatetemplateModel } from './model'

export const actionCreatetemplate = new Elysia()
  .model({
    HtmlPart: HtmlPartSchema,
    SubjectPart: SubjectPartSchema,
    TemplateName: TemplateNameSchema,
    TextPart: TextPartSchema,
  })
  .get('/#Action=CreateTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetemplateModel.GET_CreateTemplateQuery,
    headers: ActionCreatetemplateModel.GET_CreateTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_CreateTemplate',
    },
  })
  .post('/#Action=CreateTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetemplateModel.POST_CreateTemplateQuery,
    headers: ActionCreatetemplateModel.POST_CreateTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_CreateTemplate',
    },
  })
