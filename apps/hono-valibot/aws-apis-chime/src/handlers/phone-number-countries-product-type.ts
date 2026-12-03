import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const phoneNumberCountriesProductTypeHandler = new Hono().get(
  '/phone-number-countries#product-type',
  sValidator(
    'query',
    v.object({
      'product-type': v.picklist([
        'BusinessCalling',
        'VoiceConnector',
        'SipMediaApplicationDialIn',
      ]),
    }),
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
