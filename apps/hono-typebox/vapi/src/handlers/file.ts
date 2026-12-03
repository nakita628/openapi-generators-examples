import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateFileDTOSchema, UpdateFileDTOSchema } from '../components'

export const fileHandler = new Hono()
  .get(
    '/file',
    tbValidator(
      'query',
      Type.Object({
        purpose: Type.Optional(
          Type.Union([
            Type.Literal('assistant'),
            Type.Literal('composer-attachment'),
            Type.Literal('knowledge-base-v2'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/file', tbValidator('form', CreateFileDTOSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/file/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/file/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/file/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateFileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
