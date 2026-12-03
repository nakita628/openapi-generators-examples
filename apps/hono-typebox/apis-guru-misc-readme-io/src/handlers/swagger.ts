import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const swaggerHandler = new Hono()
  .post(
    '/swagger',
    tbValidator(
      'form',
      Type.Object({ swagger: Type.Optional(Type.String({ description: 'Swagger file' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/swagger/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'form',
      Type.Object({ swagger: Type.Optional(Type.String({ description: 'Swagger file' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/swagger/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
