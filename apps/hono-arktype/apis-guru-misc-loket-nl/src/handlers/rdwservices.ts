import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rdwservicesHandler = new Hono().get(
  '/rdwservices/additionaltaxliability',
  sValidator('query', type({ licensePlateNumber: 'string' })),
  sValidator(
    'header',
    type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
