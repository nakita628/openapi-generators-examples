import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceListLogPatternsHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceListLogPatternsHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns',
  postXAmzTargetEC2WindowsBarleyServiceListLogPatternsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
