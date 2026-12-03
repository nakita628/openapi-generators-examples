import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CustomPageSchema } from '../components'

export const custompagesHandler = new Hono()
  .get(
    '/custompages',
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/custompages', tbValidator('json', CustomPageSchema), (c) => { throw new Error('Not implemented') })
  .get('/custompages/:slug', tbValidator('param', Type.Object({ slug: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/custompages/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator('json', CustomPageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custompages/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
