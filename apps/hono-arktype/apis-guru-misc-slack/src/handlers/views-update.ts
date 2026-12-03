import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const viewsUpdateHandler = new Hono().get(
  '/views.update',
  sValidator(
    'query',
    type({ 'view_id?': 'string', 'external_id?': 'string', 'view?': 'string', 'hash?': 'string' }),
  ),
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
