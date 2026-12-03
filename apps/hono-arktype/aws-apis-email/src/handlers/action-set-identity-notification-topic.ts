import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionSetIdentityNotificationTopicHandler = new Hono()
  .get(
    '/#Action=SetIdentityNotificationTopic',
    sValidator(
      'query',
      type({
        Identity: 'string',
        NotificationType: "'Bounce' | 'Complaint' | 'Delivery'",
        'SnsTopic?': 'string',
        Action: "'SetIdentityNotificationTopic'",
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
    '/#Action=SetIdentityNotificationTopic',
    sValidator(
      'query',
      type({ Action: "'SetIdentityNotificationTopic'", Version: "'2010-12-01'" }),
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
