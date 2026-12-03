import { Hono } from 'hono'
import { putDriverLocationHandler } from '../routes'

export const driverLocationHandler = new Hono().put(
  '/driver-location',
  putDriverLocationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
