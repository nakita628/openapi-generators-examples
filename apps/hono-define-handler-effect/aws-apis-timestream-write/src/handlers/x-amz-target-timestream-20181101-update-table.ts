import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101UpdateTableHandler } from '../routes'

export const xAmzTargetTimestream20181101UpdateTableHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.UpdateTable',
  postXAmzTargetTimestream20181101UpdateTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
