import { Hono } from 'hono'
import { getActionListReceiptFiltersHandler, postActionListReceiptFiltersHandler } from '../routes'

export const actionListReceiptFiltersHandler = new Hono()
  .get(
    '/#Action=ListReceiptFilters',
    getActionListReceiptFiltersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListReceiptFilters',
    postActionListReceiptFiltersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
