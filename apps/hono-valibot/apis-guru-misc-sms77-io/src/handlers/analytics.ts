import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const analyticsHandler = new Hono().get(
  '/analytics',
  sValidator(
    'query',
    v.partial(
      v.object({
        start: v.string(),
        end: v.string(),
        label: v.string(),
        subaccounts: v.string(),
        group_by: v.picklist(['date', 'label', 'subaccount', 'country']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
