import { Hono } from 'hono'
import {
  getActionRegisterDBProxyTargetsHandler,
  postActionRegisterDBProxyTargetsHandler,
} from '../routes'

export const actionRegisterDbProxyTargetsHandler = new Hono()
  .get(
    '/#Action=RegisterDBProxyTargets',
    getActionRegisterDBProxyTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RegisterDBProxyTargets',
    postActionRegisterDBProxyTargetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
