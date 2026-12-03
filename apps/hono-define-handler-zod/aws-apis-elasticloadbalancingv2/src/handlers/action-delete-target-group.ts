import { Hono } from 'hono'
import { getActionDeleteTargetGroupHandler, postActionDeleteTargetGroupHandler } from '../routes'

export const actionDeleteTargetGroupHandler = new Hono()
  .get(
    '/#Action=DeleteTargetGroup',
    getActionDeleteTargetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTargetGroup',
    postActionDeleteTargetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
