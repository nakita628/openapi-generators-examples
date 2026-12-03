import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const analyticsHandler = new Hono().get(
  '/analytics',
  sValidator(
    'query',
    type({
      'start?': 'string',
      'end?': 'string',
      'label?': 'string',
      'subaccounts?': 'string',
      'group_by?': "'date' | 'label' | 'subaccount' | 'country'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
