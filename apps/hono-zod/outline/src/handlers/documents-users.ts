import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsUsersHandler = new Hono().post(
  '/documents.users',
  sValidator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          examples: ['hDYep1TPAM'],
        }),
      query: z
        .string()
        .meta({ description: 'If set, will filter the results by user name.' })
        .exactOptional(),
      userId: z
        .uuid()
        .meta({ description: 'If set, will filter the results to a specific user.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
