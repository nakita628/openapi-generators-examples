import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616ListAttacksHandler } from '../routes'

export const xAmzTargetAwsShield20160616ListAttacksHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.ListAttacks',
  postXAmzTargetAWSShield20160616ListAttacksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
