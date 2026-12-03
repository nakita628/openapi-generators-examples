import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BetSlipRequestSchema } from '../components'

export const betslipsHandler = new Hono().post(
  '/betslips',
  sValidator('query', type({ 'expanded?': 'string' })),
  sValidator(
    'header',
    type({
      apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
    }),
  ),
  sValidator('json', BetSlipRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
