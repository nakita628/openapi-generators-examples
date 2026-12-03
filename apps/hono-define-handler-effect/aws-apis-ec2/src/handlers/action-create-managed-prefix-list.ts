import { Hono } from 'hono'
import {
  getActionCreateManagedPrefixListHandler,
  postActionCreateManagedPrefixListHandler,
} from '../routes'

export const actionCreateManagedPrefixListHandler = new Hono()
  .get(
    '/#Action=CreateManagedPrefixList',
    getActionCreateManagedPrefixListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateManagedPrefixList',
    postActionCreateManagedPrefixListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
