import { Elysia, t } from 'elysia'
import { ActionDeletetemplateModel } from './model'

export const actionDeletetemplate = new Elysia()
  .get('/#Action=DeleteTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetemplateModel.GET_DeleteTemplateQuery,
    headers: ActionDeletetemplateModel.GET_DeleteTemplateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an email template.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DeleteTemplate',
    },
  })
  .post('/#Action=DeleteTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetemplateModel.POST_DeleteTemplateQuery,
    headers: ActionDeletetemplateModel.POST_DeleteTemplateHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an email template.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DeleteTemplate',
    },
  })
