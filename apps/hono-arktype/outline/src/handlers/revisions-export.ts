import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const revisionsExportHandler = new Hono().post(
  '/revisions.export',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the revision.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
