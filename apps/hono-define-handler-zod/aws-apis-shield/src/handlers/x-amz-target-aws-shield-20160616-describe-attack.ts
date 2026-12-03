import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DescribeAttackHandler } from '../routes'

export const xAmzTargetAwsShield20160616DescribeAttackHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeAttack',
  postXAmzTargetAWSShield20160616DescribeAttackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
