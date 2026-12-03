import { Hono } from 'hono'
import {
  getActionDeregisterDBProxyTargetsHandler,
  postActionDeregisterDBProxyTargetsHandler,
} from '../routes'

export const actionDeregisterDbProxyTargetsHandler = new Hono()
  .get(
    '/#Action=DeregisterDBProxyTargets',
    getActionDeregisterDBProxyTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeregisterDBProxyTargets',
    postActionDeregisterDBProxyTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
