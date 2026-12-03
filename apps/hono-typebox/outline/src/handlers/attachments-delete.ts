import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const attachmentsDeleteHandler = new Hono().post(
  '/attachments.delete',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the attachment.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
