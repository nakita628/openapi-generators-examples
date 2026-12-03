import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SandboxSchema, SandboxRequestSchema } from '../components'

export const sandboxHandler = new Hono()
  .put('/sandbox', sValidator('json', SandboxSchema), (c) => { throw new Error('Not implemented') })
  .post('/sandbox', sValidator('json', SandboxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sandbox/:sandboxId',
    sValidator(
      'param',
      z.object({ sandboxId: z.string().nullable().meta({ description: 'Sandbox Id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox/:sandboxId',
    sValidator(
      'param',
      z.object({ sandboxId: z.string().nullable().meta({ description: 'Sandbox Id' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
