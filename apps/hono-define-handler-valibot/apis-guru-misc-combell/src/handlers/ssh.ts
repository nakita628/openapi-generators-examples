import { Hono } from 'hono'
import { getSshHandler } from '../routes'

export const sshHandler = new Hono().get(
  '/ssh',
  getSshHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
