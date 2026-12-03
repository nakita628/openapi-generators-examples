import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ListClustersResponseSchema,
  ListClustersRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListClustersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListClusters',
  describeRoute({
    operationId: 'ListClusters',
    description: 'Returns a list of existing clusters.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListClustersResponseSchema) } },
      },
      '480': {
        description: 'ServerException',
        content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
      },
      '481': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListClusters'",
    }),
  ),
  validator('json', ListClustersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
