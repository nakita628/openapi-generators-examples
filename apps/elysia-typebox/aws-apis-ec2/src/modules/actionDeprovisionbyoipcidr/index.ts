import { Elysia, t } from 'elysia'
import { ActionDeprovisionbyoipcidrModel } from './model'

export const actionDeprovisionbyoipcidr = new Elysia()
  .get('/#Action=DeprovisionByoipCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeprovisionbyoipcidrModel.GET_DeprovisionByoipCidrQuery,
    headers: ActionDeprovisionbyoipcidrModel.GET_DeprovisionByoipCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Releases the specified address range that you provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool.</p> <p>Before you can release an address range, you must stop advertising it using <a>WithdrawByoipCidr</a> and you must not have any IP addresses allocated from its address range.</p>',
      operationId: 'GET_DeprovisionByoipCidr',
    },
  })
  .post('/#Action=DeprovisionByoipCidr', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeprovisionbyoipcidrModel.POST_DeprovisionByoipCidrQuery,
    headers: ActionDeprovisionbyoipcidrModel.POST_DeprovisionByoipCidrHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Releases the specified address range that you provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool.</p> <p>Before you can release an address range, you must stop advertising it using <a>WithdrawByoipCidr</a> and you must not have any IP addresses allocated from its address range.</p>',
      operationId: 'POST_DeprovisionByoipCidr',
    },
  })
