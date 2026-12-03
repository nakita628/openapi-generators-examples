import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const attachmentsRedirectHandler = new Hono().post(
  '/attachments.redirect',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the attachment.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
