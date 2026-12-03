import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101CancelQueryHandler } from '../routes'

export const xAmzTargetTimestream20181101CancelQueryHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.CancelQuery',
  postXAmzTargetTimestream20181101CancelQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
