import { Hono } from 'hono'
import { getDeviceDeviceArnHandler } from '../routes'

export const deviceHandler = new Hono().get(
  '/device/:deviceArn',
  getDeviceDeviceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
