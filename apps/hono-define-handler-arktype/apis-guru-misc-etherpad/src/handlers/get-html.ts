import { Hono } from 'hono'
import { getGetHTMLHandler, postGetHTMLHandler } from '../routes'

export const getHtmlHandler = new Hono()
  .get(
    '/getHTML',
    getGetHTMLHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getHTML',
    postGetHTMLHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
