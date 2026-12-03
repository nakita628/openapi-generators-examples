import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceListConfigurationHistoryHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory',
  postXAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
