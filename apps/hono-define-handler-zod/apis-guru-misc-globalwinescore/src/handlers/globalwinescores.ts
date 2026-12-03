import { Hono } from 'hono'
import { getGlobalwinescoresIndexHandler, getGlobalwinescoresLatestIndexHandler } from '../routes'

export const globalwinescoresHandler = new Hono()
  .get(
    '/globalwinescores/',
    getGlobalwinescoresIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/globalwinescores/latest/',
    getGlobalwinescoresLatestIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
