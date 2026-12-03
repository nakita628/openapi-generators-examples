import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OBFundsConfirmation1Schema } from '../components'

export const fundsConfirmationsHandler = new Hono().post(
  '/funds-confirmations',
  sValidator(
    'header',
    type({
      'x-fapi-auth-date?': type('string').and(
        /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
      ),
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      authorization: 'string',
      'x-customer-user-agent?': 'string',
    }),
  ),
  sValidator('json', OBFundsConfirmation1Schema),
  (c) => { throw new Error('Not implemented') },
)
