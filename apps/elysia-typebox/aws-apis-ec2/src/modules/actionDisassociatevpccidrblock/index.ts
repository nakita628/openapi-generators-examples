import { Elysia, t } from 'elysia'
import { ActionDisassociatevpccidrblockModel } from './model'

export const actionDisassociatevpccidrblock = new Elysia()
  .get('/#Action=DisassociateVpcCidrBlock', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociatevpccidrblockModel.GET_DisassociateVpcCidrBlockQuery,
    headers: ActionDisassociatevpccidrblockModel.GET_DisassociateVpcCidrBlockHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disassociates a CIDR block from a VPC. To disassociate the CIDR block, you must specify its association ID. You can get the association ID by using <a>DescribeVpcs</a>. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. </p> <p>You cannot disassociate the CIDR block with which you originally created the VPC (the primary CIDR block).</p>',
      operationId: 'GET_DisassociateVpcCidrBlock',
    },
  })
  .post('/#Action=DisassociateVpcCidrBlock', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisassociatevpccidrblockModel.POST_DisassociateVpcCidrBlockQuery,
    headers: ActionDisassociatevpccidrblockModel.POST_DisassociateVpcCidrBlockHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disassociates a CIDR block from a VPC. To disassociate the CIDR block, you must specify its association ID. You can get the association ID by using <a>DescribeVpcs</a>. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. </p> <p>You cannot disassociate the CIDR block with which you originally created the VPC (the primary CIDR block).</p>',
      operationId: 'POST_DisassociateVpcCidrBlock',
    },
  })
