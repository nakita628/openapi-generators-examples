import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SandboxSchema, SandboxRequestSchema } from '../components'

export const sandboxHandler = new Hono()
  .put('/sandbox', sValidator('json', Schema.toStandardSchemaV1(SandboxSchema)), (c) => { throw new Error('Not implemented') })
  .post('/sandbox', sValidator('json', Schema.toStandardSchemaV1(SandboxRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/sandbox/:sandboxId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.NullOr(Schema.String).annotate({ description: 'Sandbox Id' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox/:sandboxId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.NullOr(Schema.String).annotate({ description: 'Sandbox Id' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
