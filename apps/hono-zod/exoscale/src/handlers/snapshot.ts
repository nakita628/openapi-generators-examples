import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const snapshotHandler = new Hono()
  .post('/snapshot/:id:export', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/snapshot/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/snapshot/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/snapshot', (c) => { throw new Error('Not implemented') })
  .post(
    '/snapshot/:id:promote',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Template name' }),
        description: z
          .string()
          .max(4096)
          .meta({ description: 'Template description' })
          .exactOptional(),
        'default-user': z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template default user' })
          .exactOptional(),
        'ssh-key-enabled': z
          .boolean()
          .meta({ description: 'Enable SSH key-based login in the template' })
          .exactOptional(),
        'password-enabled': z
          .boolean()
          .meta({ description: 'Enable password-based login in the template' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
