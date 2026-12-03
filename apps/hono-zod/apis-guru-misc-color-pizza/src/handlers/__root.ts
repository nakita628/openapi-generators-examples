import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PossibleListsSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    z.object({
      list: PossibleListsSchema.exactOptional(),
      values: z.string().exactOptional(),
      noduplicates: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
