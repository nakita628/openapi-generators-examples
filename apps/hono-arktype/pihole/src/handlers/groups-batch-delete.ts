import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupsBatchDeleteHandler = new Hono().post(
  '/groups:batchDelete',
  sValidator('json', type(type({ item: type('string').describe('group name') })).array()),
  (c) => { throw new Error('Not implemented') },
)
