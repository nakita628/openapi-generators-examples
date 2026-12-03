import { Hono } from 'hono'
import { getActionSubscribeHandler, postActionSubscribeHandler } from '../routes'

export const actionSubscribeHandler = new Hono()
  .get(
    '/#Action=Subscribe',
    getActionSubscribeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=Subscribe',
    postActionSubscribeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
