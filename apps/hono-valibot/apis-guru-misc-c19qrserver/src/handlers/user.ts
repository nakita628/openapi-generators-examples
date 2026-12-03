import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userHandler = new Hono()
  .post(
    '/user',
    sValidator(
      'json',
      v.partial(
        v.object({
          admin: v.pipe(
            v.boolean(),
            v.description(
              'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          email: v.pipe(
            v.string(),
            v.description('The email address of the user record you want to create'),
            v.metadata({ examples: ['user@example.com'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the user record you want to create'),
            v.metadata({ examples: ['Jane Doe'] }),
          ),
          read_only: v.pipe(
            v.boolean(),
            v.description('Not used in this version of the API. For future use.'),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:userId',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
