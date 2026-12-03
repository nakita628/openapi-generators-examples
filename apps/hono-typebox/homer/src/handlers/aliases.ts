import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AliasStructSchema } from '../components'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    tbValidator(
      'query',
      Type.Object({
        'page[limit]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[cursor]': Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        'filter[alias]': Type.Optional(Type.String()),
        'filter[ip]': Type.Optional(Type.String()),
        'filter[capture_id]': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/aliases', tbValidator('json', AliasStructSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/aliases/:aliasId',
    tbValidator('param', Type.Object({ aliasId: Type.String() })),
    tbValidator('json', AliasStructSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases/:aliasId',
    tbValidator('param', Type.Object({ aliasId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
