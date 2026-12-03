import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listsBatchDeleteHandler = new Hono().post(
  '/lists:batchDelete',
  sValidator(
    'json',
    type(
      type({
        'item?': type('string').describe('group name'),
        'type?': type("'allow' | 'block'").describe('Type of list'),
      }),
    ).array(),
  ),
  (c) => { throw new Error('Not implemented') },
)
