import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.DescribePatchGroupState'),
    }),
  ),
  validator('json', DescribePatchGroupStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
