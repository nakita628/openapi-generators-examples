import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DisassociateHealthCheckHandler } from '../routes'

export const xAmzTargetAwsShield20160616DisassociateHealthCheckHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck',
  postXAmzTargetAWSShield20160616DisassociateHealthCheckHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
