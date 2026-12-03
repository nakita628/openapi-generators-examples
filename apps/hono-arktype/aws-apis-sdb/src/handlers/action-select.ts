import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionSelectHandler = new Hono()
  .get(
    '/#Action=Select',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'Select'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        SelectExpression: 'string',
        'NextToken?': 'string',
        'ConsistentRead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=Select',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'Select'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        'NextToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
