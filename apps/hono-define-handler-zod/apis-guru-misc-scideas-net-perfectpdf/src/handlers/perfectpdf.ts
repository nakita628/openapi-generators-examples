import { Hono } from 'hono'
import { postPerfectpdfApiHandler } from '../routes'

export const perfectpdfHandler = new Hono().post(
  '/perfectpdf/api',
  postPerfectpdfApiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
