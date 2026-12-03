import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101DescribeExportConfigurationsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations',
    postXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
