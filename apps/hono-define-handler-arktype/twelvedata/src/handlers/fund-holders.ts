import { Hono } from 'hono'
import { getFundHoldersHandler } from '../routes'

export const fundHoldersHandler = new Hono().get(
  '/fund_holders',
  getFundHoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
