import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sshKeyHandler = new Hono()
  .get('/ssh-key/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/ssh-key/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/ssh-key', (c) => { throw new Error('Not implemented') })
  .post(
    '/ssh-key',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          pattern: '^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$',
          description: 'SSH key name',
        }),
        'public-key': Type.String({ description: 'Public key value' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
