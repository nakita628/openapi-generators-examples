import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionDescribeStackInstanceHandler = new Hono()
  .get(
    '/#Action=DescribeStackInstance',
    sValidator(
      'query',
      type({
        StackSetName: 'string',
        StackInstanceAccount: type('string').and(/^[0-9]{12}$/),
        StackInstanceRegion: type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
        'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
        Action: "'DescribeStackInstance'",
        Version: "'2010-05-15'",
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
    '/#Action=DescribeStackInstance',
    sValidator('query', type({ Action: "'DescribeStackInstance'", Version: "'2010-05-15'" })),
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
