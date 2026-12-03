import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  DescribeAvailablePatchesResultSchema,
  DescribeAvailablePatchesRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeAvailablePatchesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAvailablePatches',
  describeRoute({
    operationId: 'DescribeAvailablePatches',
    description: 'Lists all patches eligible to be included in a patch baseline.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAvailablePatchesResultSchema) } },
      },
      '480': {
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
      'x-amz-target': z.literal('AmazonSSM.DescribeAvailablePatches'),
    }),
  ),
  validator('json', DescribeAvailablePatchesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
