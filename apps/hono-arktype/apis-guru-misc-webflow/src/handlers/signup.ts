import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema, PostSignUpSchema } from '../components'

export const signupHandler = new Hono()
  .post(
    '/signup',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostSignUpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/signup', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
