import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsTemplatizeHandler = new Hono().post(
  '/documents.templatize',
  sValidator(
    'json',
    z.object({
      id: z.uuid(),
      collectionId: z
        .uuid()
        .nullable()
        .meta({ description: 'Identifier for the collection where the template should be created' })
        .exactOptional(),
      publish: z.boolean().meta({ description: 'Whether the new template should be published' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
