import { Hono } from 'hono'
import {
  getActionModifyPrivateDnsNameOptionsHandler,
  postActionModifyPrivateDnsNameOptionsHandler,
} from '../routes'

export const actionModifyPrivateDnsNameOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyPrivateDnsNameOptions',
    getActionModifyPrivateDnsNameOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyPrivateDnsNameOptions',
    postActionModifyPrivateDnsNameOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
