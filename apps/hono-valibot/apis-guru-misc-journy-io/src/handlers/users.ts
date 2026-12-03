import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono()
  .delete(
    '/users',
    sValidator(
      'json',
      v.pipe(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email address of the user'),
                  ),
                  userId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the user in your database'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('User identification requires a userId, email or both'),
          ),
        }),
        v.description('Delete a user'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/upsert',
    sValidator(
      'json',
      v.pipe(
        v.object({
          identification: v.pipe(
            v.pipe(
              v.partial(
                v.looseObject({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('Email address of the user'),
                  ),
                  userId: v.pipe(
                    v.string(),
                    v.description('Unique identifier for the user in your database'),
                  ),
                }),
              ),
              v.check((input) => Object.keys(input).length >= 1),
            ),
            v.description('User identification requires a userId, email or both'),
          ),
          properties: v.optional(
            v.pipe(
              v.record(
                v.string(),
                v.union([v.nullable(v.string()), v.boolean(), v.number(), v.array(v.string())]),
              ),
              v.description(
                'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
              ),
            ),
          ),
        }),
        v.description('Update properties of a user'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
