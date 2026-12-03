import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { FeatureCreateInputSchema, FeatureUpdateInputSchema } from '../components'

export const featuresHandler = new Hono()
  .get(
    '/features',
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
        search_term: Type.Optional(Type.String({ examples: ['seats'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/features', tbValidator('json', FeatureCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/features/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['seats'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/features/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['seats'] }) })),
    tbValidator('json', FeatureUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['seats'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code/privileges/:privilege_code',
    tbValidator(
      'param',
      Type.Object({
        code: Type.String({ examples: ['seats'] }),
        privilege_code: Type.String({ examples: ['max_admins'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
