import { Elysia } from 'elysia'
import {
  AzSubnetSchema,
  AzSubnetsSchema,
  CollectionMemberStringSchema,
  DisassociateSubnetsRequestSchema,
  DisassociateSubnetsResponseSchema,
  IPAddressTypeSchema,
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
import { XAmzTargetNetworkfirewall20201112DisassociatesubnetsModel } from './model'

export const xAmzTargetNetworkfirewall20201112Disassociatesubnets = new Elysia()
  .model({
    AzSubnet: AzSubnetSchema,
    AzSubnets: AzSubnetsSchema,
    CollectionMemberString: CollectionMemberStringSchema,
    DisassociateSubnetsRequest: DisassociateSubnetsRequestSchema,
    DisassociateSubnetsResponse: DisassociateSubnetsResponseSchema,
    IPAddressType: IPAddressTypeSchema,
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
  .post('/#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetNetworkfirewall20201112DisassociatesubnetsModel.DisassociateSubnetsHeaders,
    body: 'DisassociateSubnetsRequest',
    response: {
      200: 'DisassociateSubnetsResponse',
      480: 'InvalidRequestException',
      481: 'InternalServerError',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InvalidTokenException',
      485: 'InvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        'Removes the specified subnet associations from the firewall. This removes the firewall endpoints from the subnets and removes any network filtering protections that the endpoints were providing. ',
      operationId: 'DisassociateSubnets',
    },
  })
