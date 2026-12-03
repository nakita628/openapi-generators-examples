import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidClusterStateFaultSchema,
  InsufficientClusterCapacityFaultSchema,
  NodeQuotaForClusterExceededFaultSchema,
  NodeQuotaForCustomerExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ClusterNotFoundFaultSchema,
  IncreaseReplicationFactorResponseSchema,
  IncreaseReplicationFactorRequestSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3IncreaseReplicationFactorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor',
  describeRoute({
    operationId: 'IncreaseReplicationFactor',
    description: 'Adds one or more nodes to a DAX cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(IncreaseReplicationFactorResponseSchema) },
        },
      },
      '480': {
        description: 'ClusterNotFoundFault',
        content: { 'application/json': { schema: resolver(ClusterNotFoundFaultSchema) } },
      },
      '481': {
        description: 'InvalidClusterStateFault',
        content: { 'application/json': { schema: resolver(InvalidClusterStateFaultSchema) } },
      },
      '482': {
        description: 'InsufficientClusterCapacityFault',
        content: {
          'application/json': { schema: resolver(InsufficientClusterCapacityFaultSchema) },
        },
      },
      '483': {
        description: 'InvalidVPCNetworkStateFault',
        content: { 'application/json': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
      },
      '484': {
        description: 'NodeQuotaForClusterExceededFault',
        content: {
          'application/json': { schema: resolver(NodeQuotaForClusterExceededFaultSchema) },
        },
      },
      '485': {
        description: 'NodeQuotaForCustomerExceededFault',
        content: {
          'application/json': { schema: resolver(NodeQuotaForCustomerExceededFaultSchema) },
        },
      },
      '486': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: { 'application/json': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
      },
      '487': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '488': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDAXV3.IncreaseReplicationFactor'),
    }),
  ),
  validator('json', IncreaseReplicationFactorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
