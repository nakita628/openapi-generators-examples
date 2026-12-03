import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { OverlayCreateSchema, OverlayUpdateSchema } from '../components'

export const overlaysHandler = new Hono()
  .get(
    '/overlays',
    tbValidator(
      'query',
      Type.Object({
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/overlays', tbValidator('json', OverlayCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/overlays/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^\\d+$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/overlays/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^\\d+$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/overlays/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^\\d+$' }) })),
    tbValidator('json', OverlayUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
