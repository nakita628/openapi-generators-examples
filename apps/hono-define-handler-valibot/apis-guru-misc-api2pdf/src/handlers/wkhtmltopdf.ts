import { Hono } from 'hono'
import {
  postWkhtmltopdfHtmlHandler,
  getWkhtmltopdfUrlHandler,
  postWkhtmltopdfUrlHandler,
} from '../routes'

export const wkhtmltopdfHandler = new Hono()
  .post(
    '/wkhtmltopdf/html',
    postWkhtmltopdfHtmlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wkhtmltopdf/url',
    getWkhtmltopdfUrlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wkhtmltopdf/url',
    postWkhtmltopdfUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
