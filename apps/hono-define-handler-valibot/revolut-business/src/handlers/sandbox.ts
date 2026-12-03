import { Hono } from 'hono'
import { postSandboxTransactionsIdActionHandler, postSandboxTopupHandler } from '../routes'

export const sandboxHandler = new Hono()
  .post(
    '/sandbox/transactions/:id/:action',
    postSandboxTransactionsIdActionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox/topup',
    postSandboxTopupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
