import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OBFundsConfirmation1Schema } from '../components'

export const fundsConfirmationsHandler = new Hono().post(
  '/funds-confirmations',
  sValidator(
    'header',
    z.object({
      'x-fapi-auth-date': z
        .string()
        .regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        )
        .exactOptional(),
      'x-fapi-customer-ip-address': z.string().exactOptional(),
      'x-fapi-interaction-id': z.string().exactOptional(),
      authorization: z.string(),
      'x-customer-user-agent': z.string().exactOptional(),
    }),
  ),
  sValidator('json', OBFundsConfirmation1Schema),
  (c) => { throw new Error('Not implemented') },
)
