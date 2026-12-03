import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const logoHandler = new Hono().get(
  '/logo',
  sValidator(
    'query',
    type({ symbol: 'string', 'exchange?': 'string', 'mic_code?': 'string', 'country?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
