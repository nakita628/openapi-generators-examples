import { Hono } from 'hono'
import { getActionModifyOptionGroupHandler, postActionModifyOptionGroupHandler } from '../routes'

export const actionModifyOptionGroupHandler = new Hono()
  .get(
    '/#Action=ModifyOptionGroup',
    getActionModifyOptionGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyOptionGroup',
    postActionModifyOptionGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
