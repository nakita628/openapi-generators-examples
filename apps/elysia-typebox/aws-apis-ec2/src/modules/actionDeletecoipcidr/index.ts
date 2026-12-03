import { Elysia, t } from 'elysia'
import { ActionDeletecoipcidrModel } from './model'

export const actionDeletecoipcidr = new Elysia()
  .get('/#Action=DeleteCoipCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecoipcidrModel.GET_DeleteCoipCidrQuery,
    headers: ActionDeletecoipcidrModel.GET_DeleteCoipCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: ' Deletes a range of customer-owned IP addresses. ',
      operationId: 'GET_DeleteCoipCidr',
    },
  })
  .post('/#Action=DeleteCoipCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecoipcidrModel.POST_DeleteCoipCidrQuery,
    headers: ActionDeletecoipcidrModel.POST_DeleteCoipCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: ' Deletes a range of customer-owned IP addresses. ',
      operationId: 'POST_DeleteCoipCidr',
    },
  })
