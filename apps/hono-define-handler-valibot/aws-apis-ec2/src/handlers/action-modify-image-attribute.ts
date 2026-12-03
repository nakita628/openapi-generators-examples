import { Hono } from 'hono'
import {
  getActionModifyImageAttributeHandler,
  postActionModifyImageAttributeHandler,
} from '../routes'

export const actionModifyImageAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyImageAttribute',
    getActionModifyImageAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyImageAttribute',
    postActionModifyImageAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
