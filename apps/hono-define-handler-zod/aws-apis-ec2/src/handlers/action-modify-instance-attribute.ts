import { Hono } from 'hono'
import {
  getActionModifyInstanceAttributeHandler,
  postActionModifyInstanceAttributeHandler,
} from '../routes'

export const actionModifyInstanceAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceAttribute',
    getActionModifyInstanceAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyInstanceAttribute',
    postActionModifyInstanceAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
