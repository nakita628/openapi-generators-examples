import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumesHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeVolumesHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeVolumes',
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
