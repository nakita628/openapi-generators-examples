import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commentsInfoHandler = new Hono().post(
  '/comments.info',
  sValidator(
    'json',
    z.object({
      id: z.uuid(),
      includeAnchorText: z
        .boolean()
        .meta({
          description:
            'Include the document text that the comment is anchored to, if any, in the response.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
