import { Hono } from 'hono'
import { postUnSuspendAccountHolderHandler } from '../routes'

export const unSuspendAccountHolderHandler = new Hono().post(
  '/unSuspendAccountHolder',
  postUnSuspendAccountHolderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
