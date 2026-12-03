import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/',
    sValidator(
      'json',
      z.object({
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:id/', sValidator('param', z.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:id/',
    sValidator('param', z.object({ id: IdSchema })),
    sValidator(
      'json',
      z.object({
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:id/', sValidator('param', z.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:id/',
    sValidator('param', z.object({ id: IdSchema })),
    sValidator(
      'json',
      z.object({
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
