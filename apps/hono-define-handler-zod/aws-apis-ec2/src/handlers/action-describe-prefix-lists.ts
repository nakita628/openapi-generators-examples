import { Hono } from 'hono'
import {
  getActionDescribePrefixListsHandler,
  postActionDescribePrefixListsHandler,
} from '../routes'

export const actionDescribePrefixListsHandler = new Hono()
  .get(
    '/#Action=DescribePrefixLists',
    getActionDescribePrefixListsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribePrefixLists',
    postActionDescribePrefixListsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
