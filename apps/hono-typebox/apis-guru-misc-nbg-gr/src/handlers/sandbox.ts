import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SandboxSchema, SandboxRequestSchema } from '../components'

export const sandboxHandler = new Hono()
  .put('/sandbox', tbValidator('json', SandboxSchema), (c) => { throw new Error('Not implemented') })
  .post('/sandbox', tbValidator('json', SandboxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sandbox/:sandboxId',
    tbValidator(
      'param',
      Type.Object({
        sandboxId: Type.Union([Type.String({ description: 'Sandbox Id' }), Type.Null()]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox/:sandboxId',
    tbValidator(
      'param',
      Type.Object({
        sandboxId: Type.Union([Type.String({ description: 'Sandbox Id' }), Type.Null()]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
