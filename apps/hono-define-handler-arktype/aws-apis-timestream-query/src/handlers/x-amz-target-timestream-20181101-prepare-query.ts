import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101PrepareQueryHandler } from '../routes'

export const xAmzTargetTimestream20181101PrepareQueryHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.PrepareQuery',
  postXAmzTargetTimestream20181101PrepareQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
