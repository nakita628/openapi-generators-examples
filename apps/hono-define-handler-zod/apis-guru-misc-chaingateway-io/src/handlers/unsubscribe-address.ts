import { Hono } from 'hono'
import { postUnsubscribeAddressHandler } from '../routes'

export const unsubscribeAddressHandler = new Hono().post(
  '/unsubscribeAddress',
  postUnsubscribeAddressHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
