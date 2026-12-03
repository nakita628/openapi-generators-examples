import { Hono } from 'hono'
import { getStatusHandler, getStatusScanIdHandler } from '../routes'

export const statusHandler = new Hono()
  .get(
    '/status',
    getStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status/:scanId',
    getStatusScanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
