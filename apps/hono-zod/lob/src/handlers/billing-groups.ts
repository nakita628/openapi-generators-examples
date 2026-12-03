import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DateFilterSchema,
  BgIdSchema,
  BillingGroupBaseSchema,
  BillingGroupEditableSchema,
} from '../components'

export const billingGroupsHandler = new Hono()
  .get('/billing_groups/:bg_id', sValidator('param', z.object({ bg_id: BgIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/billing_groups/:bg_id',
    sValidator('param', z.object({ bg_id: BgIdSchema })),
    sValidator('json', BillingGroupBaseSchema),
    sValidator('form', BillingGroupBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing_groups',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        date_modified: DateFilterSchema.exactOptional(),
        sort_by: z
          .intersection(
            z.object({
              date_created: z.enum(['asc', 'desc']).exactOptional(),
              date_modified: z.enum(['asc', 'desc']).exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing_groups',
    sValidator('json', BillingGroupEditableSchema),
    sValidator('form', BillingGroupEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
