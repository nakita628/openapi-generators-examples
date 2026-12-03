import { Elysia, t } from 'elysia'
import { ActionTestrendertemplateModel } from './model'

export const actionTestrendertemplate = new Elysia()
  .get('/#Action=TestRenderTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionTestrendertemplateModel.GET_TestRenderTemplateQuery,
    headers: ActionTestrendertemplateModel.GET_TestRenderTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_TestRenderTemplate',
    },
  })
  .post('/#Action=TestRenderTemplate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionTestrendertemplateModel.POST_TestRenderTemplateQuery,
    headers: ActionTestrendertemplateModel.POST_TestRenderTemplateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_TestRenderTemplate',
    },
  })
