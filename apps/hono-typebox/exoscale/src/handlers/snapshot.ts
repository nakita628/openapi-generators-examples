import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const snapshotHandler = new Hono()
  .post(
    '/snapshot/:id:export',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshot/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshot/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/snapshot', (c) => { throw new Error('Not implemented') })
  .post(
    '/snapshot/:id:promote',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ minLength: 1, maxLength: 255, description: 'Template name' }),
        description: Type.Optional(
          Type.String({ maxLength: 4096, description: 'Template description' }),
        ),
        'default-user': Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'Template default user' }),
        ),
        'ssh-key-enabled': Type.Optional(
          Type.Boolean({ description: 'Enable SSH key-based login in the template' }),
        ),
        'password-enabled': Type.Optional(
          Type.Boolean({ description: 'Enable password-based login in the template' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
