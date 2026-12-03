import { Elysia, t } from 'elysia'
import { ActionRemoveuserfromgroupModel } from './model'

export const actionRemoveuserfromgroup = new Elysia()
  .get('/#Action=RemoveUserFromGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemoveuserfromgroupModel.GET_RemoveUserFromGroupQuery,
    headers: ActionRemoveuserfromgroupModel.GET_RemoveUserFromGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Removes the specified user from the specified group.',
      operationId: 'GET_RemoveUserFromGroup',
    },
  })
  .post('/#Action=RemoveUserFromGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemoveuserfromgroupModel.POST_RemoveUserFromGroupQuery,
    headers: ActionRemoveuserfromgroupModel.POST_RemoveUserFromGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Removes the specified user from the specified group.',
      operationId: 'POST_RemoveUserFromGroup',
    },
  })
