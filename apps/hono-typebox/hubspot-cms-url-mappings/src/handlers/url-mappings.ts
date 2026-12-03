import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UrlMappingSchema } from '../components'

export const urlMappingsHandler = new Hono()
  .get('/url-mappings/2026-09/url-mappings', (c) => { throw new Error('Not implemented') })
  .post('/url-mappings/2026-09/url-mappings', tbValidator('json', UrlMappingSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/url-mappings/2026-09/url-mappings/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
    '/url-mappings/2026-09/url-mappings/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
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
