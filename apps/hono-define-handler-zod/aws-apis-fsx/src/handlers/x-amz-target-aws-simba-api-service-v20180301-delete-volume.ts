import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301DeleteVolumeHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteVolumeHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteVolume',
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteVolumeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
