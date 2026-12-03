import { Hono } from 'hono'
import { postCanariesHandler, postCanariesLastRunHandler } from '../routes'

export const canariesHandler = new Hono()
  .post(
    '/canaries',
    postCanariesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/canaries/last-run',
    postCanariesLastRunHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
