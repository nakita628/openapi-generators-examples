import { Hono } from 'hono'
import { postXAmzTargetBaldrApiServiceListTagsHandler } from '../routes'

export const xAmzTargetBaldrApiServiceListTagsHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.ListTags',
  postXAmzTargetBaldrApiServiceListTagsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
