import { Hono } from 'hono'
import {
  getActionRestoreManagedPrefixListVersionHandler,
  postActionRestoreManagedPrefixListVersionHandler,
} from '../routes'

export const actionRestoreManagedPrefixListVersionHandler = new Hono()
  .get(
    '/#Action=RestoreManagedPrefixListVersion',
    getActionRestoreManagedPrefixListVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RestoreManagedPrefixListVersion',
    postActionRestoreManagedPrefixListVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
