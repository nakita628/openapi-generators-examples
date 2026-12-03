import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsRemoveUserHandler = new Hono().post(
  '/collections.remove_user',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the collection' }),
      userId: z
        .uuid()
        .meta({ description: 'Identifier for the user to remove from the collection' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
