import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const issuesHandler = new Hono().get(
  '/issues/:project-id/:alert-key',
  sValidator(
    'param',
    z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()), 'alert-key': z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
