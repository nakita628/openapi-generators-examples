import { Elysia, t } from 'elysia'
import { ActionUpdateapplicationversionModel } from './model'

export const actionUpdateapplicationversion = new Elysia()
  .get('/#Action=UpdateApplicationVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateapplicationversionModel.GET_UpdateApplicationVersionQuery,
    headers: ActionUpdateapplicationversionModel.GET_UpdateApplicationVersionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>',
      operationId: 'GET_UpdateApplicationVersion',
    },
  })
  .post('/#Action=UpdateApplicationVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateapplicationversionModel.POST_UpdateApplicationVersionQuery,
    headers: ActionUpdateapplicationversionModel.POST_UpdateApplicationVersionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>',
      operationId: 'POST_UpdateApplicationVersion',
    },
  })
