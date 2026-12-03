import { Hono } from 'hono'
import {
  getActionModifyTargetGroupAttributesHandler,
  postActionModifyTargetGroupAttributesHandler,
} from '../routes'

export const actionModifyTargetGroupAttributesHandler = new Hono()
  .get(
    '/#Action=ModifyTargetGroupAttributes',
    getActionModifyTargetGroupAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyTargetGroupAttributes',
    postActionModifyTargetGroupAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
