import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  DescribeActivationsResultSchema,
  DescribeActivationsRequestSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeActivationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeActivations',
  describeRoute({
    operationId: 'DescribeActivations',
    description:
      'Describes details about the activation, such as the date and time the activation was created, its expiration date, the Identity and Access Management (IAM) role assigned to the managed nodes in the activation, and the number of nodes registered by using this activation.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeActivationsResultSchema) } },
      },
      '480': {
        description: 'InvalidFilter',
        content: { 'application/json': { schema: resolver(InvalidFilterSchema) } },
      },
      '481': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.DescribeActivations'),
    }),
  ),
  validator('json', DescribeActivationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
