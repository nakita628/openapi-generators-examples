import { Hono } from 'hono'
import { getCreateDiffHTMLHandler, postCreateDiffHTMLHandler } from '../routes'

export const createDiffHtmlHandler = new Hono()
  .get(
    '/createDiffHTML',
    getCreateDiffHTMLHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/createDiffHTML',
    postCreateDiffHTMLHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
