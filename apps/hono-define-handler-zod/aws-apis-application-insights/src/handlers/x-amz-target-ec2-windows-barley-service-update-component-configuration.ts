import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceUpdateComponentConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration',
  postXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
