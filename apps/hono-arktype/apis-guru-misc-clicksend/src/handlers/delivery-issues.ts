import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deliveryIssuesHandler = new Hono()
  .get('/delivery-issues', (c) => { throw new Error('Not implemented') })
  .post(
    '/delivery-issues',
    sValidator(
      'json',
      type({
        'client_comments?': type('string').describe("The user's comments."),
        description: type('string').describe('The description of the message.'),
        email_address: type('string').describe("The user's email address."),
        message_id: type('string').describe('The message id of the message.'),
        type: type('string').describe(
          'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
