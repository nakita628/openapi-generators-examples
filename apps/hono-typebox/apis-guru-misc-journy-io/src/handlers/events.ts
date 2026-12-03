import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const eventsHandler = new Hono()
  .get('/events', (c) => { throw new Error('Not implemented') })
  .post(
    '/events',
    tbValidator(
      'json',
      Type.Object(
        {
          identification: Type.Object(
            {
              account: Type.Optional(
                Type.Object(
                  {
                    accountId: Type.Optional(
                      Type.String({
                        description: 'Unique identifier for the account in your database',
                      }),
                    ),
                    domain: Type.Optional(
                      Type.String({
                        description: 'The domain associated with the account (e.g. acme-inc.com)',
                      }),
                    ),
                  },
                  {
                    minProperties: 1,
                    description: 'Account identification requires an accountId, domain or both',
                  },
                ),
              ),
              user: Type.Optional(
                Type.Object(
                  {
                    email: Type.Optional(
                      Type.String({ format: 'email', description: 'Email address of the user' }),
                    ),
                    userId: Type.Optional(
                      Type.String({
                        description: 'Unique identifier for the user in your database',
                      }),
                    ),
                  },
                  {
                    minProperties: 1,
                    description: 'User identification requires a userId, email or both',
                  },
                ),
              ),
            },
            {
              minProperties: 1,
              description: 'Event identification requires a user, account or both',
            },
          ),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Union([Type.String(), Type.Boolean(), Type.Number()]), {
              description:
                'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            }),
          ),
          name: Type.String(),
          triggeredAt: Type.Optional(
            Type.String({ description: 'If left blank this defaults to the current datetime' }),
          ),
        },
        { description: 'Event for a user or an account' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
