import { Hono } from 'hono'
import {
  getActionModifyDBProxyTargetGroupHandler,
  postActionModifyDBProxyTargetGroupHandler,
} from '../routes'

export const actionModifyDbProxyTargetGroupHandler = new Hono()
  .get(
    '/#Action=ModifyDBProxyTargetGroup',
    getActionModifyDBProxyTargetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDBProxyTargetGroup',
    postActionModifyDBProxyTargetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
