import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  DescribePatchBaselinesResultSchema,
  DescribePatchBaselinesRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribePatchBaselinesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribePatchBaselines',
  describeRoute({
    operationId: 'DescribePatchBaselines',
    description: 'Lists the patch baselines in your Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribePatchBaselinesResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.DescribePatchBaselines'),
    }),
  ),
  validator('json', DescribePatchBaselinesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
