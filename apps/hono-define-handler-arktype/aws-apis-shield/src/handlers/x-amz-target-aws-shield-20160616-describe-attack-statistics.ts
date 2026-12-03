import { Hono } from 'hono'
import { postXAmzTargetAWSShield20160616DescribeAttackStatisticsHandler } from '../routes'

export const xAmzTargetAwsShield20160616DescribeAttackStatisticsHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeAttackStatistics',
  postXAmzTargetAWSShield20160616DescribeAttackStatisticsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
