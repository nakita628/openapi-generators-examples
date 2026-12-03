import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  DescribeCapacityProvidersResponseSchema,
  DescribeCapacityProvidersRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DescribeCapacityProvidersHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeCapacityProviders',
    describeRoute({
      operationId: 'DescribeCapacityProviders',
      description: 'Describes one or more of your capacity providers.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeCapacityProvidersResponseSchema) },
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
        'x-amz-target': v.literal('AmazonEC2ContainerServiceV20141113.DescribeCapacityProviders'),
      }),
    ),
    validator('json', DescribeCapacityProvidersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
