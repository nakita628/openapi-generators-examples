import { Hono } from 'hono'
import { postUpdateAccountHolderStateHandler } from '../routes'

export const updateAccountHolderStateHandler = new Hono().post(
  '/updateAccountHolderState',
  postUpdateAccountHolderStateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
