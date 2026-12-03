import { Hono } from 'hono'
import { postXAmzTargetWorkMailServicePutEmailMonitoringConfigurationHandler } from '../routes'

export const xAmzTargetWorkMailServicePutEmailMonitoringConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration',
  postXAmzTargetWorkMailServicePutEmailMonitoringConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
