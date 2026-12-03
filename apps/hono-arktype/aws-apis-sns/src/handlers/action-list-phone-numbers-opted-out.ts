import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionListPhoneNumbersOptedOutHandler = new Hono()
  .get(
    '/#Action=ListPhoneNumbersOptedOut',
    sValidator(
      'query',
      type({
        'nextToken?': 'string',
        Action: "'ListPhoneNumbersOptedOut'",
        Version: "'2010-03-31'",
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
    '/#Action=ListPhoneNumbersOptedOut',
    sValidator(
      'query',
      type({
        'nextToken?': 'string',
        Action: "'ListPhoneNumbersOptedOut'",
        Version: "'2010-03-31'",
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
