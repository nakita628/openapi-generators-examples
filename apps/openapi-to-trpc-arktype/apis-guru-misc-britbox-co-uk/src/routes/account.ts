import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccount: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        'address?': AddressSchema,
        'defaultPaymentInstrumentId?': type('string').describe(
          'The id of the payment instrument to use by default for account transactions.\n\n**DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
        ),
        'defaultPaymentMethodId?': type('string').describe(
          'The id of the payment method to use by default for account transactions.',
        ),
        'firstName?': type('string').describe('The first name of the account holder.'),
        'lastName?': type('string').describe('The last name of the account holder.'),
        'minRatingPlaybackGuard?': type('string').describe(
          'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
        ),
        'segments?': type('string[]').describe('The segments an account should be placed under'),
        'trackingEnabled?': type('boolean').describe(
          'Whether usage tracking is associated with an account or anonymous.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountBillingMethods: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(type(PaymentMethodSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountBillingMethods: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        'makeDefault?': type('boolean').describe(
          'Whether this payment method should become the account default when \nmaking purchases.\n\nNote that if this is the first payment method of type Card being added to an\naccount then it will become the default whether this property is true or false.\n',
        ),
        token: type('string').describe(
          'The payment provider token representing a payment method, obtained by\nsubmitting payment method details to your third party provider.\n',
        ),
        type: type("'Card'").describe('The type of payment method.'),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountBillingMethodsId: t.procedure
    .input(
      type({
        id: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountBillingMethodsId: t.procedure
    .input(
      type({
        id: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountBillingPurchases: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(type(PurchaseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountBillingPurchases: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        'itemId?': type('string').describe(
          'The identifier of the item to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
        ),
        'offerId?': type('string').describe(
          'The identifier of the item offer to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
        ),
        'paymentMethodId?': type('string').describe(
          'The identifier of the payment method to use.\nIf omitted, or if purchasing a plan, the default payment method will be used.\n',
        ),
        'planId?': type('string').describe('The identifier of the plan to purchase.'),
      }),
    )
    .output(EntitlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountBillingSubscriptionsId: t.procedure
    .input(
      type({
        id: 'string',
        'planId?': 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountBillingSubscriptionsId: t.procedure
    .input(
      type({
        id: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountDevices: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(AccountDevicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountDevices: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        id: type('string').describe('The unique identifier for this device e.g. serial number.'),
        name: type('string').describe('A human recognisable name for this device.'),
        type: type('string').describe('The device type e.g. web_browser.'),
      }),
    )
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountDevicesAuthorization: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        code: type('string').describe('The generated device authorization code.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountDevicesId: t.procedure
    .input(
      type({
        id: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountDevicesId: t.procedure
    .input(
      type({
        id: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountDevicesIdName: t.procedure
    .input(
      type({
        id: 'string',
        name: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountEntitlements: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(type(EntitlementSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountItemsIdVideos: t.procedure
    .input(
      type({
        id: 'string',
        delivery: type("'stream' | 'progressive' | 'download'").array(),
        resolution: "'HD-4K' | 'HD-1080' | 'HD-720' | 'SD' | 'External'",
        'formats?': type("'mp4' | 'mpd' | 'hls' | 'external'").array(),
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(type(MediaFileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountItemsIdVideosGuarded: t.procedure
    .input(
      type({
        id: 'string',
        delivery: type("'stream' | 'progressive' | 'download'").array(),
        resolution: "'HD-4K' | 'HD-1080' | 'HD-720' | 'SD' | 'External'",
        'formats?': type("'mp4' | 'mpd' | 'hls' | 'external'").array(),
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(type(MediaFileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountNonce: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(AccountNonceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountPassword: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        password: type('string').describe('The new password for the account.'),
        profileToken: type('string').describe('The ITV profile token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountPin: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        pin: type('string').describe('The new pin to set.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfile: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(ProfileDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileBookmarks: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(
      type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileBookmarksList: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'page_size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        'order?': "'asc' | 'desc'",
        'item_type?':
          "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(ItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileBookmarksItemId: t.procedure
    .input(
      type({
        itemId: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(BookmarkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProfileBookmarksItemId: t.procedure
    .input(
      type({
        itemId: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(BookmarkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProfileBookmarksItemId: t.procedure
    .input(
      type({
        itemId: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileContinueWatchingList: t.procedure
    .input(
      type({
        'show_item_type?': "'episode' | 'season' | 'show'",
        'include?': type("'episode' | 'season' | 'show'").array(),
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'page_size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        'max_rating?': 'string',
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(ItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileItemsItemIdNext: t.procedure
    .input(
      type({
        itemId: 'string',
        'max_rating?': 'string',
        'expand?': "'parent' | 'ancestors'",
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(NextPlaybackItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileRatings: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileRatingsList: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'page_size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        'order?': "'asc' | 'desc'",
        'order_by?': "'date-added' | 'date-modified'",
        'item_type?':
          "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(ItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileRatingsItemId: t.procedure
    .input(
      type({
        itemId: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(UserRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProfileRatingsItemId: t.procedure
    .input(
      type({
        itemId: 'string',
        rating:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(UserRatingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileWatched: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(type({ '[string]': WatchedSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProfileWatched: t.procedure
    .input(
      type({
        'item_ids?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('itemId to delete'),
          ).array(),
        ).and(type('unknown[] >= 1')),
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileWatchedList: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'page_size?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        'completed?': 'boolean',
        'order?': "'asc' | 'desc'",
        'order_by?': "'date-added' | 'date-modified'",
        'item_type?':
          "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(ItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfileWatchedItemId: t.procedure
    .input(
      type({
        itemId: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(WatchedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProfileWatchedItemId: t.procedure
    .input(
      type({
        itemId: 'string',
        position:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(WatchedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountProfiles: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        'languageCode?': type('string').describe(
          'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The unique name of the profile.'),
        'pinEnabled?': type('boolean').describe(
          'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
        ),
        'purchaseEnabled?': type('boolean').describe(
          'Whether the profile can make purchases with the account payment options.',
        ),
        'segments?': type('string[]').describe('The segments a profile should be placed under'),
      }),
    )
    .output(ProfileDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProfilesId: t.procedure
    .input(
      type({
        id: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(ProfileSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProfilesId: t.procedure
    .input(
      type({
        id: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountProfilesId: t.procedure
    .input(
      type({
        id: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
        'heroAutoplay?': type('boolean').describe('Sets the Hero row clip auto playback enabled'),
        'heroWithAudio?': type('boolean').describe(
          'Sets the Hero row clip auto playback audio enabled',
        ),
        'languageCode?': type('string').describe(
          'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The unique name of the profile.'),
        'pinEnabled?': type('boolean').describe(
          'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
        ),
        'purchaseEnabled?': type('boolean').describe(
          'Whether the profile can make purchases with the account payment options.',
        ),
        'segments?': type('string[]').describe('The segments a profile should be placed under'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRequestEmailVerification: t.procedure
    .input(
      type({
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
