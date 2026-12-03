import { Elysia, t } from 'elysia'
import { ActionAssociatevpccidrblockModel } from './model'

export const actionAssociatevpccidrblock = new Elysia()
  .get('/#Action=AssociateVpcCidrBlock', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatevpccidrblockModel.GET_AssociateVpcCidrBlockQuery,
    headers: ActionAssociatevpccidrblockModel.GET_AssociateVpcCidrBlockHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates a CIDR block with your VPC. You can associate a secondary IPv4 CIDR block, an Amazon-provided IPv6 CIDR block, or an IPv6 CIDR block from an IPv6 address pool that you provisioned through bring your own IP addresses (<a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html">BYOIP</a>). The IPv6 CIDR block size is fixed at /56.</p> <p>You must specify one of the following in the request: an IPv4 CIDR block, an IPv6 pool, or an Amazon-provided IPv6 CIDR block.</p> <p>For more information about associating CIDR blocks with your VPC and applicable restrictions, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html#VPC_Sizing">VPC and subnet sizing</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'GET_AssociateVpcCidrBlock',
    },
  })
  .post('/#Action=AssociateVpcCidrBlock', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAssociatevpccidrblockModel.POST_AssociateVpcCidrBlockQuery,
    headers: ActionAssociatevpccidrblockModel.POST_AssociateVpcCidrBlockHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates a CIDR block with your VPC. You can associate a secondary IPv4 CIDR block, an Amazon-provided IPv6 CIDR block, or an IPv6 CIDR block from an IPv6 address pool that you provisioned through bring your own IP addresses (<a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html">BYOIP</a>). The IPv6 CIDR block size is fixed at /56.</p> <p>You must specify one of the following in the request: an IPv4 CIDR block, an IPv6 pool, or an Amazon-provided IPv6 CIDR block.</p> <p>For more information about associating CIDR blocks with your VPC and applicable restrictions, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html#VPC_Sizing">VPC and subnet sizing</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'POST_AssociateVpcCidrBlock',
    },
  })
