import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const addonHandler = new Hono()
  .put('/addon', (c) => { throw new Error('Not implemented') })
  .delete('/addon', (c) => { throw new Error('Not implemented') })
  .get('/addon/linkers', (c) => { throw new Error('Not implemented') })
  .get(
    '/addon/linkers/:linker_key',
    sValidator('param', v.object({ linker_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addon/linkers/:linker_key/values',
    sValidator('param', v.object({ linker_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/addon/linkers/:linker_key/values',
    sValidator('param', v.object({ linker_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addon/linkers/:linker_key/values',
    sValidator('param', v.object({ linker_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addon/linkers/:linker_key/values',
    sValidator('param', v.object({ linker_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addon/linkers/:linker_key/values/:value_id',
    sValidator(
      'param',
      v.object({
        linker_key: v.string(),
        value_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addon/linkers/:linker_key/values/:value_id',
    sValidator(
      'param',
      v.object({
        linker_key: v.string(),
        value_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
