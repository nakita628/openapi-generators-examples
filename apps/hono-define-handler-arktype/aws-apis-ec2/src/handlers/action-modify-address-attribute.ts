import { Hono } from 'hono'
import {
  getActionModifyAddressAttributeHandler,
  postActionModifyAddressAttributeHandler,
} from '../routes'

export const actionModifyAddressAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyAddressAttribute',
    getActionModifyAddressAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyAddressAttribute',
    postActionModifyAddressAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
