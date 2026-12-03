import { t, type UnwrapSchema } from 'elysia'
import {
  BoardSchema,
  FollowUserSchema,
  LinkedBusinessSchema,
  UserWebsiteSchema,
} from '../../components/schemas'

export const UserAccountModel = {
  userAccountGetQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  userAccountAnalyticsQuery: t.Object({
    start_date: t.Date(),
    end_date: t.Date(),
    from_claimed_content: t.Optional(
      t.UnionEnum(['OTHER', 'CLAIMED', 'BOTH'], { default: 'BOTH' }),
    ),
    pin_format: t.Optional(
      t.UnionEnum(
        [
          'ALL',
          'ORGANIC_IMAGE',
          'ORGANIC_PRODUCT',
          'ORGANIC_VIDEO',
          'ADS_STANDARD',
          'ADS_PRODUCT',
          'ADS_VIDEO',
          'ADS_IDEA',
        ],
        { default: 'ALL' },
      ),
    ),
    app_types: t.Optional(t.UnionEnum(['ALL', 'MOBILE', 'TABLET', 'WEB'], { default: 'ALL' })),
    content_type: t.Optional(t.UnionEnum(['ALL', 'PAID', 'ORGANIC'], { default: 'ALL' })),
    source: t.Optional(t.UnionEnum(['ALL', 'YOUR_PINS', 'OTHER_PINS'], { default: 'ALL' })),
    metric_types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ENGAGEMENT',
            'ENGAGEMENT_RATE',
            'IMPRESSION',
            'OUTBOUND_CLICK',
            'OUTBOUND_CLICK_RATE',
            'PIN_CLICK',
            'PIN_CLICK_RATE',
            'SAVE',
            'SAVE_RATE',
          ],
          { default: undefined },
        ),
      ),
    ),
    split_field: t.Optional(
      t.UnionEnum(['NO_SPLIT', 'APP_TYPE', 'OWNED_CONTENT', 'SOURCE', 'PIN_FORMAT'], {
        default: 'NO_SPLIT',
      }),
    ),
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  userAccountAnalyticsTopPinsQuery: t.Object({
    start_date: t.Date(),
    end_date: t.Date(),
    sort_by: t.UnionEnum(['ENGAGEMENT', 'SAVE', 'IMPRESSION', 'OUTBOUND_CLICK', 'PIN_CLICK'], {
      description: 'Sort metric for top pins analytics.',
      default: undefined,
    }),
    from_claimed_content: t.Optional(
      t.UnionEnum(['OTHER', 'CLAIMED', 'BOTH'], { default: 'BOTH' }),
    ),
    pin_format: t.Optional(
      t.UnionEnum(
        [
          'ALL',
          'ORGANIC_IMAGE',
          'ORGANIC_PRODUCT',
          'ORGANIC_VIDEO',
          'ADS_STANDARD',
          'ADS_PRODUCT',
          'ADS_VIDEO',
          'ADS_IDEA',
        ],
        { default: 'ALL' },
      ),
    ),
    app_types: t.Optional(t.UnionEnum(['ALL', 'MOBILE', 'TABLET', 'WEB'], { default: 'ALL' })),
    content_type: t.Optional(t.UnionEnum(['ALL', 'PAID', 'ORGANIC'], { default: 'ALL' })),
    source: t.Optional(t.UnionEnum(['ALL', 'YOUR_PINS', 'OTHER_PINS'], { default: 'ALL' })),
    metric_types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ENGAGEMENT',
            'ENGAGEMENT_RATE',
            'IMPRESSION',
            'OUTBOUND_CLICK',
            'OUTBOUND_CLICK_RATE',
            'PIN_CLICK',
            'PIN_CLICK_RATE',
            'SAVE',
            'SAVE_RATE',
          ],
          { default: undefined },
        ),
      ),
    ),
    num_of_pins: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 10 })),
    created_in_last_n_days: t.Optional(
      t
        .Transform(t.Union([t.Literal('30'), t.Literal(30)]))
        .Decode((v): 30 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  userAccountAnalyticsTopVideoPinsQuery: t.Object({
    start_date: t.Date(),
    end_date: t.Date(),
    sort_by: t.UnionEnum(
      [
        'SAVE',
        'IMPRESSION',
        'OUTBOUND_CLICK',
        'VIDEO_MRC_VIEW',
        'VIDEO_AVG_WATCH_TIME',
        'VIDEO_V50_WATCH_TIME',
        'QUARTILE_95_PERCENT_VIEW',
        'VIDEO_10S_VIEW',
        'VIDEO_START',
      ],
      { description: 'Sort metric for top video pins analytics.', default: undefined },
    ),
    from_claimed_content: t.Optional(
      t.UnionEnum(['OTHER', 'CLAIMED', 'BOTH'], { default: 'BOTH' }),
    ),
    pin_format: t.Optional(
      t.UnionEnum(
        [
          'ALL',
          'ORGANIC_IMAGE',
          'ORGANIC_PRODUCT',
          'ORGANIC_VIDEO',
          'ADS_STANDARD',
          'ADS_PRODUCT',
          'ADS_VIDEO',
          'ADS_IDEA',
        ],
        { default: 'ALL' },
      ),
    ),
    app_types: t.Optional(t.UnionEnum(['ALL', 'MOBILE', 'TABLET', 'WEB'], { default: 'ALL' })),
    content_type: t.Optional(t.UnionEnum(['ALL', 'PAID', 'ORGANIC'], { default: 'ALL' })),
    source: t.Optional(t.UnionEnum(['ALL', 'YOUR_PINS', 'OTHER_PINS'], { default: 'ALL' })),
    metric_types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'IMPRESSION',
            'SAVE',
            'VIDEO_MRC_VIEW',
            'VIDEO_AVG_WATCH_TIME',
            'VIDEO_V50_WATCH_TIME',
            'QUARTILE_95_PERCENT_VIEW',
            'VIDEO_10S_VIEW',
            'VIDEO_START',
            'OUTBOUND_CLICK',
          ],
          { default: undefined },
        ),
      ),
    ),
    num_of_pins: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 10 })),
    created_in_last_n_days: t.Optional(
      t
        .Transform(t.Union([t.Literal('30'), t.Literal(30)]))
        .Decode((v): 30 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  linkedBusinessAccountsGetResponse200: t.Array(LinkedBusinessSchema),
  followersListQuery: t.Object({
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  followersListResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(FollowUserSchema),
  }),
  userFollowingGetQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
    explicit_following: t.Optional(t.Boolean({ default: false })),
    feed_type: t.Optional(
      t.UnionEnum(['ALL', 'RANKED', 'CREATOR_ONLY', 'RANKED_CREATOR_ONLY'], {
        example: 'CREATOR_ONLY',
        title: 'UserFollowingFeedType',
        description: 'Specifies the type of followees to be kept when filtering them.',
        default: 'ALL',
      }),
    ),
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  userFollowingGetResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(FollowUserSchema),
  }),
  boardsUserFollowsListQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
    explicit_following: t.Optional(t.Boolean({ default: false })),
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  boardsUserFollowsListResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(BoardSchema),
  }),
  followUserUpdateParams: t.Object({ username: t.String({ pattern: '(?!^\\d+$)^.+$' }) }),
  userWebsitesGetQuery: t.Object({
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  userWebsitesGetResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(UserWebsiteSchema),
  }),
  verifyWebsiteUpdateQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  unverifyWebsiteDeleteQuery: t.Object({ website: t.String() }),
  websiteVerificationGetQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
} as const

export type UserAccountModel = {
  [k in keyof typeof UserAccountModel]: UnwrapSchema<(typeof UserAccountModel)[k]>
}
