import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  IdSchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserTitleSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/',
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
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
        ),
        length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/',
    sValidator(
      'json',
      v.object({
        email: UserEmailSchema,
        is_admin: v.optional(UserIsAdminSchema),
        name: UserNameSchema,
        title: v.optional(UserTitleSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:id/', sValidator('param', v.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:id/',
    sValidator('param', v.object({ id: IdSchema })),
    sValidator(
      'json',
      v.object({
        email: UserEmailSchema,
        is_admin: v.optional(UserIsAdminSchema),
        name: UserNameSchema,
        title: v.optional(UserTitleSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:id/', sValidator('param', v.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:id/',
    sValidator('param', v.object({ id: IdSchema })),
    sValidator(
      'json',
      v.object({
        email: UserEmailSchema,
        is_admin: v.optional(UserIsAdminSchema),
        name: UserNameSchema,
        title: v.optional(UserTitleSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
