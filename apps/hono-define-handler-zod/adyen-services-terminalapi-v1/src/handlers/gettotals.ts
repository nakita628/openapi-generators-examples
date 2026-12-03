import { Hono } from 'hono'
import { postGettotalsHandler } from '../routes'

export const gettotalsHandler = new Hono().post(
  '/gettotals',
  postGettotalsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
