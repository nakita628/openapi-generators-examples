import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { VariableSchema } from '../components'

export const variablesHandler = new Hono()
  .get(
    '/variables',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/variables', tbValidator('json', VariableSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/variables/:variable_key',
    tbValidator('param', Type.Object({ variable_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variable_key',
    tbValidator('param', Type.Object({ variable_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/variables/:variable_key',
    tbValidator('param', Type.Object({ variable_key: Type.String() })),
    tbValidator('query', Type.Object({ update_mask: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
