import { Elysia, t } from 'elysia'
import { ActionAddusertogroupModel } from './model'

export const actionAddusertogroup = new Elysia()
  .get('/#Action=AddUserToGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddusertogroupModel.GET_AddUserToGroupQuery,
    headers: ActionAddusertogroupModel.GET_AddUserToGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Adds the specified user to the specified group.',
      operationId: 'GET_AddUserToGroup',
    },
  })
  .post('/#Action=AddUserToGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddusertogroupModel.POST_AddUserToGroupQuery,
    headers: ActionAddusertogroupModel.POST_AddUserToGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Adds the specified user to the specified group.',
      operationId: 'POST_AddUserToGroup',
    },
  })
