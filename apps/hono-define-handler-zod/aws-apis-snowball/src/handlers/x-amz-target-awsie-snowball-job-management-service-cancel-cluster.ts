import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceCancelClusterHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceCancelClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster',
  postXAmzTargetAWSIESnowballJobManagementServiceCancelClusterHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
