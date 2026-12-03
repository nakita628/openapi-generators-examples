import { Elysia } from 'elysia'
import {
  DescribeDRTAccessRequestSchema,
  DescribeDRTAccessResponseSchema,
  InternalErrorExceptionSchema,
  LogBucketSchema,
  LogBucketListSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DescribedrtaccessModel } from './model'

export const xAmzTargetAwsshield20160616Describedrtaccess = new Elysia()
  .model({
    DescribeDRTAccessRequest: DescribeDRTAccessRequestSchema,
    DescribeDRTAccessResponse: DescribeDRTAccessResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    LogBucket: LogBucketSchema,
    LogBucketList: LogBucketListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.DescribeDRTAccess', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616DescribedrtaccessModel.DescribeDRTAccessHeaders,
    body: 'DescribeDRTAccessRequest',
    response: {
      200: 'DescribeDRTAccessResponse',
      480: 'InternalErrorException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns the current role and list of Amazon S3 log buckets used by the Shield Response Team (SRT) to access your Amazon Web Services account while assisting with attack mitigation.',
      operationId: 'DescribeDRTAccess',
    },
  })
