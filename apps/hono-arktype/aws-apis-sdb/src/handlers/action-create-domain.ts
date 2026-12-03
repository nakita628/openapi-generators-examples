import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionCreateDomainHandler = new Hono()
  .get(
    '/#Action=CreateDomain',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'CreateDomain'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        DomainName: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateDomain',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'CreateDomain'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
