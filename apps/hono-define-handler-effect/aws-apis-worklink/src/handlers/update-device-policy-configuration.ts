import { Hono } from 'hono'
import { postUpdateDevicePolicyConfigurationHandler } from '../routes'

export const updateDevicePolicyConfigurationHandler = new Hono().post(
  '/updateDevicePolicyConfiguration',
  postUpdateDevicePolicyConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
