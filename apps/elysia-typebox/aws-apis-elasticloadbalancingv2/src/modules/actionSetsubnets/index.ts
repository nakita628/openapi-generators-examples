import { Elysia, t } from 'elysia'
import {
  AllocationIdSchema,
  IPv6AddressSchema,
  PrivateIPv4AddressSchema,
  SubnetIdSchema,
  SubnetMappingSchema,
} from '../../components/schemas'
import { ActionSetsubnetsModel } from './model'

export const actionSetsubnets = new Elysia()
  .model({
    AllocationId: AllocationIdSchema,
    IPv6Address: IPv6AddressSchema,
    PrivateIPv4Address: PrivateIPv4AddressSchema,
    SubnetId: SubnetIdSchema,
    SubnetMapping: SubnetMappingSchema,
  })
  .get('/#Action=SetSubnets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetsubnetsModel.GET_SetSubnetsQuery,
    headers: ActionSetsubnetsModel.GET_SetSubnetsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer or Network Load Balancer. The specified subnets replace the previously enabled subnets.</p> <p>When you specify subnets for a Network Load Balancer, you must include all subnets that were enabled previously, with their existing configurations, plus any additional subnets.</p>',
      operationId: 'GET_SetSubnets',
    },
  })
  .post('/#Action=SetSubnets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetsubnetsModel.POST_SetSubnetsQuery,
    headers: ActionSetsubnetsModel.POST_SetSubnetsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer or Network Load Balancer. The specified subnets replace the previously enabled subnets.</p> <p>When you specify subnets for a Network Load Balancer, you must include all subnets that were enabled previously, with their existing configurations, plus any additional subnets.</p>',
      operationId: 'POST_SetSubnets',
    },
  })
