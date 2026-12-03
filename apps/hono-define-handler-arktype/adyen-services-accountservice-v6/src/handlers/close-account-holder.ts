import { Hono } from 'hono'
import { postCloseAccountHolderHandler } from '../routes'

export const closeAccountHolderHandler = new Hono().post(
  '/closeAccountHolder',
  postCloseAccountHolderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
