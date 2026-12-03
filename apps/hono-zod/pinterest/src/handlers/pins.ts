import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreativeTypeSchema,
  MultiPinsAnalyticsMetricTypesItemSchema,
  PinCreateSchema,
  PinFilterSchema,
  PinTypeSchema,
  PinUpdateSchema,
  PinsSaveRequestCreateSchema,
  PinterestLibIntegerFormatTypeSchema,
  ProductTagsBulkAddRequestSchema,
  ProductTagsBulkDeleteRequestSchema,
  StandardPinMetricTypesSchema,
  VideoPinMetricTypesSchema,
} from '../components'

export const pinsHandler = new Hono()
  .get(
    '/pins',
    sValidator(
      'query',
      z.object({
        pin_filter: PinFilterSchema.exactOptional(),
        pin_metrics: z.stringbool().default(false).exactOptional(),
        include_protected_pins: z.stringbool().default(false).exactOptional(),
        pin_type: PinTypeSchema.exactOptional(),
        creative_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreativeTypeSchema),
          )
          .exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        domain: z.string().exactOptional(),
        domains: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1).max(100),
          )
          .exactOptional(),
        include_product_tag_obj: z.stringbool().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins',
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', PinCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/analytics',
    sValidator(
      'query',
      z.object({
        pin_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(100),
        ),
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        metric_types: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MultiPinsAnalyticsMetricTypesItemSchema),
        ),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id',
    sValidator('param', z.object({ pin_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
        pin_metrics: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pins/:pin_id',
    sValidator('param', z.object({ pin_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pins/:pin_id',
    sValidator('param', z.object({ pin_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', PinUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id/analytics',
    sValidator('param', z.object({ pin_id: z.string() })),
    sValidator(
      'query',
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        app_types: z.enum(['ALL', 'MOBILE', 'TABLET', 'WEB']).default('ALL').exactOptional(),
        metric_types: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.union([StandardPinMetricTypesSchema, VideoPinMetricTypesSchema])),
        ),
        split_field: z.enum(['NO_SPLIT', 'APP_TYPE']).default('NO_SPLIT').exactOptional(),
        ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id/product_tags',
    sValidator('param', z.object({ pin_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/product_tags',
    sValidator('param', z.object({ pin_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', ProductTagsBulkAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/product_tags/bulk-delete',
    sValidator('param', z.object({ pin_id: z.string().regex(/^\d+$/) })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', ProductTagsBulkDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/save',
    sValidator('param', z.object({ pin_id: z.string() })),
    sValidator(
      'query',
      z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
    ),
    sValidator('json', PinsSaveRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
