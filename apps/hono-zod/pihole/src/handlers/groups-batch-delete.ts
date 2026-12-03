import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupsBatchDeleteHandler = new Hono().post(
  '/groups:batchDelete',
  sValidator(
    'json',
    z
      .array(z.object({ item: z.string().meta({ description: 'group name' }) }))
      .meta({ examples: [[{ item: 'test1' }, { item: 'test2' }]] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
