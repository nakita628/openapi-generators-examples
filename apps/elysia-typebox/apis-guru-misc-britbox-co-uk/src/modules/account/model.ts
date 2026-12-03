import { t, type UnwrapSchema } from 'elysia'
import {
  EntitlementSchema,
  MediaFileSchema,
  PaymentMethodSchema,
  PurchaseSchema,
  WatchedSchema,
} from '../../components/schemas'

export const AccountModel = {
  getAccountQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  updateAccountQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getPaymentMethodsQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getPaymentMethodsResponse200: t.Array(PaymentMethodSchema),
  addPaymentMethodQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getPaymentMethodParams: t.Object({ id: t.String() }),
  getPaymentMethodQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  removePaymentMethodParams: t.Object({ id: t.String() }),
  removePaymentMethodQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getPurchasesQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getPurchasesResponse200: t.Array(PurchaseSchema),
  makePurchaseQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  updateSubscriptionParams: t.Object({ id: t.String() }),
  updateSubscriptionQuery: t.Object({
    planId: t.Optional(t.String()),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  cancelSubscriptionParams: t.Object({ id: t.String() }),
  cancelSubscriptionQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getDevicesQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  registerDeviceQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  authorizeDeviceQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getDeviceParams: t.Object({ id: t.String() }),
  getDeviceQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  deregisterDeviceParams: t.Object({ id: t.String() }),
  deregisterDeviceQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  renameDeviceParams: t.Object({ id: t.String() }),
  renameDeviceQuery: t.Object({
    name: t.String(),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getEntitlementsQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getEntitlementsResponse200: t.Array(EntitlementSchema),
  getItemMediaFilesParams: t.Object({ id: t.String() }),
  getItemMediaFilesQuery: t.Object({
    delivery: t.Array(t.UnionEnum(['stream', 'progressive', 'download'], { default: undefined })),
    resolution: t.UnionEnum(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External'], {
      default: undefined,
    }),
    formats: t.Optional(
      t.Array(t.UnionEnum(['mp4', 'mpd', 'hls', 'external'], { default: undefined })),
    ),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getItemMediaFilesResponse200: t.Array(MediaFileSchema),
  getItemMediaFilesGuardedParams: t.Object({ id: t.String() }),
  getItemMediaFilesGuardedQuery: t.Object({
    delivery: t.Array(t.UnionEnum(['stream', 'progressive', 'download'], { default: undefined })),
    resolution: t.UnionEnum(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External'], {
      default: undefined,
    }),
    formats: t.Optional(
      t.Array(t.UnionEnum(['mp4', 'mpd', 'hls', 'external'], { default: undefined })),
    ),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getItemMediaFilesGuardedResponse200: t.Array(MediaFileSchema),
  generateNonceQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  changePasswordQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  changePinQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getProfileQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getBookmarksQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getBookmarksResponse200: t.Record(t.String(), t.Date()),
  getBookmarkListQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
    page_size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 50 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    item_type: t.Optional(
      t.UnionEnum(
        [
          'movie',
          'show',
          'season',
          'episode',
          'program',
          'link',
          'trailer',
          'channel',
          'customAsset',
        ],
        { default: undefined },
      ),
    ),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getItemBookmarkParams: t.Object({ itemId: t.String() }),
  getItemBookmarkQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  bookmarkItemParams: t.Object({ itemId: t.String() }),
  bookmarkItemQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  deleteItemBookmarkParams: t.Object({ itemId: t.String() }),
  deleteItemBookmarkQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getContinueWatchingListQuery: t.Object({
    show_item_type: t.Optional(t.UnionEnum(['episode', 'season', 'show'], { default: 'episode' })),
    include: t.Optional(
      t.Array(t.UnionEnum(['episode', 'season', 'show'], { default: undefined }), { default: [] }),
    ),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    page_size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 50, default: 12 })),
    max_rating: t.Optional(t.String()),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getNextPlaybackItemParams: t.Object({ itemId: t.String() }),
  getNextPlaybackItemQuery: t.Object({
    max_rating: t.Optional(t.String()),
    expand: t.Optional(t.UnionEnum(['parent', 'ancestors'], { default: undefined })),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getRatingsQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getRatingsResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  getRatingsListQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    page_size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 50, default: 12 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    order_by: t.Optional(t.UnionEnum(['date-added', 'date-modified'], { default: 'date-added' })),
    item_type: t.Optional(
      t.UnionEnum(
        [
          'movie',
          'show',
          'season',
          'episode',
          'program',
          'link',
          'trailer',
          'channel',
          'customAsset',
        ],
        { default: undefined },
      ),
    ),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getItemRatingParams: t.Object({ itemId: t.String() }),
  getItemRatingQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  rateItemParams: t.Object({ itemId: t.String() }),
  rateItemQuery: t.Object({
    rating: t.Integer({ format: 'int32', minimum: 1, maximum: 10 }),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getWatchedQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getWatchedResponse200: t.Record(t.String(), WatchedSchema),
  deleteWatchedQuery: t.Object({
    item_ids: t.Optional(
      t.Array(t.String({ minLength: 1, description: 'itemId to delete' }), { minItems: 1 }),
    ),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getWatchedListQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    page_size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 50, default: 12 })),
    completed: t.Optional(t.Boolean()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    order_by: t.Optional(t.UnionEnum(['date-added', 'date-modified'], { default: 'date-added' })),
    item_type: t.Optional(
      t.UnionEnum(
        [
          'movie',
          'show',
          'season',
          'episode',
          'program',
          'link',
          'trailer',
          'channel',
          'customAsset',
        ],
        { default: undefined },
      ),
    ),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getItemWatchedStatusParams: t.Object({ itemId: t.String() }),
  getItemWatchedStatusQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  setItemWatchedStatusParams: t.Object({ itemId: t.String() }),
  setItemWatchedStatusQuery: t.Object({
    position: t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  createProfileQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getProfileWithIdParams: t.Object({ id: t.String() }),
  getProfileWithIdQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  deleteProfileWithIdParams: t.Object({ id: t.String() }),
  deleteProfileWithIdQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  updateProfileWithIdParams: t.Object({ id: t.String() }),
  updateProfileWithIdQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  requestEmailVerificationQuery: t.Object({
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
