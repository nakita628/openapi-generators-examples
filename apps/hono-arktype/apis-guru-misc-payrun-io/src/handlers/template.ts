import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const templateHandler = new Hono().get(
  '/Template/:DtoDataType',
  sValidator('param', type({ DtoDataType: 'string' })),
  sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
