import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AiDisclosuresSchema,
  AiDisclosuresUpdateSchema,
  CarouselSlotSchema,
  CreativeTypeSchema,
  MultiPinsAnalyticsMetricTypesItemSchema,
  PinAnalyticsResponseSchema,
  PinFilterSchema,
  PinMediaSourceSchema,
  PinSchema,
  PinTypeSchema,
  PinterestLibIntegerFormatTypeSchema,
  ProductTagItemSchema,
  ProductTagsResponseSchema,
  QuerypinanalyticsmetrictypesItemsSchema,
} from '../components'

const t = initTRPC.create()

export const pinsRouter = t.router({
  getPins: t.procedure
    .input(
      type({
        'pin_filter?': PinFilterSchema,
        'pin_metrics?': 'boolean',
        'include_protected_pins?': 'boolean',
        'pin_type?': PinTypeSchema,
        'creative_types?': type(CreativeTypeSchema).array(),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'domain?': 'string',
        'domains?': type('string[]').and(type('1 <= unknown[] <= 100')),
        'include_product_tag_obj?': 'boolean',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(PinSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPins: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'ai_disclosures?': AiDisclosuresSchema.describe(
          'AI disclosure declarations the creator has made about this Pin.',
        ),
        'alt_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        ).or('null'),
        'board_id?': type('string').and(/^\d+$/).describe('The board to which this Pin belongs.'),
        'board_section_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe('The board section to which this Pin belongs.'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'),
          ),
        ).or('null'),
        'dominant_color?': type('string | null').describe(
          'Dominant pin color. Hex number, e.g. `#6E7874`.',
        ),
        'is_removable?': type('boolean | null').describe(
          'If you set it to `true`, the Pin becomes ad-only and is automatically added to an "Ad-only Pins" board; so, you do not have to specify a `board_id`.\n**Note:** Ad-only pins cannot be repinned.',
        ),
        'link?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
          ),
        ).or('null'),
        'media_source?': PinMediaSourceSchema,
        'parent_pin_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe(
            'The source pin id if this pin was saved from another pin. [Learn more](https://help.pinterest.com/article/save-pins-on-pinterest).',
          ),
        'sponsor_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe(
            'The sponsor account id to request paid partnership from.  Currently the field is only available to a list of users in a closed beta.',
          ),
        'title?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(PinSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsAnalytics: t.procedure
    .input(
      type({
        pin_ids: type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'app_types?': "'ALL' | 'MOBILE' | 'TABLET' | 'WEB'",
        metric_types: type(MultiPinsAnalyticsMetricTypesItemSchema).array(),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(type({ '[string]': PinAnalyticsResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsPinId: t.procedure
    .input(
      type({
        pin_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'pin_metrics?': 'boolean',
      }),
    )
    .output(PinSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePinsPinId: t.procedure
    .input(
      type({
        pin_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(PinSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPinsPinId: t.procedure
    .input(
      type({
        pin_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'ai_disclosures?': AiDisclosuresUpdateSchema.describe(
          'AI disclosure declarations the creator has made about this Pin.',
        ),
        'alt_text?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        ).or('null'),
        'board_id?': type('string').and(/^\d+$/).describe('The board to which this Pin belongs.'),
        'board_section_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe('The board section to which this Pin belongs.'),
        'carousel_slots?': type(CarouselSlotSchema).array().describe('Carousel Pin slots data.'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'),
          ),
        ).or('null'),
        'link?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
          ),
        ).or('null'),
        'title?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(PinSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsPinIdAnalytics: t.procedure
    .input(
      type({
        pin_id: 'string',
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'app_types?': "'ALL' | 'MOBILE' | 'TABLET' | 'WEB'",
        metric_types: type(QuerypinanalyticsmetrictypesItemsSchema).array(),
        'split_field?': "'NO_SPLIT' | 'APP_TYPE'",
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(PinAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPinsPinIdProductTags: t.procedure
    .input(
      type({
        pin_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(ProductTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsPinIdProductTags: t.procedure
    .input(
      type({
        pin_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        product_tags: type(type(ProductTagItemSchema).array())
          .and(type('1 <= unknown[] <= 24'))
          .describe('List of product tags to add. Maximum 24 items allowed.'),
      }),
    )
    .output(ProductTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsPinIdProductTagsBulkDelete: t.procedure
    .input(
      type({
        pin_id: type('string').and(/^\d+$/),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        product_tags: type(type(ProductTagItemSchema).array())
          .and(type('1 <= unknown[] <= 24'))
          .describe('List of product tags to delete.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsPinIdSave: t.procedure
    .input(
      type({
        pin_id: 'string',
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'board_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe('Unique identifier of the board to which the pin will be saved.'),
        'board_section_id?': type(type('string').and(/^\d+$/))
          .or('null')
          .describe('Unique identifier of the board section to which the pin will be saved.'),
      }),
    )
    .output(PinSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
