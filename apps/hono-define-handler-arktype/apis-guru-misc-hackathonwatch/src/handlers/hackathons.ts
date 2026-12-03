import { Hono } from 'hono'
import { getHackathonsComingJsonHandler, getHackathonsIdJsonHandler } from '../routes'

export const hackathonsHandler = new Hono()
  .get(
    '/hackathons/coming.json',
    getHackathonsComingJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hackathons/:id.json',
    getHackathonsIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
