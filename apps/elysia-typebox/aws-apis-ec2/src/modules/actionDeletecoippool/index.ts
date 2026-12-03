import { Elysia, t } from 'elysia'
import { ActionDeletecoippoolModel } from './model'

export const actionDeletecoippool = new Elysia()
  .get('/#Action=DeleteCoipPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecoippoolModel.GET_DeleteCoipPoolQuery,
    headers: ActionDeletecoippoolModel.GET_DeleteCoipPoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a pool of customer-owned IP (CoIP) addresses. ',
      operationId: 'GET_DeleteCoipPool',
    },
  })
  .post('/#Action=DeleteCoipPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecoippoolModel.POST_DeleteCoipPoolQuery,
    headers: ActionDeletecoippoolModel.POST_DeleteCoipPoolHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a pool of customer-owned IP (CoIP) addresses. ',
      operationId: 'POST_DeleteCoipPool',
    },
  })
