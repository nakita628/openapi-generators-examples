import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  QuerypinanalyticsmetrictypesItemsSchema,
} from '../components'

export const pinsHandler = new Hono()
  .get(
    '/pins',
    sValidator(
      'query',
      v.object({
        pin_filter: v.optional(PinFilterSchema),
        pin_metrics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_protected_pins: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        pin_type: v.optional(PinTypeSchema),
        creative_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CreativeTypeSchema),
          ),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        domain: v.optional(v.string()),
        domains: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(100),
          ),
        ),
        include_product_tag_obj: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        bookmark: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', PinCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/analytics',
    sValidator(
      'query',
      v.object({
        pin_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PinterestLibIntegerFormatTypeSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        app_types: v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL'),
        metric_types: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MultiPinsAnalyticsMetricTypesItemSchema),
        ),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id',
    sValidator('param', v.object({ pin_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.object({
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
        pin_metrics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pins/:pin_id',
    sValidator('param', v.object({ pin_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pins/:pin_id',
    sValidator('param', v.object({ pin_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', PinUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id/analytics',
    sValidator('param', v.object({ pin_id: v.string() })),
    sValidator(
      'query',
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        app_types: v.optional(v.picklist(['ALL', 'MOBILE', 'TABLET', 'WEB']), 'ALL'),
        metric_types: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(QuerypinanalyticsmetrictypesItemsSchema),
        ),
        split_field: v.optional(v.picklist(['NO_SPLIT', 'APP_TYPE']), 'NO_SPLIT'),
        ad_account_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id/product_tags',
    sValidator('param', v.object({ pin_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/product_tags',
    sValidator('param', v.object({ pin_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', ProductTagsBulkAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/product_tags/bulk-delete',
    sValidator('param', v.object({ pin_id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', ProductTagsBulkDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/save',
    sValidator('param', v.object({ pin_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', PinsSaveRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
