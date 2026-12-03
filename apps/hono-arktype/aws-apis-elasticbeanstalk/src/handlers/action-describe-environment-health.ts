import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EnvironmentHealthAttributeSchema } from '../components'

export const actionDescribeEnvironmentHealthHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentHealth',
    sValidator(
      'query',
      type({
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'EnvironmentId?': 'string',
        'AttributeNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EnvironmentHealthAttributeSchema).array(),
        ),
        Action: "'DescribeEnvironmentHealth'",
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
    '/#Action=DescribeEnvironmentHealth',
    sValidator('query', type({ Action: "'DescribeEnvironmentHealth'", Version: "'2010-12-01'" })),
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
