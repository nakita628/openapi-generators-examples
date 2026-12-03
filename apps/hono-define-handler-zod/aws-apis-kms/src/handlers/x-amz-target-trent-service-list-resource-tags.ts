import { Hono } from 'hono'
import { postXAmzTargetTrentServiceListResourceTagsHandler } from '../routes'

export const xAmzTargetTrentServiceListResourceTagsHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ListResourceTags',
  postXAmzTargetTrentServiceListResourceTagsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
