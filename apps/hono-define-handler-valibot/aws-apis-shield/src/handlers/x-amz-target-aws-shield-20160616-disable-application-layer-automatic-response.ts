import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseHandler } from '../routes'

export const xAmzTargetAwsShield20160616DisableApplicationLayerAutomaticResponseHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse',
    postXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponseHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
