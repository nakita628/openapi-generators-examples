import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceListLogPatternSetsHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceListLogPatternSetsHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets',
  postXAmzTargetEC2WindowsBarleyServiceListLogPatternSetsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
