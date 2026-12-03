import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { HepsubSchemaSchema } from '../components'

export const hepsubsHandler = new Hono()
  .get(
    '/hepsubs',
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
        'filter[profile]': Type.Optional(Type.String()),
        'filter[hepid]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[hep_alias]': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/hepsubs', tbValidator('json', HepsubSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/hepsubs/:hepsubId',
    tbValidator('param', Type.Object({ hepsubId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hepsubs/:hepsubId',
    tbValidator('param', Type.Object({ hepsubId: Type.String() })),
    tbValidator('json', HepsubSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hepsubs/:hepsubId',
    tbValidator('param', Type.Object({ hepsubId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
