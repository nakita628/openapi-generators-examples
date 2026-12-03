import { Elysia, t } from 'elysia'
import { ActionDisassociatesubnetcidrblockModel } from './model'

export const actionDisassociatesubnetcidrblock = new Elysia()
  .get('/#Action=DisassociateSubnetCidrBlock', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociatesubnetcidrblockModel.GET_DisassociateSubnetCidrBlockQuery,
    headers: ActionDisassociatesubnetcidrblockModel.GET_DisassociateSubnetCidrBlockHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block only. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. ',
      operationId: 'GET_DisassociateSubnetCidrBlock',
    },
  })
  .post('/#Action=DisassociateSubnetCidrBlock', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociatesubnetcidrblockModel.POST_DisassociateSubnetCidrBlockQuery,
    headers: ActionDisassociatesubnetcidrblockModel.POST_DisassociateSubnetCidrBlockHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block only. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. ',
      operationId: 'POST_DisassociateSubnetCidrBlock',
    },
  })
