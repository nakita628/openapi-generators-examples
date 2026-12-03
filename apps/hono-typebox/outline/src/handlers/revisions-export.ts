import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const revisionsExportHandler = new Hono().post(
  '/revisions.export',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the revision.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
