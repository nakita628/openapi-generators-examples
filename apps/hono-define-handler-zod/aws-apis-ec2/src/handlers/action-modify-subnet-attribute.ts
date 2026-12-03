import { Hono } from 'hono'
import {
  getActionModifySubnetAttributeHandler,
  postActionModifySubnetAttributeHandler,
} from '../routes'

export const actionModifySubnetAttributeHandler = new Hono()
  .get(
    '/#Action=ModifySubnetAttribute',
    getActionModifySubnetAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifySubnetAttribute',
    postActionModifySubnetAttributeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
