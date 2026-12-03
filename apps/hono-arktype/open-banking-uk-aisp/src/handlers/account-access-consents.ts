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
        'x-fapi-auth-date?': type('string').and(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        authorization: 'string',
        'x-customer-user-agent?': 'string',
        'x-client-id?': 'string',
      }),
    ),
    sValidator('json', OBReadConsent1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account-access-consents/:ConsentId',
    sValidator('param', type({ ConsentId: 'string' })),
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
        'x-client-id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account-access-consents/:ConsentId',
    sValidator('param', type({ ConsentId: 'string' })),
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
        'x-client-id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
