import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { LinkCreateRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/payment-links',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        merchantId: Type.String({ pattern: '[0-9]+' }),
        accountId: Type.String({ pattern: '[0-9]+' }),
        portalId: Type.String({ pattern: '[0-9]+' }),
        mode: Type.String({ pattern: 'live|test' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/payment-links', tbValidator('json', LinkCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/payment-links/:linkId',
    tbValidator(
      'param',
      Type.Object({ linkId: Type.String({ pattern: '[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-links/:linkId',
    tbValidator(
      'param',
      Type.Object({ linkId: Type.String({ pattern: '[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}' }) }),
    ),
    tbValidator('json', LinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
