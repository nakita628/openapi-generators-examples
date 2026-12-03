import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dndEndDndHandler = new Hono().post(
  '/dnd.endDnd',
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
