import { Hono } from 'hono'
import { postContactEnrichHandler } from '../routes'

export const contactHandler = new Hono().post(
  '/contact/enrich',
  postContactEnrichHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
