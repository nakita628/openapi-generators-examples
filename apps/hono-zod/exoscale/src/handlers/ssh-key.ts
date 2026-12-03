import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sshKeyHandler = new Hono()
  .get('/ssh-key/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/ssh-key/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/ssh-key', (c) => { throw new Error('Not implemented') })
  .post(
    '/ssh-key',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)
          .meta({ description: 'SSH key name' }),
        'public-key': z.string().meta({ description: 'Public key value' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
