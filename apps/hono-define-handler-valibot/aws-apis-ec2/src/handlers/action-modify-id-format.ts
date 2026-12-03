import { Hono } from 'hono'
import { getActionModifyIdFormatHandler, postActionModifyIdFormatHandler } from '../routes'

export const actionModifyIdFormatHandler = new Hono()
  .get(
    '/#Action=ModifyIdFormat',
    getActionModifyIdFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyIdFormat',
    postActionModifyIdFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
