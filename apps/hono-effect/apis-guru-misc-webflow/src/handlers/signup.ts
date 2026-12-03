import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptySchema, PostSignUpSchema } from '../components'

export const signupHandler = new Hono()
  .post(
    '/signup',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostSignUpSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/signup', sValidator('json', Schema.toStandardSchemaV1(EmptySchema)), (c) => { throw new Error('Not implemented') })
