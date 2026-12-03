import { Hono } from 'hono'
import { getAccountHandler, patchAccountHandler } from '../routes'

export const accountHandler = new Hono()
  .get(
    '/account',
    getAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account',
    patchAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
