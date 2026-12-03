import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const convertHandler = new Hono()
  .get(
    '/convert',
    tbValidator('query', Type.Object({ url: Type.String({ format: 'uri' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/convert',
    tbValidator(
      'form',
      Type.Object({
        filename: Type.Optional(Type.String({ description: 'The file to upload and convert' })),
        source: Type.Optional(
          Type.String({ description: 'The text of a Swagger 2.0 definition to convert' }),
        ),
        validate: Type.Optional(Type.Literal('on')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
