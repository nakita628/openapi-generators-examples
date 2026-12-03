import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MessageAttributeValueSchema } from '../components'

export const actionPublishHandler = new Hono()
  .get(
    '/#Action=Publish',
    sValidator(
      'query',
      type({
        'TopicArn?': 'string',
        'TargetArn?': 'string',
        'PhoneNumber?': 'string',
        Message: 'string',
        'Subject?': 'string',
        'MessageStructure?': 'string',
        'MessageAttributes?': type({ '[string]': MessageAttributeValueSchema }),
        'MessageDeduplicationId?': 'string',
        'MessageGroupId?': 'string',
        Action: "'Publish'",
        Version: "'2010-03-31'",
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
    '/#Action=Publish',
    sValidator('query', type({ Action: "'Publish'", Version: "'2010-03-31'" })),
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
