import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const validateHandler = new Hono()
  .get(
    '/validate',
    tbValidator('query', Type.Object({ url: Type.String({ format: 'uri' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/validate',
    tbValidator(
      'form',
      Type.Object({
        filename: Type.Optional(Type.String({ description: 'The file to upload and validate' })),
        source: Type.Optional(
          Type.String({ description: 'The text of an OpenAPI 3.0.x definition to validate' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
