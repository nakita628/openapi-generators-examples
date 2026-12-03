import { Hono } from 'hono'
import { postChromeHtmlHandler, getChromeUrlHandler, postChromeUrlHandler } from '../routes'

export const chromeHandler = new Hono()
  .post(
    '/chrome/html',
    postChromeHtmlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chrome/url',
    getChromeUrlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chrome/url',
    postChromeUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
