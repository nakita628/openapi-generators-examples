import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceListClustersHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceListClustersHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters',
  postXAmzTargetAWSIESnowballJobManagementServiceListClustersHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
