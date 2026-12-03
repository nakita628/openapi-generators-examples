import { t, type UnwrapSchema } from 'elysia'
import { PinSchema, PinAnalyticsResponseSchema } from '../../components/schemas'

export const PinsModel = {
  pinsListQuery: t.Object({
    pin_filter: t.Optional(
      t.UnionEnum(['exclude_native', 'exclude_repins', 'has_been_promoted'], {
        default: undefined,
      }),
    ),
    pin_metrics: t.Optional(t.Boolean({ default: false })),
    include_protected_pins: t.Optional(t.Boolean({ default: false })),
    pin_type: t.Optional(t.Literal('PRIVATE')),
    creative_types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'REGULAR',
            'VIDEO',
            'SHOPPING',
            'CAROUSEL',
            'MAX_VIDEO',
            'SHOP_THE_PIN',
            'COLLECTION',
            'IDEA',
            'SHOWCASE',
            'QUIZ',
            'COLLAGE',
            'MAX_WIDTH_REGULAR_COLLECTION',
            'MAX_WIDTH_VIDEO_COLLECTION',
            'APP',
            'CTV_VIDEO',
            'SEARCH_TEXT_AD',
          ],
          {
            title: 'CreativeType enum used ads',
            description:
              'Ad creative type enum.\n**Note:** SHOP_THE_PIN has been deprecated. Please use COLLECTION instead.',
            default: undefined,
          },
        ),
      ),
    ),
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
    domain: t.Optional(t.String()),
    domains: t.Optional(t.Array(t.String(), { minItems: 1, maxItems: 100 })),
    include_product_tag_obj: t.Optional(t.Boolean()),
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  pinsListResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(PinSchema),
  }),
  pinsCreateQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  multiPinsAnalyticsQuery: t.Object({
    pin_ids: t.Array(t.String({ pattern: '^\\d+$' }), { minItems: 1, maxItems: 100 }),
    start_date: t.Date(),
    end_date: t.Date(),
    app_types: t.Optional(t.UnionEnum(['ALL', 'MOBILE', 'TABLET', 'WEB'], { default: 'ALL' })),
    metric_types: t.Array(
      t.UnionEnum(
        [
          'IMPRESSION',
          'OUTBOUND_CLICK',
          'PIN_CLICK',
          'SAVE',
          'SAVE_RATE',
          'TOTAL_COMMENTS',
          'TOTAL_REACTIONS',
          'USER_FOLLOW',
          'PROFILE_VISIT',
          'VIDEO_MRC_VIEW',
          'VIDEO_10S_VIEW',
          'QUARTILE_95_PERCENT_VIEW',
          'VIDEO_V50_WATCH_TIME',
          'VIDEO_START',
          'VIDEO_AVG_WATCH_TIME',
        ],
        { description: 'Pin metric type for multi-pin analytics', default: undefined },
      ),
    ),
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  multiPinsAnalyticsResponse200: t.Record(t.String(), PinAnalyticsResponseSchema),
  pinsGetParams: t.Object({ pin_id: t.String({ pattern: '^\\d+$' }) }),
  pinsGetQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
    pin_metrics: t.Optional(t.Boolean({ default: false })),
  }),
  pinsDeleteParams: t.Object({ pin_id: t.String({ pattern: '^\\d+$' }) }),
  pinsDeleteQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  pinsUpdateParams: t.Object({ pin_id: t.String({ pattern: '^\\d+$' }) }),
  pinsUpdateQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  pinsAnalyticsParams: t.Object({ pin_id: t.String() }),
  pinsAnalyticsQuery: t.Object({
    start_date: t.Date(),
    end_date: t.Date(),
    app_types: t.Optional(t.UnionEnum(['ALL', 'MOBILE', 'TABLET', 'WEB'], { default: 'ALL' })),
    metric_types: t.Array(
      t.Union([
        t.UnionEnum(
          [
            'IMPRESSION',
            'OUTBOUND_CLICK',
            'PIN_CLICK',
            'SAVE',
            'SAVE_RATE',
            'TOTAL_COMMENTS',
            'TOTAL_REACTIONS',
            'USER_FOLLOW',
            'PROFILE_VISIT',
          ],
          { description: 'Standard Pin metric types', default: undefined },
        ),
        t.UnionEnum(
          [
            'IMPRESSION',
            'OUTBOUND_CLICK',
            'PIN_CLICK',
            'SAVE',
            'SAVE_RATE',
            'VIDEO_MRC_VIEW',
            'VIDEO_10S_VIEW',
            'QUARTILE_95_PERCENT_VIEW',
            'VIDEO_V50_WATCH_TIME',
            'VIDEO_START',
            'VIDEO_AVG_WATCH_TIME',
            'TOTAL_COMMENTS',
            'TOTAL_REACTIONS',
          ],
          { description: 'Video Pin metric types', default: undefined },
        ),
      ]),
    ),
    split_field: t.Optional(t.UnionEnum(['NO_SPLIT', 'APP_TYPE'], { default: 'NO_SPLIT' })),
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  productTagsListParams: t.Object({ pin_id: t.String({ pattern: '^\\d+$' }) }),
  productTagsListQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  productTagsBulkAddParams: t.Object({ pin_id: t.String({ pattern: '^\\d+$' }) }),
  productTagsBulkAddQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  productTagsBulkDeleteParams: t.Object({ pin_id: t.String({ pattern: '^\\d+$' }) }),
  productTagsBulkDeleteQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  pinsSaveParams: t.Object({ pin_id: t.String() }),
  pinsSaveQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
} as const

export type PinsModel = { [k in keyof typeof PinsModel]: UnwrapSchema<(typeof PinsModel)[k]> }
