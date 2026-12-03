import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceDeleteLocationHandler } from '../routes'

export const xAmzTargetFmrsServiceDeleteLocationHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DeleteLocation',
  postXAmzTargetFmrsServiceDeleteLocationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
