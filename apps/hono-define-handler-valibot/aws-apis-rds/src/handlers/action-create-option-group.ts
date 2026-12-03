import { Hono } from 'hono'
import { getActionCreateOptionGroupHandler, postActionCreateOptionGroupHandler } from '../routes'

export const actionCreateOptionGroupHandler = new Hono()
  .get(
    '/#Action=CreateOptionGroup',
    getActionCreateOptionGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateOptionGroup',
    postActionCreateOptionGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
