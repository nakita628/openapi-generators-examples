import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountSchema,
  AnalyticsResponseSchema,
  BoardSchema,
  FollowUserSchema,
  LinkedBusinessSchema,
  QuerymetrictypesItemsSchema,
  QueryvideopinmetrictypesItemsSchema,
  TopPinsAnalyticsResponseSchema,
  TopPinsSortBySchema,
  TopVideoPinsAnalyticsResponseSchema,
  TopVideoPinsSortBySchema,
  UserFollowingFeedTypeSchema,
  UserWebsiteSchema,
  UserWebsiteVerificationSchema,
  WebsiteVerificationMethodSchema,
} from '../components'

const t = initTRPC.create()

export const userAccountRouter = t.router({
  getUserAccount: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountAnalytics: t.procedure
    .input(
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'from_claimed_content?': "'OTHER' | 'CLAIMED' | 'BOTH'",
        'pin_format?':
          "'ALL' | 'ORGANIC_IMAGE' | 'ORGANIC_PRODUCT' | 'ORGANIC_VIDEO' | 'ADS_STANDARD' | 'ADS_PRODUCT' | 'ADS_VIDEO' | 'ADS_IDEA'",
        'app_types?': "'ALL' | 'MOBILE' | 'TABLET' | 'WEB'",
        'content_type?': "'ALL' | 'PAID' | 'ORGANIC'",
        'source?': "'ALL' | 'YOUR_PINS' | 'OTHER_PINS'",
        'metric_types?': type(QuerymetrictypesItemsSchema).array(),
        'split_field?': "'NO_SPLIT' | 'APP_TYPE' | 'OWNED_CONTENT' | 'SOURCE' | 'PIN_FORMAT'",
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(AnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountAnalyticsTopPins: t.procedure
    .input(
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        sort_by: TopPinsSortBySchema,
        'from_claimed_content?': "'OTHER' | 'CLAIMED' | 'BOTH'",
        'pin_format?':
          "'ALL' | 'ORGANIC_IMAGE' | 'ORGANIC_PRODUCT' | 'ORGANIC_VIDEO' | 'ADS_STANDARD' | 'ADS_PRODUCT' | 'ADS_VIDEO' | 'ADS_IDEA'",
        'app_types?': "'ALL' | 'MOBILE' | 'TABLET' | 'WEB'",
        'content_type?': "'ALL' | 'PAID' | 'ORGANIC'",
        'source?': "'ALL' | 'YOUR_PINS' | 'OTHER_PINS'",
        'metric_types?': type(QuerymetrictypesItemsSchema).array(),
        'num_of_pins?': 'number.integer >= 1 & number.integer <= 50',
        'created_in_last_n_days?': '30',
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(TopPinsAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountAnalyticsTopVideoPins: t.procedure
    .input(
      type({
        start_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        end_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        sort_by: TopVideoPinsSortBySchema,
        'from_claimed_content?': "'OTHER' | 'CLAIMED' | 'BOTH'",
        'pin_format?':
          "'ALL' | 'ORGANIC_IMAGE' | 'ORGANIC_PRODUCT' | 'ORGANIC_VIDEO' | 'ADS_STANDARD' | 'ADS_PRODUCT' | 'ADS_VIDEO' | 'ADS_IDEA'",
        'app_types?': "'ALL' | 'MOBILE' | 'TABLET' | 'WEB'",
        'content_type?': "'ALL' | 'PAID' | 'ORGANIC'",
        'source?': "'ALL' | 'YOUR_PINS' | 'OTHER_PINS'",
        'metric_types?': type(QueryvideopinmetrictypesItemsSchema).array(),
        'num_of_pins?': 'number.integer >= 1 & number.integer <= 50',
        'created_in_last_n_days?': '30',
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(TopVideoPinsAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountBusinesses: t.procedure.output(type(LinkedBusinessSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserAccountFollowers: t.procedure
    .input(
      type({ 'bookmark?': 'string', 'page_size?': 'number.integer >= 1 & number.integer <= 250' }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(FollowUserSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountFollowing: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'explicit_following?': 'boolean',
        'feed_type?': UserFollowingFeedTypeSchema,
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(FollowUserSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountFollowingBoards: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'explicit_following?': 'boolean',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(BoardSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAccountFollowingUsername: t.procedure
    .input(
      type({
        username: type('string').and(/(?!^\d+$)^.+$/),
        'auto_follow?': type('boolean').describe(
          '  Whether this request comes as result of auto-follow after clicking on a link.\n  Follow links can be used by partners on their site or in emails.\n  Only selected partners can be followed this way. We verify that partner can be auto-followed.',
        ),
      }),
    )
    .output(FollowUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountWebsites: t.procedure
    .input(
      type({ 'bookmark?': 'string', 'page_size?': 'number.integer >= 1 & number.integer <= 250' }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(UserWebsiteSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserAccountWebsites: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'verification_method?': WebsiteVerificationMethodSchema.describe(
          'Method used to verify website ownership.',
        ),
        'website?': type('string').describe('Website with path or domain only'),
      }),
    )
    .output(UserWebsiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserAccountWebsites: t.procedure
    .input(type({ website: 'string' }))
    .output(UserWebsiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserAccountWebsitesVerification: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    )
    .output(UserWebsiteVerificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
