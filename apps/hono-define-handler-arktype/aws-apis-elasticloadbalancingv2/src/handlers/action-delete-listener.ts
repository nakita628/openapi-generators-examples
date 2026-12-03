import { Hono } from 'hono'
import { getActionDeleteListenerHandler, postActionDeleteListenerHandler } from '../routes'

export const actionDeleteListenerHandler = new Hono()
  .get(
    '/#Action=DeleteListener',
    getActionDeleteListenerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteListener',
    postActionDeleteListenerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
