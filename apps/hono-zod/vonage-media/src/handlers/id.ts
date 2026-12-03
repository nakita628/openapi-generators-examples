import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const idHandler = new Hono()
  .delete('/:id', (c) => { throw new Error('Not implemented') })
  .get('/:id/info', (c) => { throw new Error('Not implemented') })
  .put(
    '/:id/info',
    sValidator(
      'form',
      z.object({
        description: z
          .string()
          .meta({
            description: 'A description of the media file.',
            examples: ['This is a very important recording. Do not delete.'],
          })
          .exactOptional(),
        max_downloads_allowed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'The maximum number of times the file may be downloaded. Unlimited when not provided.',
            examples: [100],
          })
          .exactOptional(),
        metadata_primary: z
          .string()
          .meta({
            description: 'A string containing metadata about the media file.',
            examples: ['foo,bar'],
          })
          .exactOptional(),
        metadata_secondary: z
          .string()
          .meta({
            description: 'A string containing further metadata about the media file.',
            examples: ['123'],
          })
          .exactOptional(),
        mime_type: z
          .string()
          .meta({ description: 'The MIME type of the media file.', examples: ['audio/vnd.wave'] })
          .exactOptional(),
        public: z
          .stringbool()
          .meta({
            description: 'Whether the item is publicly available without authentication.',
            examples: [true],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description: 'A string containing a title for the media file.',
            examples: ['Very important recording'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
