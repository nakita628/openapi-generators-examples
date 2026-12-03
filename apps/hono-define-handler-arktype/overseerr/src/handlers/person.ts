import { Hono } from 'hono'
import { getPersonPersonIdHandler, getPersonPersonIdCombinedCreditsHandler } from '../routes'

export const personHandler = new Hono()
  .get(
    '/person/:personId',
    getPersonPersonIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/person/:personId/combined_credits',
    getPersonPersonIdCombinedCreditsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
