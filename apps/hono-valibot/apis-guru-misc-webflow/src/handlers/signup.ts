import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema, PostSignUpSchema } from '../components'

export const signupHandler = new Hono()
  .post(
    '/signup',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostSignUpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/signup', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
