import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IdentitySchema } from '../components'

export const actionGetIdentityNotificationAttributesHandler = new Hono()
  .get(
    '/#Action=GetIdentityNotificationAttributes',
    sValidator(
      'query',
      type({
        Identities: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(IdentitySchema).array(),
        ),
        Action: "'GetIdentityNotificationAttributes'",
        Version: "'2010-12-01'",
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
    '/#Action=GetIdentityNotificationAttributes',
    sValidator(
      'query',
      type({ Action: "'GetIdentityNotificationAttributes'", Version: "'2010-12-01'" }),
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
