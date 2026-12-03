import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const groupsBatchDeleteHandler = new Hono().post(
  '/groups:batchDelete',
  tbValidator(
    'json',
    Type.Array(Type.Object({ item: Type.String({ description: 'group name' }) }), {
      examples: [[{ item: 'test1' }, { item: 'test2' }]],
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
