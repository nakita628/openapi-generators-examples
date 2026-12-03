import { Hono } from 'hono'
import { getHpHandler, getHpHpHandler } from '../routes'

export const hpHandler = new Hono()
  .get(
    '/hp',
    getHpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hp/:hp',
    getHpHpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
