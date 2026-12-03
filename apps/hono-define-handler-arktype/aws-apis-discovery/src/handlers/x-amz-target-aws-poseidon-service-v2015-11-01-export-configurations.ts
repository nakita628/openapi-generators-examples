import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101ExportConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations',
  postXAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
