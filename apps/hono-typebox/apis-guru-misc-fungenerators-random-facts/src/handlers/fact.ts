import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const factHandler = new Hono()
  .get('/fact', tbValidator('query', Type.Object({ id: Type.Optional(Type.String()) })), (c) => { throw new Error('Not implemented') })
  .put(
    '/fact',
    tbValidator(
      'query',
      Type.Object({
        fact: Type.String(),
        category: Type.String(),
        subcategory: Type.String(),
        tags: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/fact', tbValidator('query', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/fact/categories',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/fod',
    tbValidator('query', Type.Object({ category: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/fact/fod/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/fact/numbers',
    tbValidator(
      'query',
      Type.Object({
        number: Codec(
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
  .get(
    '/fact/onthisday/born',
    tbValidator(
      'query',
      Type.Object({ month: Type.Optional(Type.String()), day: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/died',
    tbValidator(
      'query',
      Type.Object({ month: Type.Optional(Type.String()), day: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/event',
    tbValidator(
      'query',
      Type.Object({ month: Type.Optional(Type.String()), day: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/random',
    tbValidator(
      'query',
      Type.Object({
        category: Type.Optional(Type.String()),
        subcategory: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        category: Type.Optional(Type.String()),
        subcategory: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
