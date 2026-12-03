import { Elysia, t } from 'elysia'
import { ActionGettemplateModel } from './model'

export const actionGettemplate = new Elysia()
  .get('/#Action=GetTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGettemplateModel.GET_GetTemplateQuery,
    headers: ActionGettemplateModel.GET_GetTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Displays the template object (which includes the Subject line, HTML part and text part) for the template you specify.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_GetTemplate',
    },
  })
  .post('/#Action=GetTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGettemplateModel.POST_GetTemplateQuery,
    headers: ActionGettemplateModel.POST_GetTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Displays the template object (which includes the Subject line, HTML part and text part) for the template you specify.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_GetTemplate',
    },
  })
