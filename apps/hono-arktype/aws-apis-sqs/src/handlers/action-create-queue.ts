import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema, TagValueSchema } from '../components'

export const actionCreateQueueHandler = new Hono()
  .get(
    '/#Action=CreateQueue',
    sValidator(
      'query',
      type({
        QueueName: 'string',
        'Attribute?': type({ '[string]': StringSchema }),
        'Tag?': type({ '[string]': TagValueSchema }),
        Action: "'CreateQueue'",
        Version: "'2012-11-05'",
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
    '/#Action=CreateQueue',
    sValidator('query', type({ Action: "'CreateQueue'", Version: "'2012-11-05'" })),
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
