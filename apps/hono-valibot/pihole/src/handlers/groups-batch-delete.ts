import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const groupsBatchDeleteHandler = new Hono().post(
  '/groups:batchDelete',
  sValidator(
    'json',
    v.pipe(
      v.array(v.object({ item: v.pipe(v.string(), v.description('group name')) })),
      v.metadata({ examples: [[{ item: 'test1' }, { item: 'test2' }]] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
