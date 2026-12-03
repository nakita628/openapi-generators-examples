import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SandboxSchema, SandboxRequestSchema } from '../components'

export const sandboxHandler = new Hono()
  .put('/sandbox', sValidator('json', SandboxSchema), (c) => { throw new Error('Not implemented') })
  .post('/sandbox', sValidator('json', SandboxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sandbox/:sandboxId',
    sValidator(
      'param',
      v.object({ sandboxId: v.pipe(v.nullable(v.string()), v.description('Sandbox Id')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox/:sandboxId',
    sValidator(
      'param',
      v.object({ sandboxId: v.pipe(v.nullable(v.string()), v.description('Sandbox Id')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
