import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PermissionSchema } from '../components'

export const collectionsImportHandler = new Hono().post(
  '/collections.import',
  sValidator(
    'json',
    z.object({
      attachmentId: z
        .uuid()
        .meta({ description: 'Identifier for the attachment that contains the file to import.' }),
      format: z
        .enum(['outline-markdown', 'json'])
        .default('outline-markdown')
        .meta({ description: 'The format of the file being imported.' })
        .exactOptional(),
      permission: PermissionSchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
