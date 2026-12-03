import { Hono } from 'hono'
import { getAccountHandler, patchAccountHandler } from '../routes'

export const accountHandler = new Hono()
  .get(
    '/account',
    getAccountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account',
    patchAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
