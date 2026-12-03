import { Elysia, t } from 'elysia'
import { ActionListtemplatesModel } from './model'

export const actionListtemplates = new Elysia()
  .get('/#Action=ListTemplates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtemplatesModel.GET_ListTemplatesQuery,
    headers: ActionListtemplatesModel.GET_ListTemplatesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the email templates present in your Amazon SES account in the current AWS Region.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_ListTemplates',
    },
  })
  .post('/#Action=ListTemplates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtemplatesModel.POST_ListTemplatesQuery,
    headers: ActionListtemplatesModel.POST_ListTemplatesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the email templates present in your Amazon SES account in the current AWS Region.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_ListTemplates',
    },
  })
