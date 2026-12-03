import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeDataRepositoryTasksRequestSchema } from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeDataRepositoryTasksHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeDataRepositoryTasks',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AWSSimbaAPIService_v20180301.DescribeDataRepositoryTasks'),
      }),
    ),
    sValidator('json', DescribeDataRepositoryTasksRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
