import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LinkCreateRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/payment-links',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .exactOptional(),
        merchantId: z.string().regex(/[0-9]+/),
        accountId: z.string().regex(/[0-9]+/),
        portalId: z.string().regex(/[0-9]+/),
        mode: z.string().regex(/live|test/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/payment-links', sValidator('json', LinkCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/payment-links/:linkId',
    sValidator(
      'param',
      z.object({ linkId: z.string().regex(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-links/:linkId',
    sValidator(
      'param',
      z.object({ linkId: z.string().regex(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/) }),
    ),
    sValidator('json', LinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
