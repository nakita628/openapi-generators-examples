import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accessRequestsCreateHandler = new Hono().post(
  '/accessRequests.create',
  sValidator(
    'json',
    z.object({
      documentId: z
        .uuid()
        .meta({ description: 'Identifier for the document to request access to.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
