import { Hono } from 'hono'
import { postDescribeDevicePolicyConfigurationHandler } from '../routes'

export const describeDevicePolicyConfigurationHandler = new Hono().post(
  '/describeDevicePolicyConfiguration',
  postDescribeDevicePolicyConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
