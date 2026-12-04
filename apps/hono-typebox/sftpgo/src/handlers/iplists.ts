import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { IPListTypeSchema, IPListEntrySchema } from '../components'

export const iplistsHandler = new Hono()
  .get(
    '/iplists/:type',
    tbValidator('param', Type.Object({ type: IPListTypeSchema })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        from: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], { examples: ['ASC'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/iplists/:type',
    tbValidator('param', Type.Object({ type: IPListTypeSchema })),
    tbValidator('json', IPListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/iplists/:type/:ipornet',
    tbValidator('param', Type.Object({ type: IPListTypeSchema, ipornet: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iplists/:type/:ipornet',
    tbValidator('param', Type.Object({ type: IPListTypeSchema, ipornet: Type.String() })),
    tbValidator('json', IPListEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/iplists/:type/:ipornet',
    tbValidator('param', Type.Object({ type: IPListTypeSchema, ipornet: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
