import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deliveryIssuesHandler = new Hono()
  .get('/delivery-issues', (c) => { throw new Error('Not implemented') })
  .post(
    '/delivery-issues',
    tbValidator(
      'json',
      Type.Object(
        {
          client_comments: Type.Optional(Type.String({ description: "The user's comments." })),
          description: Type.String({ description: 'The description of the message.' }),
          email_address: Type.String({ description: "The user's email address." }),
          message_id: Type.String({ description: 'The message id of the message.' }),
          type: Type.String({
            description:
              'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
          }),
        },
        {
          examples: [
            {
              client_comments: 'test',
              description: 'This is a test',
              email_address: 'john_doe@user.com',
              message_id: 'B388828B-AD46-4366-8AD3-0305FF5E3FE5',
              type: 'SMS',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
