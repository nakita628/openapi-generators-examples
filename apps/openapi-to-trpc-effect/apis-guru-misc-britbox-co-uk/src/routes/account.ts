import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AccountDevicesSchema,
  AccountNonceSchema,
  AccountSchema,
  AddressSchema,
  BookmarkSchema,
  DeviceSchema,
  EntitlementSchema,
  ItemListSchema,
  MediaFileSchema,
  NextPlaybackItemSchema,
  PaymentMethodSchema,
  ProfileDetailSchema,
  ProfileSummarySchema,
  PurchaseSchema,
  UserRatingSchema,
  WatchedSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(AddressSchema),
          defaultPaymentInstrumentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the payment instrument to use by default for account transactions.\n\n**DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
            }),
          ),
          defaultPaymentMethodId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the payment method to use by default for account transactions.',
            }),
          ),
          firstName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The first name of the account holder.' }),
          ),
          lastName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The last name of the account holder.' }),
          ),
          minRatingPlaybackGuard: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
            }),
          ),
          segments: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The segments an account should be placed under',
            }),
          ),
          trackingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether usage tracking is associated with an account or anonymous.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountBillingMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentMethodSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountBillingMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          makeDefault: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this payment method should become the account default when \nmaking purchases.\n\nNote that if this is the first payment method of type Card being added to an\naccount then it will become the default whether this property is true or false.\n',
            }),
          ),
          token: Schema.String.annotate({
            description:
              'The payment provider token representing a payment method, obtained by\nsubmitting payment method details to your third party provider.\n',
          }),
          type: Schema.Literal('Card').annotate({ description: 'The type of payment method.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountBillingMethodsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountBillingMethodsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountBillingPurchases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PurchaseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountBillingPurchases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          itemId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the item to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
            }),
          ),
          offerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the item offer to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
            }),
          ),
          paymentMethodId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the payment method to use.\nIf omitted, or if purchasing a plan, the default payment method will be used.\n',
            }),
          ),
          planId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identifier of the plan to purchase.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitlementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountBillingSubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          planId: Schema.optionalKey(Schema.String),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountBillingSubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountDevicesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          id: Schema.String.annotate({
            description: 'The unique identifier for this device e.g. serial number.',
          }),
          name: Schema.String.annotate({
            description: 'A human recognisable name for this device.',
          }),
          type: Schema.String.annotate({ description: 'The device type e.g. web_browser.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountDevicesAuthorization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          code: Schema.String.annotate({ description: 'The generated device authorization code.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountDevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountDevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountDevicesIdName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountEntitlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EntitlementSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountItemsIdVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          delivery: Schema.Array(Schema.Literals(['stream', 'progressive', 'download'])),
          resolution: Schema.Literals(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
          formats: Schema.optionalKey(
            Schema.Array(Schema.Literals(['mp4', 'mpd', 'hls', 'external'])),
          ),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MediaFileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountItemsIdVideosGuarded: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          delivery: Schema.Array(Schema.Literals(['stream', 'progressive', 'download'])),
          resolution: Schema.Literals(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
          formats: Schema.optionalKey(
            Schema.Array(Schema.Literals(['mp4', 'mpd', 'hls', 'external'])),
          ),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MediaFileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNonce: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountNonceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          password: Schema.String.annotate({ description: 'The new password for the account.' }),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountPin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          pin: Schema.String.annotate({ description: 'The new pin to set.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileBookmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileBookmarksList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          item_type: Schema.optionalKey(
            Schema.Literals([
              'movie',
              'show',
              'season',
              'episode',
              'program',
              'link',
              'trailer',
              'channel',
              'customAsset',
            ]),
          ),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileBookmarksItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookmarkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProfileBookmarksItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookmarkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProfileBookmarksItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileContinueWatchingList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          show_item_type: Schema.Literals(['episode', 'season', 'show']).pipe(
            Schema.withDecodingDefault(Effect.succeed('episode')),
          ),
          include: Schema.Array(Schema.Literals(['episode', 'season', 'show'])).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(12))),
          max_rating: Schema.optionalKey(Schema.String),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileItemsItemIdNext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String,
          max_rating: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.Literals(['parent', 'ancestors'])),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NextPlaybackItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileRatingsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(12))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          order_by: Schema.Literals(['date-added', 'date-modified']).pipe(
            Schema.withDecodingDefault(Effect.succeed('date-added')),
          ),
          item_type: Schema.optionalKey(
            Schema.Literals([
              'movie',
              'show',
              'season',
              'episode',
              'program',
              'link',
              'trailer',
              'channel',
              'customAsset',
            ]),
          ),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileRatingsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRatingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProfileRatingsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String,
          rating: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10),
          ),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRatingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileWatched: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, WatchedSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProfileWatched: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item_ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'itemId to delete' }),
            ).check(Schema.isMinLength(1)),
          ),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileWatchedList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(12))),
          completed: Schema.optionalKey(Schema.Boolean),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          order_by: Schema.Literals(['date-added', 'date-modified']).pipe(
            Schema.withDecodingDefault(Effect.succeed('date-added')),
          ),
          item_type: Schema.optionalKey(
            Schema.Literals([
              'movie',
              'show',
              'season',
              'episode',
              'program',
              'link',
              'trailer',
              'channel',
              'customAsset',
            ]),
          ),
          device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web_browser'))),
          sub: Schema.optionalKey(Schema.String),
          segments: Schema.optionalKey(Schema.Array(Schema.String)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileWatchedItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProfileWatchedItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String,
          position: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WatchedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The unique name of the profile.' }),
          pinEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
          }),
          purchaseEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Whether the profile can make purchases with the account payment options.',
          }),
          segments: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The segments a profile should be placed under',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          heroAutoplay: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Sets the Hero row clip auto playback enabled',
            }),
          ),
          heroWithAudio: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Sets the Hero row clip auto playback audio enabled',
            }),
          ),
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'The unique name of the profile.' }),
          ),
          pinEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
            }),
          ),
          purchaseEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the profile can make purchases with the account payment options.',
            }),
          ),
          segments: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The segments a profile should be placed under',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRequestEmailVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
