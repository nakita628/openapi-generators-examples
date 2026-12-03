import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IamRoleSchema } from '../components'

export const userHandler = new Hono()
  .put(
    '/user/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(v.object({ role: v.pipe(IamRoleSchema, v.description('IAM Role')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user', (c) => { throw new Error('Not implemented') })
  .post(
    '/user',
    sValidator(
      'json',
      v.object({
        email: v.pipe(v.string(), v.description('User Email')),
        role: v.optional(v.pipe(IamRoleSchema, v.description('IAM Role'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
