import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616ListProtectionsHandler } from '../routes'

export const xAmzTargetAwsShield20160616ListProtectionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.ListProtections',
  postXAmzTargetAWSShield20160616ListProtectionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
