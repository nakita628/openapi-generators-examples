import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LimitExceededExceptionSchema,
  DescribeLimitsOutputSchema,
  DescribeLimitsInputSchema,
} from '../components'

export const xAmzTargetKinesis20131202DescribeLimitsHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DescribeLimits',
  describeRoute({
    operationId: 'DescribeLimits',
    description:
      '<p>Describes the shard limits and usage for the account.</p> <p>If you update your account limits, the old limits might be returned for a few minutes.</p> <p>This operation has a limit of one transaction per second per account.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeLimitsOutputSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('Kinesis_20131202.DescribeLimits'),
    }),
  ),
  validator('json', DescribeLimitsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
