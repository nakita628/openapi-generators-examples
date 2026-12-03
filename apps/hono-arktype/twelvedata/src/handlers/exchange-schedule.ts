import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const exchangeScheduleHandler = new Hono().get(
  '/exchange_schedule',
  sValidator(
    'query',
    type({ 'mic_name?': 'string', 'mic_code?': 'string', 'country?': 'string', 'date?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
