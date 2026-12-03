import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101QueryHandler } from '../routes'

export const xAmzTargetTimestream20181101QueryHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.Query',
  postXAmzTargetTimestream20181101QueryHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
