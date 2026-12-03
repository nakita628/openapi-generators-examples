import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const deliveryIssuesHandler = new Hono()
  .get('/delivery-issues', (c) => { throw new Error('Not implemented') })
  .post(
    '/delivery-issues',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_comments: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's comments." }),
          ),
          description: Schema.String.annotate({ description: 'The description of the message.' }),
          email_address: Schema.String.annotate({ description: "The user's email address." }),
          message_id: Schema.String.annotate({ description: 'The message id of the message.' }),
          type: Schema.String.annotate({
            description:
              'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              client_comments: 'test',
              description: 'This is a test',
              email_address: 'john_doe@user.com',
              message_id: 'B388828B-AD46-4366-8AD3-0305FF5E3FE5',
              type: 'SMS',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
