import { Hono } from 'hono'
import { getActionModifyDBProxyHandler, postActionModifyDBProxyHandler } from '../routes'

export const actionModifyDbProxyHandler = new Hono()
  .get(
    '/#Action=ModifyDBProxy',
    getActionModifyDBProxyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDBProxy',
    postActionModifyDBProxyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
