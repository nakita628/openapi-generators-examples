import { Hono } from 'hono'
import { getActionDeleteWarmPoolHandler, postActionDeleteWarmPoolHandler } from '../routes'

export const actionDeleteWarmPoolHandler = new Hono()
  .get(
    '/#Action=DeleteWarmPool',
    getActionDeleteWarmPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteWarmPool',
    postActionDeleteWarmPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
