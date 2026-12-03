import { Elysia, t } from 'elysia'
import { ActionDeleteruleModel } from './model'

export const actionDeleterule = new Elysia()
  .get('/#Action=DeleteRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteruleModel.GET_DeleteRuleQuery,
    headers: ActionDeleteruleModel.GET_DeleteRuleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
      operationId: 'GET_DeleteRule',
    },
  })
  .post('/#Action=DeleteRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteruleModel.POST_DeleteRuleQuery,
    headers: ActionDeleteruleModel.POST_DeleteRuleHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: "<p>Deletes the specified rule.</p> <p>You can't delete the default rule.</p>",
      operationId: 'POST_DeleteRule',
    },
  })
