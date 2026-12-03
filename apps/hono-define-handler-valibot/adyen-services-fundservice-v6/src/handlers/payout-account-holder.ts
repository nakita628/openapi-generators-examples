import { Hono } from 'hono'
import { postPayoutAccountHolderHandler } from '../routes'

export const payoutAccountHolderHandler = new Hono().post(
  '/payoutAccountHolder',
  postPayoutAccountHolderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
