import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionListDomainsHandler = new Hono()
  .get(
    '/#Action=ListDomains',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'ListDomains'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        'MaxNumberOfDomains?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'NextToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ListDomains',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'ListDomains'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        'MaxNumberOfDomains?': 'string',
        'NextToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
