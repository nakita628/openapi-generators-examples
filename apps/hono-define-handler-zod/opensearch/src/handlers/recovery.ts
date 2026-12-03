import { Hono } from 'hono'
import { getRecoveryHandler } from '../routes'

export const recoveryHandler = new Hono().get(
  '/_recovery',
  getRecoveryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
