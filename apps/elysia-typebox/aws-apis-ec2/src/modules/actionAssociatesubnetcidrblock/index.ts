import { Elysia, t } from 'elysia'
import { ActionAssociatesubnetcidrblockModel } from './model'

export const actionAssociatesubnetcidrblock = new Elysia()
  .get('/#Action=AssociateSubnetCidrBlock', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatesubnetcidrblockModel.GET_AssociateSubnetCidrBlockQuery,
    headers: ActionAssociatesubnetcidrblockModel.GET_AssociateSubnetCidrBlockHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. An IPv6 CIDR block must have a prefix length of /64.',
      operationId: 'GET_AssociateSubnetCidrBlock',
    },
  })
  .post('/#Action=AssociateSubnetCidrBlock', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatesubnetcidrblockModel.POST_AssociateSubnetCidrBlockQuery,
    headers: ActionAssociatesubnetcidrblockModel.POST_AssociateSubnetCidrBlockHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. An IPv6 CIDR block must have a prefix length of /64.',
      operationId: 'POST_AssociateSubnetCidrBlock',
    },
  })
