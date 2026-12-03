import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101DeleteTableHandler } from '../routes'

export const xAmzTargetTimestream20181101DeleteTableHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.DeleteTable',
  postXAmzTargetTimestream20181101DeleteTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
