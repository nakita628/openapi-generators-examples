import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const getHandler = new Hono()
  .get('/get/delay', tbValidator('header', Type.Object({ 'user-agent': Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/get/id/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'user-agent': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/list/:page',
    tbValidator(
      'param',
      Type.Object({
        page: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('header', Type.Object({ 'user-agent': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/uuid/:uuid',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'user-agent': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
