import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dialogOpenHandler = new Hono().get(
  '/dialog.open',
  sValidator('query', type({ dialog: 'string', trigger_id: 'string' })),
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
