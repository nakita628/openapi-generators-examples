import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101DescribeConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations',
  postXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
