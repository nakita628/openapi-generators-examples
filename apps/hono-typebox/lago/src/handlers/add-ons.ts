import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AddOnCreateInputSchema, AddOnUpdateInputSchema } from '../components'

export const addOnsHandler = new Hono()
  .get(
    '/add_ons',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
  .post('/add_ons', tbValidator('json', AddOnCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/add_ons/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['setup_fee'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/add_ons/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['setup_fee'] }) })),
    tbValidator('json', AddOnUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/add_ons/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['setup_fee'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
