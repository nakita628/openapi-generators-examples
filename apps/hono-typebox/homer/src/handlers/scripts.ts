import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { HepScriptUpsertSchema } from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts',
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
        'filter[profile]': Type.Optional(Type.String()),
        'filter[type]': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/scripts', tbValidator('json', HepScriptUpsertSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/:scriptId',
    tbValidator('param', Type.Object({ scriptId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/:scriptId',
    tbValidator('param', Type.Object({ scriptId: Type.String() })),
    tbValidator('json', HepScriptUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scripts/:scriptId',
    tbValidator('param', Type.Object({ scriptId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
