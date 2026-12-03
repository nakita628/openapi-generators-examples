import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceListTaskExecutionsHandler } from '../routes'

export const xAmzTargetFmrsServiceListTaskExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.ListTaskExecutions',
  postXAmzTargetFmrsServiceListTaskExecutionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
