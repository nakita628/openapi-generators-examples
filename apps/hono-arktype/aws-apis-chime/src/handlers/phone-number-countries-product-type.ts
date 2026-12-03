import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const phoneNumberCountriesProductTypeHandler = new Hono().get(
  '/phone-number-countries#product-type',
  sValidator(
    'query',
    type({ 'product-type': "'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'" }),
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
