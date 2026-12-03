import { Hono } from 'hono'
import { getInfoHandler, getInfoEntryHandler } from '../routes'

export const infoHandler = new Hono()
  .get(
    '/info',
    getInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/:entry',
    getInfoEntryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
