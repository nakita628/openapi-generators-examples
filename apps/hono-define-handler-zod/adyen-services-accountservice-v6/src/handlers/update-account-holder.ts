import { Hono } from 'hono'
import { postUpdateAccountHolderHandler } from '../routes'

export const updateAccountHolderHandler = new Hono().post(
  '/updateAccountHolder',
  postUpdateAccountHolderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
