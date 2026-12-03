import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Kinesis_20131202.DescribeLimits'",
    }),
  ),
  validator('json', DescribeLimitsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
