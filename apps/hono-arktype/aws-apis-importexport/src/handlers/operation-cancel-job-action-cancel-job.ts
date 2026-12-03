import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const operationCancelJobActionCancelJobHandler = new Hono()
  .get(
    '/#Operation=CancelJob&Action=CancelJob',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'CancelJob'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        JobId: type('string').describe('A unique identifier which refers to a particular job.'),
        'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
        Operation: "'CancelJob'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=CancelJob&Action=CancelJob',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'CancelJob'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        Operation: "'CancelJob'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
