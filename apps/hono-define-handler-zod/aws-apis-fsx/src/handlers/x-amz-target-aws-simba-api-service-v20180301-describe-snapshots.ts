import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshotsHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeSnapshots',
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshotsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
