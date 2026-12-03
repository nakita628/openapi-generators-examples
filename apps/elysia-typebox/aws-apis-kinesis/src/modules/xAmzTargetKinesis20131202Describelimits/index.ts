import { Elysia } from 'elysia'
import {
  DescribeLimitsInputSchema,
  DescribeLimitsOutputSchema,
  LimitExceededExceptionSchema,
  OnDemandStreamCountLimitObjectSchema,
  OnDemandStreamCountObjectSchema,
  ShardCountObjectSchema,
} from '../../components/schemas'
import { XAmzTargetKinesis20131202DescribelimitsModel } from './model'

export const xAmzTargetKinesis20131202Describelimits = new Elysia()
  .model({
    DescribeLimitsInput: DescribeLimitsInputSchema,
    DescribeLimitsOutput: DescribeLimitsOutputSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    OnDemandStreamCountLimitObject: OnDemandStreamCountLimitObjectSchema,
    OnDemandStreamCountObject: OnDemandStreamCountObjectSchema,
    ShardCountObject: ShardCountObjectSchema,
  })
  .post('/#X-Amz-Target=Kinesis_20131202.DescribeLimits', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetKinesis20131202DescribelimitsModel.DescribeLimitsHeaders,
    body: 'DescribeLimitsInput',
    response: { 200: 'DescribeLimitsOutput', 480: 'LimitExceededException' },
    detail: {
      tags: [],
      description:
        '<p>Describes the shard limits and usage for the account.</p> <p>If you update your account limits, the old limits might be returned for a few minutes.</p> <p>This operation has a limit of one transaction per second per account.</p>',
      operationId: 'DescribeLimits',
    },
  })
