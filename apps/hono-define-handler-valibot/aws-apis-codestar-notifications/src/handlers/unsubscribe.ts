import { Hono } from 'hono'
import { postUnsubscribeHandler } from '../routes'

export const unsubscribeHandler = new Hono().post(
  '/unsubscribe',
  postUnsubscribeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
