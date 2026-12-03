import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OBFundsConfirmationConsent1Schema } from '../components'

export const fundsConfirmationConsentsHandler = new Hono()
  .post(
    '/funds-confirmation-consents',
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
    sValidator('json', OBFundsConfirmationConsent1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/funds-confirmation-consents/:ConsentId',
    sValidator('param', z.object({ ConsentId: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/funds-confirmation-consents/:ConsentId',
    sValidator('param', z.object({ ConsentId: z.string() })),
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
    (c) => { throw new Error('Not implemented') },
  )
