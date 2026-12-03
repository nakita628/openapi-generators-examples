import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const phoneNumbersHandler = new Hono()
  .get(
    '/phone-numbers/:phoneNumberId',
    sValidator('param', v.object({ phoneNumberId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone-numbers/:phoneNumberId',
    sValidator('param', v.object({ phoneNumberId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ProductType: v.pipe(
            v.picklist(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn']),
            v.description('The product type.'),
          ),
          CallingName: v.pipe(
            v.pipe(v.string(), v.regex(/^$|^[a-zA-Z0-9 ]{2,15}$/)),
            v.description('The outbound calling name associated with the phone number.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone-numbers/:phoneNumberId',
    sValidator('param', v.object({ phoneNumberId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone-numbers',
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.picklist([
            'AcquireInProgress',
            'AcquireFailed',
            'Unassigned',
            'Assigned',
            'ReleaseInProgress',
            'DeleteInProgress',
            'ReleaseFailed',
            'DeleteFailed',
          ]),
          'product-type': v.picklist([
            'BusinessCalling',
            'VoiceConnector',
            'SipMediaApplicationDialIn',
          ]),
          'filter-name': v.picklist([
            'AccountId',
            'UserId',
            'VoiceConnectorId',
            'VoiceConnectorGroupId',
            'SipRuleId',
          ]),
          'filter-value': v.string(),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
          'next-token': v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone-numbers/:phoneNumberId#operation=restore',
    sValidator('param', v.object({ phoneNumberId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator('query', v.object({ operation: v.literal('restore') })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
