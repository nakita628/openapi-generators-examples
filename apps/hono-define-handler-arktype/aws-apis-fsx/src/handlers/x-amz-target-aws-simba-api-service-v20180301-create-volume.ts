import { Hono } from 'hono'
import { postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeHandler } from '../routes'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateVolumeHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateVolume',
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
