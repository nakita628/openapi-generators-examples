import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const domainsBatchDeleteHandler = new Hono().post(
  '/domains:batchDelete',
  sValidator(
    'json',
    type(
      type({
        item: type('string').describe('Domain to delete'),
        type: type("'allow' | 'deny'").describe('Type of domain to delete'),
        kind: type("'exact' | 'regex'").describe('Kind of domain to delete'),
      }),
    ).array(),
  ),
  (c) => { throw new Error('Not implemented') },
)
