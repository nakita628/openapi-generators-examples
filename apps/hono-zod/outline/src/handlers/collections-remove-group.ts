import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsRemoveGroupHandler = new Hono().post(
  '/collections.remove_group',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the collection' }),
      groupId: z.uuid(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
