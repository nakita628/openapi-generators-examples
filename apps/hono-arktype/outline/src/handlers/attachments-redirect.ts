import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const attachmentsRedirectHandler = new Hono().post(
  '/attachments.redirect',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the attachment.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
