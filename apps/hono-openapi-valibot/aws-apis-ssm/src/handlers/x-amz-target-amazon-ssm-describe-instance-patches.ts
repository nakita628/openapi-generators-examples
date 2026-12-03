import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonSSM.DescribeInstancePatches'),
    }),
  ),
  validator('json', DescribeInstancePatchesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
