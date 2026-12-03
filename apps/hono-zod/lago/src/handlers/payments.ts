import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaymentCreateInputSchema } from '../components'

export const paymentsHandler = new Hono()
  .get(
    '/payments',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        invoice_id: z
          .uuid()
          .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/payments', sValidator('json', PaymentCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/payments/:lago_id',
    sValidator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
