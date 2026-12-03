import { Elysia, t } from 'elysia'
import { ActionCreatecoipcidrModel } from './model'

export const actionCreatecoipcidr = new Elysia()
  .get('/#Action=CreateCoipCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecoipcidrModel.GET_CreateCoipCidrQuery,
    headers: ActionCreatecoipcidrModel.GET_CreateCoipCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: ' Creates a range of customer-owned IP addresses. ',
      operationId: 'GET_CreateCoipCidr',
    },
  })
  .post('/#Action=CreateCoipCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatecoipcidrModel.POST_CreateCoipCidrQuery,
    headers: ActionCreatecoipcidrModel.POST_CreateCoipCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: ' Creates a range of customer-owned IP addresses. ',
      operationId: 'POST_CreateCoipCidr',
    },
  })
