import { Elysia, t } from 'elysia'
import { ActionUpdateapplicationModel } from './model'

export const actionUpdateapplication = new Elysia()
  .get('/#Action=UpdateApplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateapplicationModel.GET_UpdateApplicationQuery,
    headers: ActionUpdateapplicationModel.GET_UpdateApplicationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified application to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear these properties, specify an empty string.</p> </note>',
      operationId: 'GET_UpdateApplication',
    },
  })
  .post('/#Action=UpdateApplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateapplicationModel.POST_UpdateApplicationQuery,
    headers: ActionUpdateapplicationModel.POST_UpdateApplicationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified application to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear these properties, specify an empty string.</p> </note>',
      operationId: 'POST_UpdateApplication',
    },
  })
