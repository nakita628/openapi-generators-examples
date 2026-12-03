import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const linkHandler = new Hono().post(
  '/link',
  sValidator(
    'json',
    v.pipe(
      v.object({
        deviceId: v.string(),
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
      v.description('Link web activity to user'),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
