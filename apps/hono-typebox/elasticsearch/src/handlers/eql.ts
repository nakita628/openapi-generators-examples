import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TypesIdSchema, TypesDurationSchema } from '../components'

export const eqlHandler = new Hono()
  .get(
    '/_eql/search/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        keep_alive: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '5d' })),
        wait_for_completion_timeout: Type.Optional(TypesDurationSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_eql/search/:id', tbValidator('param', Type.Object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/_eql/search/status/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
