import { Hono } from 'hono'
import { getSegmentsAccountsHandler, getSegmentsUsersHandler } from '../routes'

export const segmentsHandler = new Hono()
  .get(
    '/segments/accounts',
    getSegmentsAccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/segments/users',
    getSegmentsUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
