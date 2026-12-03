import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OBReadConsent1Schema } from '../components'

export const accountAccessConsentsHandler = new Hono()
  .post(
    '/account-access-consents',
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    sValidator('json', OBReadConsent1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account-access-consents/:consentId',
    sValidator('param', type({ consentId: type('string | null').describe('ConsentId') })),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account-access-consents/:consentId',
    sValidator('param', type({ consentId: type('string | null').describe('ConsentId') })),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': 'string',
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        'x-customer-user-agent?': 'string',
        'sandbox-id': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
