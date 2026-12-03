import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attachmentsCreateFromUrlHandler = new Hono().post(
  '/attachments.createFromUrl',
  sValidator(
    'json',
    z.object({
      url: z.url().meta({ description: 'The remote URL to fetch the file from.' }),
      documentId: z
        .uuid()
        .meta({ description: 'Identifier for the associated document, if any.' })
        .exactOptional(),
      id: z
        .uuid()
        .meta({ description: 'An optional client-generated identifier for the attachment.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
