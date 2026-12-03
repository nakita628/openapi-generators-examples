import { Hono } from 'hono'
import { getVarzHandler, getVarzSettingHandler } from '../routes'

export const varzHandler = new Hono()
  .get(
    '/varz',
    getVarzHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/varz/setting',
    getVarzSettingHandler(async (c) => { throw new Error('Not implemented') }),
  )
