import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ClusterNotFoundExceptionSchema,
  DescribeContainerInstancesResponseSchema,
  DescribeContainerInstancesRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DescribeContainerInstancesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeContainerInstances',
    describeRoute({
      operationId: 'DescribeContainerInstances',
      description:
        'Describes one or more container instances. Returns metadata about each container instance requested.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeContainerInstancesResponseSchema) },
          },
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
        '483': {
          description: 'ClusterNotFoundException',
          content: { 'application/json': { schema: resolver(ClusterNotFoundExceptionSchema) } },
        },
      },
    }),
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
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DescribeContainerInstances'",
      }),
    ),
    validator('json', DescribeContainerInstancesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
