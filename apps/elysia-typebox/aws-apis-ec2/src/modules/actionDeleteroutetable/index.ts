import { Elysia, t } from 'elysia'
import { ActionDeleteroutetableModel } from './model'

export const actionDeleteroutetable = new Elysia()
  .get('/#Action=DeleteRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteroutetableModel.GET_DeleteRouteTableQuery,
    headers: ActionDeleteroutetableModel.GET_DeleteRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table.",
      operationId: 'GET_DeleteRouteTable',
    },
  })
  .post('/#Action=DeleteRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteroutetableModel.POST_DeleteRouteTableQuery,
    headers: ActionDeleteroutetableModel.POST_DeleteRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table.",
      operationId: 'POST_DeleteRouteTable',
    },
  })
