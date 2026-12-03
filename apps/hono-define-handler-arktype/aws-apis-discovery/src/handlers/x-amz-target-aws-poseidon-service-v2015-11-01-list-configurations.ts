import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101ListConfigurationsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101ListConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListConfigurations',
  postXAmzTargetAWSPoseidonServiceV20151101ListConfigurationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
