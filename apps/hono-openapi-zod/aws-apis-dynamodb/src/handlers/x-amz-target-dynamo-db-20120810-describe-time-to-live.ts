import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  DescribeTimeToLiveOutputSchema,
  DescribeTimeToLiveInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeTimeToLiveHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive',
  describeRoute({
    operationId: 'DescribeTimeToLive',
    description: 'Gives a description of the Time to Live (TTL) status on the specified table. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeTimeToLiveOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': z.literal('DynamoDB_20120810.DescribeTimeToLive'),
    }),
  ),
  validator('json', DescribeTimeToLiveInputSchema),
  (c) => { throw new Error('Not implemented') },
)
