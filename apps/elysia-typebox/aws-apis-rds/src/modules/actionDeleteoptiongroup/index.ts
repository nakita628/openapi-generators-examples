import { Elysia, t } from 'elysia'
import { ActionDeleteoptiongroupModel } from './model'

export const actionDeleteoptiongroup = new Elysia()
  .get('/#Action=DeleteOptionGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteoptiongroupModel.GET_DeleteOptionGroupQuery,
    headers: ActionDeleteoptiongroupModel.GET_DeleteOptionGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes an existing option group.',
      operationId: 'GET_DeleteOptionGroup',
    },
  })
  .post('/#Action=DeleteOptionGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteoptiongroupModel.POST_DeleteOptionGroupQuery,
    headers: ActionDeleteoptiongroupModel.POST_DeleteOptionGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes an existing option group.',
      operationId: 'POST_DeleteOptionGroup',
    },
  })
