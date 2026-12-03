import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CssTemplateRestApiPostSchema, CssTemplateRestApiPutSchema } from '../components'

export const cssTemplateHandler = new Hono()
  .get('/css_template/', (c) => { throw new Error('Not implemented') })
  .post('/css_template/', tbValidator('json', CssTemplateRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/css_template/', (c) => { throw new Error('Not implemented') })
  .get('/css_template/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/css_template/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/css_template/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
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
  .put(
    '/css_template/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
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
    tbValidator('json', CssTemplateRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/css_template/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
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
