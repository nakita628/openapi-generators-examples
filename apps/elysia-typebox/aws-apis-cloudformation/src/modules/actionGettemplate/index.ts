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
        "<p>Returns the template body for a specified stack. You can get the template for running or deleted stacks.</p> <p>For deleted stacks, <code>GetTemplate</code> returns the template for up to 90 days after the stack has been deleted.</p> <note> <p>If the template doesn't exist, a <code>ValidationError</code> is returned.</p> </note>",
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
        "<p>Returns the template body for a specified stack. You can get the template for running or deleted stacks.</p> <p>For deleted stacks, <code>GetTemplate</code> returns the template for up to 90 days after the stack has been deleted.</p> <note> <p>If the template doesn't exist, a <code>ValidationError</code> is returned.</p> </note>",
      operationId: 'POST_GetTemplate',
    },
  })
