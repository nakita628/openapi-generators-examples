import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  KMSRequestFailedExceptionSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  InvalidInputCombinationExceptionSchema,
  Ec2RequestFailedExceptionSchema,
  UpdateClusterResultSchema,
  UpdateClusterRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster',
  describeRoute({
    operationId: 'UpdateCluster',
    description:
      "While a cluster's <code>ClusterState</code> value is in the <code>AwaitingQuorum</code> state, you can update some of the information associated with a cluster. Once the cluster changes to a different job state, usually 60 minutes after the cluster being created, this action is no longer available.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateClusterResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceException',
        content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidJobStateException',
        content: { 'application/json': { schema: resolver(InvalidJobStateExceptionSchema) } },
      },
      '482': {
        description: 'KMSRequestFailedException',
        content: { 'application/json': { schema: resolver(KMSRequestFailedExceptionSchema) } },
      },
      '483': {
        description: 'InvalidInputCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidInputCombinationExceptionSchema) },
        },
      },
      '484': {
        description: 'Ec2RequestFailedException',
        content: { 'application/json': { schema: resolver(Ec2RequestFailedExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.UpdateCluster'),
    }),
  ),
  validator('json', UpdateClusterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
