import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accessRequestsInfoHandler = new Hono().post(
  '/accessRequests.info',
  sValidator(
    'json',
    z.object({
      id: z
        .uuid()
        .meta({ description: 'Unique identifier for the access request.' })
        .exactOptional(),
      documentId: z
        .uuid()
        .meta({
          description:
            'Identifier for the document to find a pending request for the current user.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
