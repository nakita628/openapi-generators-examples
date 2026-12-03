import { Hono } from 'hono'
import { getSlackHandler, postSlackHandler } from '../routes'

export const slackHandler = new Hono()
  .get(
    '/slack',
    getSlackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/slack',
    postSlackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
