import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301UpdateVolumeHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateVolumeHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateVolume',
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateVolumeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
