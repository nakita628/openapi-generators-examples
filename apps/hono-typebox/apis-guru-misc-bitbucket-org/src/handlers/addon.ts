import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const addonHandler = new Hono()
  .put('/addon', (c) => { throw new Error('Not implemented') })
  .delete('/addon', (c) => { throw new Error('Not implemented') })
  .get('/addon/linkers', (c) => { throw new Error('Not implemented') })
  .get(
    '/addon/linkers/:linker_key',
    tbValidator('param', Type.Object({ linker_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addon/linkers/:linker_key/values',
    tbValidator('param', Type.Object({ linker_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/addon/linkers/:linker_key/values',
    tbValidator('param', Type.Object({ linker_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addon/linkers/:linker_key/values',
    tbValidator('param', Type.Object({ linker_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addon/linkers/:linker_key/values',
    tbValidator('param', Type.Object({ linker_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addon/linkers/:linker_key/values/:value_id',
    tbValidator(
      'param',
      Type.Object({
        linker_key: Type.String(),
        value_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addon/linkers/:linker_key/values/:value_id',
    tbValidator(
      'param',
      Type.Object({
        linker_key: Type.String(),
        value_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
