import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IamRoleSchema } from '../components'

export const userHandler = new Hono()
  .put(
    '/user/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({ role: IamRoleSchema.meta({ description: 'IAM Role' }).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/user', (c) => { throw new Error('Not implemented') })
  .post(
    '/user',
    sValidator(
      'json',
      z.object({
        email: z.string().meta({ description: 'User Email' }),
        role: IamRoleSchema.meta({ description: 'IAM Role' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
