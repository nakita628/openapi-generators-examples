import { Hono } from 'hono'
import { postPayHandler, postPayIndicativeQuoteHandler, postPayFieldsHandler } from '../routes'

export const payHandler = new Hono()
  .post(
    '/pay',
    postPayHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pay/indicative-quote',
    postPayIndicativeQuoteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/pay/fields',
    postPayFieldsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
