import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema, PostSignUpSchema } from '../components'

export const signupHandler = new Hono()
  .post(
    '/signup',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostSignUpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/signup', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
