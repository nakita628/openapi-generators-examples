import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  DescribeInstancePatchStatesResultSchema,
  DescribeInstancePatchStatesRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeInstancePatchStatesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates',
  describeRoute({
    operationId: 'DescribeInstancePatchStates',
    description: 'Retrieves the high-level patch state of one or more managed nodes.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeInstancePatchStatesResultSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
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
      'x-amz-target': z.literal('AmazonSSM.DescribeInstancePatchStates'),
    }),
  ),
  validator('json', DescribeInstancePatchStatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
