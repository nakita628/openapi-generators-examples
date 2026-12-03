import { Hono } from 'hono'
import { getActionCopyOptionGroupHandler, postActionCopyOptionGroupHandler } from '../routes'

export const actionCopyOptionGroupHandler = new Hono()
  .get(
    '/#Action=CopyOptionGroup',
    getActionCopyOptionGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CopyOptionGroup',
    postActionCopyOptionGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
