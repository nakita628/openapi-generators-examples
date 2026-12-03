import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDAXV3.IncreaseReplicationFactor'),
    }),
  ),
  validator('json', IncreaseReplicationFactorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
