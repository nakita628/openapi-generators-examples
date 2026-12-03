import { Hono } from 'hono'
import { getClassificationsHandler, getClassificationsIdHandler } from '../routes'

export const classificationsHandler = new Hono()
  .get(
    '/classifications',
    getClassificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classifications/:id',
    getClassificationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
