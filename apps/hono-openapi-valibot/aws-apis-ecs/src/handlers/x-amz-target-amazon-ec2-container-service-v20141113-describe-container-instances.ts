import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AmazonEC2ContainerServiceV20141113.DescribeContainerInstances'),
      }),
    ),
    validator('json', DescribeContainerInstancesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
