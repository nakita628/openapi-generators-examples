import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSIESnowballJobManagementService.ListClusters'",
    }),
  ),
  validator('json', ListClustersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
