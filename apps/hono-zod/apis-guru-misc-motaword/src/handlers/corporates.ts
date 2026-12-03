import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserGroupSchema } from '../components'

export const corporatesHandler = new Hono()
  .get('/corporates/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/corporates/:corporateId',
    sValidator('param', z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/permissions',
    sValidator('param', z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/user-groups',
    sValidator('param', z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporates/:corporateId/user-groups',
    sValidator('param', z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UserGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/users',
    sValidator('param', z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
