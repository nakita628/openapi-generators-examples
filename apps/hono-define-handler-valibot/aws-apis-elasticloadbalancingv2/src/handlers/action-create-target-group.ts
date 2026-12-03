import { Hono } from 'hono'
import { getActionCreateTargetGroupHandler, postActionCreateTargetGroupHandler } from '../routes'

export const actionCreateTargetGroupHandler = new Hono()
  .get(
    '/#Action=CreateTargetGroup',
    getActionCreateTargetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTargetGroup',
    postActionCreateTargetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
