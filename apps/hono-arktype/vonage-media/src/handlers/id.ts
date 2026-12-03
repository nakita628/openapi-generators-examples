import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const idHandler = new Hono()
  .delete('/:id', (c) => { throw new Error('Not implemented') })
  .get('/:id/info', (c) => { throw new Error('Not implemented') })
  .put(
    '/:id/info',
    sValidator(
      'form',
      type({
        'description?': type('string').describe('A description of the media file.'),
        'max_downloads_allowed?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The maximum number of times the file may be downloaded. Unlimited when not provided.',
          ),
        'metadata_primary?': type('string').describe(
          'A string containing metadata about the media file.',
        ),
        'metadata_secondary?': type('string').describe(
          'A string containing further metadata about the media file.',
        ),
        'mime_type?': type('string').describe('The MIME type of the media file.'),
        'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether the item is publicly available without authentication.'),
        'title?': type('string').describe('A string containing a title for the media file.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
