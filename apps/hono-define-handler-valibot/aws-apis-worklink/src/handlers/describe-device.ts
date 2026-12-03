import { Hono } from 'hono'
import { postDescribeDeviceHandler } from '../routes'

export const describeDeviceHandler = new Hono().post(
  '/describeDevice',
  postDescribeDeviceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
