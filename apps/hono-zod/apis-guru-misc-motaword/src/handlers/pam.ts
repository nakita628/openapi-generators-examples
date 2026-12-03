import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PamMessageSchema } from '../components'

export const pamHandler = new Hono()
  .post('/pam/chat', sValidator('json', PamMessageSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/pam/profiles/client/:clientId',
    sValidator('param', z.object({ clientId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pam/projects/:projectId/completion-report',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
