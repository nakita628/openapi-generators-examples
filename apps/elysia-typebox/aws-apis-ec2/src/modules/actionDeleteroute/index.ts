import { Elysia, t } from 'elysia'
import { ActionDeleterouteModel } from './model'

export const actionDeleteroute = new Elysia()
  .get('/#Action=DeleteRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleterouteModel.GET_DeleteRouteQuery,
    headers: ActionDeleterouteModel.GET_DeleteRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified route from the specified route table.',
      operationId: 'GET_DeleteRoute',
    },
  })
  .post('/#Action=DeleteRoute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleterouteModel.POST_DeleteRouteQuery,
    headers: ActionDeleterouteModel.POST_DeleteRouteHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified route from the specified route table.',
      operationId: 'POST_DeleteRoute',
    },
  })
