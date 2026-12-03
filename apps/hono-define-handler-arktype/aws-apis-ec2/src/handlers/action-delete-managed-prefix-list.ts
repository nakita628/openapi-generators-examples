import { Hono } from 'hono'
import {
  getActionDeleteManagedPrefixListHandler,
  postActionDeleteManagedPrefixListHandler,
} from '../routes'

export const actionDeleteManagedPrefixListHandler = new Hono()
  .get(
    '/#Action=DeleteManagedPrefixList',
    getActionDeleteManagedPrefixListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteManagedPrefixList',
    postActionDeleteManagedPrefixListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
