import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IamRoleSchema } from '../components'

export const userHandler = new Hono()
  .put(
    '/user/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(IamRoleSchema.annotate({ description: 'IAM Role' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user', (c) => { throw new Error('Not implemented') })
  .post(
    '/user',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ description: 'User Email' }),
          role: Schema.optionalKey(IamRoleSchema.annotate({ description: 'IAM Role' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
