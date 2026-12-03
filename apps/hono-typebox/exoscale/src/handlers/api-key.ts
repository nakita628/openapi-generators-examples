import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiKeyHandler = new Hono()
  .get('/api-key', (c) => { throw new Error('Not implemented') })
  .post(
    '/api-key',
    tbValidator(
      'json',
      Type.Object({
        'role-id': Type.String({ format: 'uuid', description: 'IAM API Key Role ID' }),
        name: Type.String({ minLength: 1, maxLength: 255, description: 'IAM API Key Name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api-key/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/api-key/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
