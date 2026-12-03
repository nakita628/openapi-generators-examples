import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'pin_filter?': PinFilterSchema,
        'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_protected_pins?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'pin_type?': PinTypeSchema,
        'creative_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CreativeTypeSchema).array(),
        ),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'domain?': 'string',
        'domains?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 100')),
        ),
        'include_product_tag_obj?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins',
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', PinCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/analytics',
    sValidator(
      'query',
      type({
        pin_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
        ),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'app_types?': "'ALL' | 'MOBILE' | 'TABLET' | 'WEB'",
        metric_types: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MultiPinsAnalyticsMetricTypesItemSchema).array(),
        ),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id',
    sValidator('param', type({ pin_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pins/:pin_id',
    sValidator('param', type({ pin_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pins/:pin_id',
    sValidator('param', type({ pin_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', PinUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id/analytics',
    sValidator('param', type({ pin_id: 'string' })),
    sValidator(
      'query',
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'app_types?': "'ALL' | 'MOBILE' | 'TABLET' | 'WEB'",
        metric_types: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(QuerypinanalyticsmetrictypesItemsSchema).array(),
        ),
        'split_field?': "'NO_SPLIT' | 'APP_TYPE'",
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pins/:pin_id/product_tags',
    sValidator('param', type({ pin_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/product_tags',
    sValidator('param', type({ pin_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', ProductTagsBulkAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/product_tags/bulk-delete',
    sValidator('param', type({ pin_id: type('string').and(/^\d+$/) })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', ProductTagsBulkDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pins/:pin_id/save',
    sValidator('param', type({ pin_id: 'string' })),
    sValidator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    sValidator('json', PinsSaveRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
