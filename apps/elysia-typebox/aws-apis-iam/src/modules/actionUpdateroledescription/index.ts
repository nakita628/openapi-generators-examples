import { Elysia, t } from 'elysia'
import { ActionUpdateroledescriptionModel } from './model'

export const actionUpdateroledescription = new Elysia()
  .get('/#Action=UpdateRoleDescription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateroledescriptionModel.GET_UpdateRoleDescriptionQuery,
    headers: ActionUpdateroledescriptionModel.GET_UpdateRoleDescriptionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Use <a>UpdateRole</a> instead.</p> <p>Modifies only the description of a role. This operation performs the same function as the <code>Description</code> parameter in the <code>UpdateRole</code> operation.</p>',
      operationId: 'GET_UpdateRoleDescription',
    },
  })
  .post('/#Action=UpdateRoleDescription', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateroledescriptionModel.POST_UpdateRoleDescriptionQuery,
    headers: ActionUpdateroledescriptionModel.POST_UpdateRoleDescriptionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Use <a>UpdateRole</a> instead.</p> <p>Modifies only the description of a role. This operation performs the same function as the <code>Description</code> parameter in the <code>UpdateRole</code> operation.</p>',
      operationId: 'POST_UpdateRoleDescription',
    },
  })
