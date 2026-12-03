import { Hono } from 'hono'
import { postCardDetailsHandler } from '../routes'

export const cardDetailsHandler = new Hono().post(
  '/cardDetails',
  postCardDetailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
