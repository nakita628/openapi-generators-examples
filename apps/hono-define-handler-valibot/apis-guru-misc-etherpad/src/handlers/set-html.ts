import { Hono } from 'hono'
import { getSetHTMLHandler, postSetHTMLHandler } from '../routes'

export const setHtmlHandler = new Hono()
  .get(
    '/setHTML',
    getSetHTMLHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setHTML',
    postSetHTMLHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
