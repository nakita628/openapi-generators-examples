import { Hono } from 'hono'
import { getPeopleHandler, getPeopleIdHandler } from '../routes'

export const peopleHandler = new Hono()
  .get(
    '/people',
    getPeopleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id',
    getPeopleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
