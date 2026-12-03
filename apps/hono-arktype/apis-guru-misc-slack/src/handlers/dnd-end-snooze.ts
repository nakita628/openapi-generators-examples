import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dndEndSnoozeHandler = new Hono().post(
  '/dnd.endSnooze',
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
