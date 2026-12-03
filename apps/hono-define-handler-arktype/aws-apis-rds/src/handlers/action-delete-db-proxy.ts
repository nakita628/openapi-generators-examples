import { Hono } from 'hono'
import { getActionDeleteDBProxyHandler, postActionDeleteDBProxyHandler } from '../routes'

export const actionDeleteDbProxyHandler = new Hono()
  .get(
    '/#Action=DeleteDBProxy',
    getActionDeleteDBProxyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBProxy',
    postActionDeleteDBProxyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
