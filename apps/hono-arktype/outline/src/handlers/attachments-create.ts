import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const attachmentsCreateHandler = new Hono().post(
  '/attachments.create',
  sValidator(
    'json',
    type({
      name: type('string').describe('Name of the file attachment.'),
      'documentId?': type('string.uuid').describe(
        'Identifier for the associated document, if any.',
      ),
      contentType: type('string').describe('MIME type of the file attachment.'),
      size: type('number.integer >= 0').describe('Size of the file attachment in bytes.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
