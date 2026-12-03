import { Hono } from 'hono'
import {
  getActionDescribeManagedPrefixListsHandler,
  postActionDescribeManagedPrefixListsHandler,
} from '../routes'

export const actionDescribeManagedPrefixListsHandler = new Hono()
  .get(
    '/#Action=DescribeManagedPrefixLists',
    getActionDescribeManagedPrefixListsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeManagedPrefixLists',
    postActionDescribeManagedPrefixListsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
