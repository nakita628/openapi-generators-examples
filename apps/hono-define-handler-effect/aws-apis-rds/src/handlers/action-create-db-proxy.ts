import { Hono } from 'hono'
import { getActionCreateDBProxyHandler, postActionCreateDBProxyHandler } from '../routes'

export const actionCreateDbProxyHandler = new Hono()
  .get(
    '/#Action=CreateDBProxy',
    getActionCreateDBProxyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateDBProxy',
    postActionCreateDBProxyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
