import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseHandler } from '../routes'

export const xAmzTargetAwsShield20160616EnableApplicationLayerAutomaticResponseHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse',
    postXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponseHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
