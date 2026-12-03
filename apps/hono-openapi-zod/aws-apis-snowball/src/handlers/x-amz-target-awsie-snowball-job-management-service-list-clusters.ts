import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidNextTokenExceptionSchema,
  ListClustersResultSchema,
  ListClustersRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceListClustersHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters',
  describeRoute({
    operationId: 'ListClusters',
    description:
      "Returns an array of <code>ClusterListEntry</code> objects of the specified length. Each <code>ClusterListEntry</code> object contains a cluster's state, a cluster's ID, and other important status information.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListClustersResultSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.ListClusters'),
    }),
  ),
  validator('json', ListClustersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
