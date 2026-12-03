import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PamMessageSchema } from '../components'

export const pamHandler = new Hono()
  .post('/pam/chat', sValidator('json', Schema.toStandardSchemaV1(PamMessageSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/pam/profiles/client/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pam/projects/:projectId/completion-report',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
