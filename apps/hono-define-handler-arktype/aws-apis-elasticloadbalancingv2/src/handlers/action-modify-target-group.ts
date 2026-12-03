import { Hono } from 'hono'
import { getActionModifyTargetGroupHandler, postActionModifyTargetGroupHandler } from '../routes'

export const actionModifyTargetGroupHandler = new Hono()
  .get(
    '/#Action=ModifyTargetGroup',
    getActionModifyTargetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyTargetGroup',
    postActionModifyTargetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
