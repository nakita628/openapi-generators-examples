import { Elysia, t } from 'elysia'
import { ActionDeleteapplicationversionModel } from './model'

export const actionDeleteapplicationversion = new Elysia()
  .get('/#Action=DeleteApplicationVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteapplicationversionModel.GET_DeleteApplicationVersionQuery,
    headers: ActionDeleteapplicationversionModel.GET_DeleteApplicationVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
      operationId: 'GET_DeleteApplicationVersion',
    },
  })
  .post('/#Action=DeleteApplicationVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteapplicationversionModel.POST_DeleteApplicationVersionQuery,
    headers: ActionDeleteapplicationversionModel.POST_DeleteApplicationVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
      operationId: 'POST_DeleteApplicationVersion',
    },
  })
