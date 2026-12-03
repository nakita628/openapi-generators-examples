import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scriptsUHandler = new Hono().get(
  '/scripts_u/tokened_raw/:workspace/:token/:path',
  sValidator('param', type({ workspace: 'string', token: 'string', path: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
