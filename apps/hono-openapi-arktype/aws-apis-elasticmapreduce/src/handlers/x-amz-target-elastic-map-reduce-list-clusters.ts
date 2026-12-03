import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListClustersOutputSchema,
  ListClustersInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceListClustersHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListClusters',
  describeRoute({
    operationId: 'ListClusters',
    description:
      'Provides the status of all clusters visible to this Amazon Web Services account. Allows you to filter the list of clusters based on certain criteria; for example, filtering by cluster creation date and time or by status. This call returns a maximum of 50 clusters in unsorted order per call, but returns a marker to track the paging of the cluster list across multiple ListClusters calls.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListClustersOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'Marker?': 'string' })),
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
      'x-amz-target': "'ElasticMapReduce.ListClusters'",
    }),
  ),
  validator('json', ListClustersInputSchema),
  (c) => { throw new Error('Not implemented') },
)
