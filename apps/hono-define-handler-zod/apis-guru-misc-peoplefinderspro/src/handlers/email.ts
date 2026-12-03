import { Hono } from 'hono'
import { postEmailEnrichHandler } from '../routes'

export const emailHandler = new Hono().post(
  '/email/enrich',
  postEmailEnrichHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
