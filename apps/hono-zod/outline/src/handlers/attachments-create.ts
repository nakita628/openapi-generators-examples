import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attachmentsCreateHandler = new Hono().post(
  '/attachments.create',
  sValidator(
    'json',
    z.object({
      name: z
        .string()
        .meta({ description: 'Name of the file attachment.', examples: ['image.png'] }),
      documentId: z
        .uuid()
        .meta({ description: 'Identifier for the associated document, if any.' })
        .exactOptional(),
      contentType: z
        .string()
        .meta({ description: 'MIME type of the file attachment.', examples: ['image/png'] }),
      size: z.int().min(0).meta({ description: 'Size of the file attachment in bytes.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
