import { Hono } from 'hono'
import { postSuspendAccountHolderHandler } from '../routes'

export const suspendAccountHolderHandler = new Hono().post(
  '/suspendAccountHolder',
  postSuspendAccountHolderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
