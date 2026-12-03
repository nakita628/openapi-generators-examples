import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const attachmentHandler = new Hono().get(
  '/attachment/:law_revision_id',
  sValidator('param', type({ law_revision_id: 'string' })),
  sValidator('query', type({ 'src?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
