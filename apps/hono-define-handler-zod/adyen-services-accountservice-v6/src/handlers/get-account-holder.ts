import { Hono } from 'hono'
import { postGetAccountHolderHandler } from '../routes'

export const getAccountHolderHandler = new Hono().post(
  '/getAccountHolder',
  postGetAccountHolderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
