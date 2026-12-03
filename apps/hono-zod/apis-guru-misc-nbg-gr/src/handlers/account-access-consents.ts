import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OBReadConsent1Schema } from '../components'

export const accountAccessConsentsHandler = new Hono()
  .post(
    '/account-access-consents',
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    sValidator('json', OBReadConsent1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account-access-consents/:consentId',
    sValidator(
      'param',
      z.object({ consentId: z.string().nullable().meta({ description: 'ConsentId' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account-access-consents/:consentId',
    sValidator(
      'param',
      z.object({ consentId: z.string().nullable().meta({ description: 'ConsentId' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
