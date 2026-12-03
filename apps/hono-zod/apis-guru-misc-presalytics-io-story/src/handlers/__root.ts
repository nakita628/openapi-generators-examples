import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OutlineSchema } from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    sValidator(
      'query',
      z.object({
        include_relationships: z.stringbool().exactOptional(),
        include_outline: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    sValidator('query', z.object({ include_outline: z.stringbool().exactOptional() })),
    sValidator('json', OutlineSchema),
    (c) => { throw new Error('Not implemented') },
  )
