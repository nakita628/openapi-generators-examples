import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidClusterStateFaultSchema,
  InvalidParameterGroupStateFaultSchema,
  ParameterGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ClusterNotFoundFaultSchema,
  UpdateClusterResponseSchema,
  UpdateClusterRequestSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3UpdateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.UpdateCluster',
  describeRoute({
    operationId: 'UpdateCluster',
    description:
      'Modifies the settings for a DAX cluster. You can use this action to change one or more cluster configuration parameters by specifying the parameters and the new values.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateClusterResponseSchema) } },
      },
      '480': {
        description: 'InvalidClusterStateFault',
        content: { 'application/json': { schema: resolver(InvalidClusterStateFaultSchema) } },
      },
      '481': {
        description: 'ClusterNotFoundFault',
        content: { 'application/json': { schema: resolver(ClusterNotFoundFaultSchema) } },
      },
      '482': {
        description: 'InvalidParameterGroupStateFault',
        content: {
          'application/json': { schema: resolver(InvalidParameterGroupStateFaultSchema) },
        },
      },
      '483': {
        description: 'ParameterGroupNotFoundFault',
        content: { 'application/json': { schema: resolver(ParameterGroupNotFoundFaultSchema) } },
      },
      '484': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: { 'application/json': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
      },
      '485': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '486': {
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
      'x-amz-target': z.literal('AmazonDAXV3.UpdateCluster'),
    }),
  ),
  validator('json', UpdateClusterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
