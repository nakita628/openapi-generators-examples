import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseHandler } from '../routes'

export const xAmzTargetAwsShield20160616UpdateApplicationLayerAutomaticResponseHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShield_20160616.UpdateApplicationLayerAutomaticResponse',
    postXAmzTargetAWSShield20160616UpdateApplicationLayerAutomaticResponseHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
