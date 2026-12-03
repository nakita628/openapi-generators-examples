import { Hono } from 'hono'
import { postCreateAccountHolderHandler } from '../routes'

export const createAccountHolderHandler = new Hono().post(
  '/createAccountHolder',
  postCreateAccountHolderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
