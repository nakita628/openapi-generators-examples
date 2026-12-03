import { Hono } from 'hono'
import { putSubaccountHandler, postSubaccountHandler } from '../routes'

export const subaccountHandler = new Hono()
  .put(
    '/subaccount',
    putSubaccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subaccount',
    postSubaccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
