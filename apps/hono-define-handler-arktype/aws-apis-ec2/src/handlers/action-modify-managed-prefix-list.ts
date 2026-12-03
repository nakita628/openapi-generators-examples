import { Hono } from 'hono'
import {
  getActionModifyManagedPrefixListHandler,
  postActionModifyManagedPrefixListHandler,
} from '../routes'

export const actionModifyManagedPrefixListHandler = new Hono()
  .get(
    '/#Action=ModifyManagedPrefixList',
    getActionModifyManagedPrefixListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyManagedPrefixList',
    postActionModifyManagedPrefixListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
