import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const datanewbusinessHandler = new Hono()
  .get(
    '/datanewbusiness/functions',
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datanewbusiness/token',
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
