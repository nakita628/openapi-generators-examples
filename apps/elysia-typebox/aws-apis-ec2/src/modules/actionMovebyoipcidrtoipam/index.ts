import { Elysia, t } from 'elysia'
import { ActionMovebyoipcidrtoipamModel } from './model'

export const actionMovebyoipcidrtoipam = new Elysia()
  .get('/#Action=MoveByoipCidrToIpam', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionMovebyoipcidrtoipamModel.GET_MoveByoipCidrToIpamQuery,
    headers: ActionMovebyoipcidrtoipamModel.GET_MoveByoipCidrToIpamHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Move a BYOIPv4 CIDR to IPAM from a public IPv4 pool.</p> <p>If you already have a BYOIPv4 CIDR with Amazon Web Services, you can move the CIDR to IPAM from a public IPv4 pool. You cannot move an IPv6 CIDR to IPAM. If you are bringing a new IP address to Amazon Web Services for the first time, complete the steps in <a href="https://docs.aws.amazon.com/vpc/latest/ipam/tutorials-byoip-ipam.html">Tutorial: BYOIP address CIDRs to IPAM</a>.</p>',
      operationId: 'GET_MoveByoipCidrToIpam',
    },
  })
  .post('/#Action=MoveByoipCidrToIpam', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionMovebyoipcidrtoipamModel.POST_MoveByoipCidrToIpamQuery,
    headers: ActionMovebyoipcidrtoipamModel.POST_MoveByoipCidrToIpamHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Move a BYOIPv4 CIDR to IPAM from a public IPv4 pool.</p> <p>If you already have a BYOIPv4 CIDR with Amazon Web Services, you can move the CIDR to IPAM from a public IPv4 pool. You cannot move an IPv6 CIDR to IPAM. If you are bringing a new IP address to Amazon Web Services for the first time, complete the steps in <a href="https://docs.aws.amazon.com/vpc/latest/ipam/tutorials-byoip-ipam.html">Tutorial: BYOIP address CIDRs to IPAM</a>.</p>',
      operationId: 'POST_MoveByoipCidrToIpam',
    },
  })
