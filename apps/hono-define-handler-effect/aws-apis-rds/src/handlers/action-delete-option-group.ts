import { Hono } from 'hono'
import { getActionDeleteOptionGroupHandler, postActionDeleteOptionGroupHandler } from '../routes'

export const actionDeleteOptionGroupHandler = new Hono()
  .get(
    '/#Action=DeleteOptionGroup',
    getActionDeleteOptionGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteOptionGroup',
    postActionDeleteOptionGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
