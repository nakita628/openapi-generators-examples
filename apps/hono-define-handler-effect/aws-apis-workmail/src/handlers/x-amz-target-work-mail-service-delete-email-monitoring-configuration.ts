import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration',
  postXAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
