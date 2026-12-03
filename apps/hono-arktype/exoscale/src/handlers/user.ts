import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IamRoleSchema } from '../components'

export const userHandler = new Hono()
  .put(
    '/user/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type({ 'role?': IamRoleSchema.describe('IAM Role') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/user', (c) => { throw new Error('Not implemented') })
  .post(
    '/user',
    sValidator(
      'json',
      type({
        email: type('string').describe('User Email'),
        'role?': IamRoleSchema.describe('IAM Role'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
