import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const accountsHandler = new Hono()
  .delete(
    '/accounts',
    tbValidator(
      'json',
      Type.Object(
        {
          identification: Type.Object(
            {
              accountId: Type.Optional(
                Type.String({ description: 'Unique identifier for the account in your database' }),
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
        },
        { description: 'Delete an account' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/upsert',
    tbValidator(
      'json',
      Type.Object(
        {
          identification: Type.Object(
            {
              accountId: Type.Optional(
                Type.String({ description: 'Unique identifier for the account in your database' }),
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
          properties: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Union([
                Type.Union([Type.String(), Type.Null()]),
                Type.Boolean(),
                Type.Number(),
                Type.Array(Type.String()),
              ]),
              {
                description:
                  'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
              },
            ),
          ),
        },
        { description: 'Update properties and/or members of an account' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/add',
    tbValidator(
      'json',
      Type.Object(
        {
          account: Type.Object(
            {
              accountId: Type.Optional(
                Type.String({ description: 'Unique identifier for the account in your database' }),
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
          users: Type.Array(
            Type.Object({
              identification: Type.Object(
                {
                  email: Type.Optional(
                    Type.String({ format: 'email', description: 'Email address of the user' }),
                  ),
                  userId: Type.Optional(
                    Type.String({ description: 'Unique identifier for the user in your database' }),
                  ),
                },
                {
                  minProperties: 1,
                  description: 'User identification requires a userId, email or both',
                },
              ),
            }),
          ),
        },
        { description: 'The identification for user and account' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/users/remove',
    tbValidator(
      'json',
      Type.Object(
        {
          account: Type.Object(
            {
              accountId: Type.Optional(
                Type.String({ description: 'Unique identifier for the account in your database' }),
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
          users: Type.Array(
            Type.Object({
              identification: Type.Object(
                {
                  email: Type.Optional(
                    Type.String({ format: 'email', description: 'Email address of the user' }),
                  ),
                  userId: Type.Optional(
                    Type.String({ description: 'Unique identifier for the user in your database' }),
                  ),
                },
                {
                  minProperties: 1,
                  description: 'User identification requires a userId, email or both',
                },
              ),
            }),
          ),
        },
        { description: 'The identification for user and account' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
