import { Elysia, t } from 'elysia'
import { ActionDeleteapplicationModel } from './model'

export const actionDeleteapplication = new Elysia()
  .get('/#Action=DeleteApplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteapplicationModel.GET_DeleteApplicationQuery,
    headers: ActionDeleteapplicationModel.GET_DeleteApplicationHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket.</p> <note> <p>You cannot delete an application that has a running environment.</p> </note>',
      operationId: 'GET_DeleteApplication',
    },
  })
  .post('/#Action=DeleteApplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteapplicationModel.POST_DeleteApplicationQuery,
    headers: ActionDeleteapplicationModel.POST_DeleteApplicationHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket.</p> <note> <p>You cannot delete an application that has a running environment.</p> </note>',
      operationId: 'POST_DeleteApplication',
    },
  })
