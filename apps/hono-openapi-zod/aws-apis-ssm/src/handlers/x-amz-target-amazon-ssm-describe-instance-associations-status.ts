import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  InvalidNextTokenSchema,
  DescribeInstanceAssociationsStatusResultSchema,
  DescribeInstanceAssociationsStatusRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeInstanceAssociationsStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
  describeRoute({
    operationId: 'DescribeInstanceAssociationsStatus',
    description: 'The status of the associations for the managed node(s).',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeInstanceAssociationsStatusResultSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
      },
      '482': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.DescribeInstanceAssociationsStatus'),
    }),
  ),
  validator('json', DescribeInstanceAssociationsStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
