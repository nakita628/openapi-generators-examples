import { Hono } from 'hono'
import {
  getMempoolHandler,
  getMempoolHashHandler,
  getMempoolAddressesAddressHandler,
} from '../routes'

export const mempoolHandler = new Hono()
  .get(
    '/mempool',
    getMempoolHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mempool/:hash',
    getMempoolHashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mempool/addresses/:address',
    getMempoolAddressesAddressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
