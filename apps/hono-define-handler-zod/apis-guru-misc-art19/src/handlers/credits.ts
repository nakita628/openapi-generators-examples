import { Hono } from 'hono'
import { getCreditsHandler, getCreditsIdHandler } from '../routes'

export const creditsHandler = new Hono()
  .get(
    '/credits',
    getCreditsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/credits/:id',
    getCreditsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
