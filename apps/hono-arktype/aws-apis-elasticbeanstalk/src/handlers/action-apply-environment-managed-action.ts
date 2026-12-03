import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionApplyEnvironmentManagedActionHandler = new Hono()
  .get(
    '/#Action=ApplyEnvironmentManagedAction',
    sValidator(
      'query',
      type({
        'EnvironmentName?': 'string',
        'EnvironmentId?': 'string',
        ActionId: 'string',
        Action: "'ApplyEnvironmentManagedAction'",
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
    '/#Action=ApplyEnvironmentManagedAction',
    sValidator(
      'query',
      type({ Action: "'ApplyEnvironmentManagedAction'", Version: "'2010-12-01'" }),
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
