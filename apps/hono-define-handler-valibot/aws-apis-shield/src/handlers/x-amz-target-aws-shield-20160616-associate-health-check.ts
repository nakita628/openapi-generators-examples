import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616AssociateHealthCheckHandler } from '../routes'

export const xAmzTargetAwsShield20160616AssociateHealthCheckHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck',
  postXAmzTargetAWSShield20160616AssociateHealthCheckHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
