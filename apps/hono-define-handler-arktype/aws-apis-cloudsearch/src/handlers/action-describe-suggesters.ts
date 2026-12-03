import { Hono } from 'hono'
import { getActionDescribeSuggestersHandler, postActionDescribeSuggestersHandler } from '../routes'

export const actionDescribeSuggestersHandler = new Hono()
  .get(
    '/#Action=DescribeSuggesters',
    getActionDescribeSuggestersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSuggesters',
    postActionDescribeSuggestersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
