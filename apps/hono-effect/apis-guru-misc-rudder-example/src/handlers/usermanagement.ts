import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UsersSchema } from '../components'

export const usermanagementHandler = new Hono()
  .post('/usermanagement', sValidator('json', Schema.toStandardSchemaV1(UsersSchema)), (c) => { throw new Error('Not implemented') })
  .get('/usermanagement/roles', (c) => { throw new Error('Not implemented') })
  .post(
    '/usermanagement/update/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UsersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/usermanagement/users', (c) => { throw new Error('Not implemented') })
  .get('/usermanagement/users/reload', (c) => { throw new Error('Not implemented') })
  .delete(
    '/usermanagement/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
