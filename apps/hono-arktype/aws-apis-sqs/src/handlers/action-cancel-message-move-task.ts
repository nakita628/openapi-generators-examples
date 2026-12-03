import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionCancelMessageMoveTaskHandler = new Hono()
  .get(
    '/#Action=CancelMessageMoveTask',
    sValidator(
      'query',
      type({ TaskHandle: 'string', Action: "'CancelMessageMoveTask'", Version: "'2012-11-05'" }),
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
    '/#Action=CancelMessageMoveTask',
    sValidator('query', type({ Action: "'CancelMessageMoveTask'", Version: "'2012-11-05'" })),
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
