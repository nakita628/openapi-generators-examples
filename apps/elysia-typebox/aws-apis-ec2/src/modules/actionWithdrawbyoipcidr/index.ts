import { Elysia, t } from 'elysia'
import { ActionWithdrawbyoipcidrModel } from './model'

export const actionWithdrawbyoipcidr = new Elysia()
  .get('/#Action=WithdrawByoipCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionWithdrawbyoipcidrModel.GET_WithdrawByoipCidrQuery,
    headers: ActionWithdrawbyoipcidrModel.GET_WithdrawByoipCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Stops advertising an address range that is provisioned as an address pool.</p> <p>You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>It can take a few minutes before traffic to the specified addresses stops routing to Amazon Web Services because of BGP propagation delays.</p>',
      operationId: 'GET_WithdrawByoipCidr',
    },
  })
  .post('/#Action=WithdrawByoipCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionWithdrawbyoipcidrModel.POST_WithdrawByoipCidrQuery,
    headers: ActionWithdrawbyoipcidrModel.POST_WithdrawByoipCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Stops advertising an address range that is provisioned as an address pool.</p> <p>You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>It can take a few minutes before traffic to the specified addresses stops routing to Amazon Web Services because of BGP propagation delays.</p>',
      operationId: 'POST_WithdrawByoipCidr',
    },
  })
