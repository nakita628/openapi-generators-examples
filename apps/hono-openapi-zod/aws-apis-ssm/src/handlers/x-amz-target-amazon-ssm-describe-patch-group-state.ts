import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  InvalidNextTokenSchema,
  DescribePatchGroupStateResultSchema,
  DescribePatchGroupStateRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribePatchGroupStateHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribePatchGroupState',
  describeRoute({
    operationId: 'DescribePatchGroupState',
    description:
      'Returns high-level aggregated patch compliance state information for a patch group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribePatchGroupStateResultSchema) } },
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
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.DescribePatchGroupState'),
    }),
  ),
  validator('json', DescribePatchGroupStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
