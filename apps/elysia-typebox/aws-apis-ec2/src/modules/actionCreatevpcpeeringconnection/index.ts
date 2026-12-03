import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatevpcpeeringconnectionModel } from './model'

export const actionCreatevpcpeeringconnection = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateVpcPeeringConnection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatevpcpeeringconnectionModel.GET_CreateVpcPeeringConnectionQuery,
    headers: ActionCreatevpcpeeringconnectionModel.GET_CreateVpcPeeringConnectionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Requests a VPC peering connection between two VPCs: a requester VPC that you own and an accepter VPC with which to create the connection. The accepter VPC can belong to another Amazon Web Services account and can be in a different Region to the requester VPC. The requester VPC and accepter VPC cannot have overlapping CIDR blocks.</p> <note> <p>Limitations and rules apply to a VPC peering connection. For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html#vpc-peering-limitations">limitations</a> section in the <i>VPC Peering Guide</i>.</p> </note> <p>The owner of the accepter VPC must accept the peering request to activate the peering connection. The VPC peering connection request expires after 7 days, after which it cannot be accepted or rejected.</p> <p>If you create a VPC peering connection request between VPCs with overlapping CIDR blocks, the VPC peering connection has a status of <code>failed</code>.</p>',
      operationId: 'GET_CreateVpcPeeringConnection',
    },
  })
  .post('/#Action=CreateVpcPeeringConnection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatevpcpeeringconnectionModel.POST_CreateVpcPeeringConnectionQuery,
    headers: ActionCreatevpcpeeringconnectionModel.POST_CreateVpcPeeringConnectionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Requests a VPC peering connection between two VPCs: a requester VPC that you own and an accepter VPC with which to create the connection. The accepter VPC can belong to another Amazon Web Services account and can be in a different Region to the requester VPC. The requester VPC and accepter VPC cannot have overlapping CIDR blocks.</p> <note> <p>Limitations and rules apply to a VPC peering connection. For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html#vpc-peering-limitations">limitations</a> section in the <i>VPC Peering Guide</i>.</p> </note> <p>The owner of the accepter VPC must accept the peering request to activate the peering connection. The VPC peering connection request expires after 7 days, after which it cannot be accepted or rejected.</p> <p>If you create a VPC peering connection request between VPCs with overlapping CIDR blocks, the VPC peering connection has a status of <code>failed</code>.</p>',
      operationId: 'POST_CreateVpcPeeringConnection',
    },
  })
