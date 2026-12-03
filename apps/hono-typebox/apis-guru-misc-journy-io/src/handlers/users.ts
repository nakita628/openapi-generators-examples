import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersHandler = new Hono()
  .delete(
    '/users',
    tbValidator(
      'json',
      Type.Object(
        {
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
        },
        { description: 'Delete a user' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/upsert',
    tbValidator(
      'json',
      Type.Object(
        {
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
        { description: 'Update properties of a user' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
