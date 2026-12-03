import { Hono } from 'hono'
import { postCheckAccountHolderHandler } from '../routes'

export const checkAccountHolderHandler = new Hono().post(
  '/checkAccountHolder',
  postCheckAccountHolderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
