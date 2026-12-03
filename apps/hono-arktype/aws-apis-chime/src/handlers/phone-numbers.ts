import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const phoneNumbersHandler = new Hono()
  .get(
    '/phone-numbers/:phoneNumberId',
    sValidator('param', type({ phoneNumberId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone-numbers/:phoneNumberId',
    sValidator('param', type({ phoneNumberId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'ProductType?': type(
          "'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'",
        ).describe('The product type.'),
        'CallingName?': type('string')
          .and(/^$|^[a-zA-Z0-9 ]{2,15}$/)
          .describe('The outbound calling name associated with the phone number.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone-numbers/:phoneNumberId',
    sValidator('param', type({ phoneNumberId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone-numbers',
    sValidator(
      'query',
      type({
        'status?':
          "'AcquireInProgress' | 'AcquireFailed' | 'Unassigned' | 'Assigned' | 'ReleaseInProgress' | 'DeleteInProgress' | 'ReleaseFailed' | 'DeleteFailed'",
        'product-type?': "'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'",
        'filter-name?':
          "'AccountId' | 'UserId' | 'VoiceConnectorId' | 'VoiceConnectorGroupId' | 'SipRuleId'",
        'filter-value?': 'string',
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 99'),
        'next-token?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone-numbers/:phoneNumberId#operation=restore',
    sValidator('param', type({ phoneNumberId: type('string').and(/.*\S.*/) })),
    sValidator('query', type({ operation: "'restore'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
