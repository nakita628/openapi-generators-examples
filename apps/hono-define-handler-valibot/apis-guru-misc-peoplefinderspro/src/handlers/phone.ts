import { Hono } from 'hono'
import { postPhoneEnrichHandler } from '../routes'

export const phoneHandler = new Hono().post(
  '/phone/enrich',
  postPhoneEnrichHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
