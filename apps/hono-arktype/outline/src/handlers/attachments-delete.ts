import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const attachmentsDeleteHandler = new Hono().post(
  '/attachments.delete',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the attachment.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
