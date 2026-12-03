import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TaxCreateInputSchema, TaxUpdateInputSchema } from '../components'

export const taxesHandler = new Hono()
  .get(
    '/taxes',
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
  .post('/taxes', tbValidator('json', TaxCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/taxes/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['french_standard_vat'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/taxes/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['french_standard_vat'] }) })),
    tbValidator('json', TaxUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/taxes/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['french_standard_vat'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
