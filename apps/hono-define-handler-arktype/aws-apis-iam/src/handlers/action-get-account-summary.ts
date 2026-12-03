import { Hono } from 'hono'
import { getActionGetAccountSummaryHandler, postActionGetAccountSummaryHandler } from '../routes'

export const actionGetAccountSummaryHandler = new Hono()
  .get(
    '/#Action=GetAccountSummary',
    getActionGetAccountSummaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetAccountSummary',
    postActionGetAccountSummaryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
