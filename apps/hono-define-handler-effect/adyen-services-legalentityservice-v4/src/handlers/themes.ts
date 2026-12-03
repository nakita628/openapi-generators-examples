import { Hono } from 'hono'
import { getThemesHandler, getThemesIdHandler } from '../routes'

export const themesHandler = new Hono()
  .get(
    '/themes',
    getThemesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/themes/:id',
    getThemesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
