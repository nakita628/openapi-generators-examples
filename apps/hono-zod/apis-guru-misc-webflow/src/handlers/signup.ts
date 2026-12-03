import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema, PostSignUpSchema } from '../components'

export const signupHandler = new Hono()
  .post(
    '/signup',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostSignUpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/signup', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
