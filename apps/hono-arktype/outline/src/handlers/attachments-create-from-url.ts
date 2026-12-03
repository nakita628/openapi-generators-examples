import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const attachmentsCreateFromUrlHandler = new Hono().post(
  '/attachments.createFromUrl',
  sValidator(
    'json',
    type({
      url: type('string.url').describe('The remote URL to fetch the file from.'),
      'documentId?': type('string.uuid').describe(
        'Identifier for the associated document, if any.',
      ),
      'id?': type('string.uuid').describe(
        'An optional client-generated identifier for the attachment.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
