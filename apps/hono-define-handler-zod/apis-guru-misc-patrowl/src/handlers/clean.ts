import { Hono } from 'hono'
import { getCleanHandler, getCleanScanIdHandler } from '../routes'

export const cleanHandler = new Hono()
  .get(
    '/clean',
    getCleanHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clean/:scanId',
    getCleanScanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
