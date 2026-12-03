import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  DescribeInstancePatchesResultSchema,
  DescribeInstancePatchesRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeInstancePatchesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstancePatches',
  describeRoute({
    operationId: 'DescribeInstancePatches',
    description:
      'Retrieves information about the patches on the specified managed node and their state relative to the patch baseline being used for the node.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeInstancePatchesResultSchema) } },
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
        description: 'InvalidFilter',
        content: { 'application/json': { schema: resolver(InvalidFilterSchema) } },
      },
      '483': {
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
      'x-amz-target': z.literal('AmazonSSM.DescribeInstancePatches'),
    }),
  ),
  validator('json', DescribeInstancePatchesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
