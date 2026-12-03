import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeletableAttributeSchema, StringSchema } from '../components'

export const actionBatchDeleteAttributesHandler = new Hono()
  .get(
    '/#Action=BatchDeleteAttributes',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'BatchDeleteAttributes'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        DomainName: 'string',
        Items: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                Name: type(StringSchema).and('unknown'),
                'Attributes?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(DeletableAttributeSchema).and('unknown')).array(),
                ),
              }),
            ).and('unknown'),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=BatchDeleteAttributes',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'BatchDeleteAttributes'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
