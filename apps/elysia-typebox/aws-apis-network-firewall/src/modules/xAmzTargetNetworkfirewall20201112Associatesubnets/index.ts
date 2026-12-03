import { Elysia } from 'elysia'
import {
  AssociateSubnetsRequestSchema,
  AssociateSubnetsResponseSchema,
  CollectionMemberStringSchema,
  IPAddressTypeSchema,
  InsufficientCapacityExceptionSchema,
  InternalServerErrorSchema,
  InvalidOperationExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidTokenExceptionSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  SubnetMappingSchema,
  SubnetMappingsSchema,
  ThrottlingExceptionSchema,
  UpdateTokenSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112AssociatesubnetsModel } from './model'

export const xAmzTargetNetworkfirewall20201112Associatesubnets = new Elysia()
  .model({
    AssociateSubnetsRequest: AssociateSubnetsRequestSchema,
    AssociateSubnetsResponse: AssociateSubnetsResponseSchema,
    CollectionMemberString: CollectionMemberStringSchema,
    IPAddressType: IPAddressTypeSchema,
    InsufficientCapacityException: InsufficientCapacityExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidTokenException: InvalidTokenExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SubnetMapping: SubnetMappingSchema,
    SubnetMappings: SubnetMappingsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateToken: UpdateTokenSchema,
  })
  .post('/#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetNetworkfirewall20201112AssociatesubnetsModel.AssociateSubnetsHeaders,
    body: 'AssociateSubnetsRequest',
    response: {
      200: 'AssociateSubnetsResponse',
      480: 'InvalidRequestException',
      481: 'InternalServerError',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InvalidTokenException',
      485: 'InvalidOperationException',
      486: 'InsufficientCapacityException',
    },
    detail: {
      tags: [],
      description:
        "<p>Associates the specified subnets in the Amazon VPC to the firewall. You can specify one subnet for each of the Availability Zones that the VPC spans. </p> <p>This request creates an Network Firewall firewall endpoint in each of the subnets. To enable the firewall's protections, you must also modify the VPC's route tables for each subnet's Availability Zone, to redirect the traffic that's coming into and going out of the zone through the firewall endpoint. </p>",
      operationId: 'AssociateSubnets',
    },
  })
