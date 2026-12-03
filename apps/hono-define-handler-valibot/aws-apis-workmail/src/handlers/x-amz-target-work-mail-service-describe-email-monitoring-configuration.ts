import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationHandler } from '../routes'

export const xAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration',
  postXAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
