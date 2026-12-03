import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CustomFieldDTOSchema, CustomFieldsDTOSchema, UserDTOSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .get('/users/me', (c) => { throw new Error('Not implemented') })
  .get('/users/me/timeZone', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:userId',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UserDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/customFields',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/customFields',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/customFields/:customFieldKey',
    sValidator(
      'param',
      z.object({ userId: z.coerce.bigint().pipe(z.int64()), customFieldKey: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/customFields/:customFieldKey',
    sValidator(
      'param',
      z.object({ userId: z.coerce.bigint().pipe(z.int64()), customFieldKey: z.string() }),
    ),
    sValidator('json', CustomFieldDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/password',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'form',
      z.object({
        newPassword: z.string().meta({ description: 'new password' }).exactOptional(),
        oldPassword: z.string().meta({ description: 'old password' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
