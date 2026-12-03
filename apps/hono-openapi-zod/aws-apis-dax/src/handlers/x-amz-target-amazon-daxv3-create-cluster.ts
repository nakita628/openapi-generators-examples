import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateClusterResponseSchema,
  CreateClusterRequestSchema,
  ClusterAlreadyExistsFaultSchema,
  InvalidClusterStateFaultSchema,
  InsufficientClusterCapacityFaultSchema,
  SubnetGroupNotFoundFaultSchema,
  InvalidParameterGroupStateFaultSchema,
  ParameterGroupNotFoundFaultSchema,
  ClusterQuotaForCustomerExceededFaultSchema,
  NodeQuotaForClusterExceededFaultSchema,
  NodeQuotaForCustomerExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  TagQuotaPerResourceExceededSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3CreateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.CreateCluster',
  describeRoute({
    operationId: 'CreateCluster',
    description:
      'Creates a DAX cluster. All nodes in the cluster run the same DAX caching software.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateClusterResponseSchema) } },
      },
      '480': {
        description: 'ClusterAlreadyExistsFault',
        content: { 'application/json': { schema: resolver(ClusterAlreadyExistsFaultSchema) } },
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
        description: 'SubnetGroupNotFoundFault',
        content: { 'application/json': { schema: resolver(SubnetGroupNotFoundFaultSchema) } },
      },
      '484': {
        description: 'InvalidParameterGroupStateFault',
        content: {
          'application/json': { schema: resolver(InvalidParameterGroupStateFaultSchema) },
        },
      },
      '485': {
        description: 'ParameterGroupNotFoundFault',
        content: { 'application/json': { schema: resolver(ParameterGroupNotFoundFaultSchema) } },
      },
      '486': {
        description: 'ClusterQuotaForCustomerExceededFault',
        content: {
          'application/json': { schema: resolver(ClusterQuotaForCustomerExceededFaultSchema) },
        },
      },
      '487': {
        description: 'NodeQuotaForClusterExceededFault',
        content: {
          'application/json': { schema: resolver(NodeQuotaForClusterExceededFaultSchema) },
        },
      },
      '488': {
        description: 'NodeQuotaForCustomerExceededFault',
        content: {
          'application/json': { schema: resolver(NodeQuotaForCustomerExceededFaultSchema) },
        },
      },
      '489': {
        description: 'InvalidVPCNetworkStateFault',
        content: { 'application/json': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
      },
      '490': {
        description: 'TagQuotaPerResourceExceeded',
        content: { 'application/json': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
      },
      '491': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: { 'application/json': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
      },
      '492': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '493': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
      },
      '494': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonDAXV3.CreateCluster'),
    }),
  ),
  validator('json', CreateClusterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
