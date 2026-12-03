import { Hono } from 'hono'
import { postXAmzTargetTimestream20181101CreateTableHandler } from '../routes'

export const xAmzTargetTimestream20181101CreateTableHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.CreateTable',
  postXAmzTargetTimestream20181101CreateTableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
