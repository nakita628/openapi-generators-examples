import { Hono } from 'hono'
import {
  getActionGetManagedPrefixListEntriesHandler,
  postActionGetManagedPrefixListEntriesHandler,
} from '../routes'

export const actionGetManagedPrefixListEntriesHandler = new Hono()
  .get(
    '/#Action=GetManagedPrefixListEntries',
    getActionGetManagedPrefixListEntriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetManagedPrefixListEntries',
    postActionGetManagedPrefixListEntriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
