import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OBReadConsent1Schema } from '../components'

export const accountAccessConsentsHandler = new Hono()
  .post(
    '/account-access-consents',
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    sValidator('json', OBReadConsent1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account-access-consents/:consentId',
    sValidator(
      'param',
      v.object({ consentId: v.pipe(v.nullable(v.string()), v.description('ConsentId')) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account-access-consents/:consentId',
    sValidator(
      'param',
      v.object({ consentId: v.pipe(v.nullable(v.string()), v.description('ConsentId')) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(v.string()),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        'x-customer-user-agent': v.optional(v.string()),
        'sandbox-id': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
