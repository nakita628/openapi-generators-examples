import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getglobalnumberinfoHandler = new Hono().get(
  '/getglobalnumberinfo',
  sValidator('query', type({ license: 'string', intlnumber: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
