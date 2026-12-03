import { Hono } from 'hono'
import { getHardwareHandler } from '../routes'

export const hardwareHandler = new Hono().get(
  '/hardware',
  getHardwareHandler(async (c) => { throw new Error('Not implemented') }),
)
