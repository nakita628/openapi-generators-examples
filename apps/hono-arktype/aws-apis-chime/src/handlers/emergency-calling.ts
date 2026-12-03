import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const emergencyCallingHandler = new Hono().post(
  '/emergency-calling/address',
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
      AwsAccountId: type('string')
        .and(/.*\S.*/)
        .describe('The AWS account ID.'),
      StreetNumber: type('string')
        .and(/.*\S.*/)
        .describe('The address street number, such as <code>200</code> or <code>2121</code>.'),
      StreetInfo: type('string')
        .and(/.*\S.*/)
        .describe('The address street information, such as <code>8th Avenue</code>.'),
      City: type('string')
        .and(/.*\S.*/)
        .describe('The address city, such as <code>Portland</code>.'),
      State: type('string')
        .and(/.*\S.*/)
        .describe('The address state, such as <code>ME</code>.'),
      Country: type('string')
        .and(/.*\S.*/)
        .describe('The address country, such as <code>US</code>. '),
      PostalCode: type('string')
        .and(/.*\S.*/)
        .describe('The address postal code, such as <code>04352</code>.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
