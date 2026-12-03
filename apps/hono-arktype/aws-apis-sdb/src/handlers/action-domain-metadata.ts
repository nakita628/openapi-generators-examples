import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionDomainMetadataHandler = new Hono()
  .get(
    '/#Action=DomainMetadata',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'DomainMetadata'",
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
    '/#Action=DomainMetadata',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'DomainMetadata'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
