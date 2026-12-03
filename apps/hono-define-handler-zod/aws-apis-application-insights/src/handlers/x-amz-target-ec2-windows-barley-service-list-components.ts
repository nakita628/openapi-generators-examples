import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceListComponentsHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceListComponentsHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.ListComponents',
  postXAmzTargetEC2WindowsBarleyServiceListComponentsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
