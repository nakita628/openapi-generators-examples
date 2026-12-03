import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BillingAddressSchema,
  ClientProjectStatsSchema,
  CreditCardSchema,
  DocumentListSchema,
  EarningsSchema,
  ListOrderTypeSchema,
  OperationStatusSchema,
  PaymentInfoSchema,
  PermissionListSchema,
  PopularLanguagePairsSchema,
  ProjectListSchema,
  ResponsivityListSchema,
  StatsSchema,
  UserGroupListSchema,
  UserSchema,
  UserUpdateContentSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserId: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserId: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: UserUpdateContentSchema,
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdApprove: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserIdDeleteAccount: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdDocuments: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'recent?': 'boolean',
        'search?': 'string',
        'type_filter?':
          "'ALL' | 'TEXT_DOCUMENTS' | 'PRESENTATIONS' | 'SPREADSHEETS' | 'PDFS' | 'IMAGES' | 'SUBTITLES' | 'DESIGNS' | 'LOCALIZATION' | 'WEB' | 'STYLE_GUIDES' | 'GLOSSARIES'",
        'language_code?': 'string',
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order_by?': "'id' | 'updated_at' | 'created_at' | 'name'",
        'order_type?': ListOrderTypeSchema,
      }),
    )
    .output(DocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdDowngradeProofreader: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdEarnings: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(EarningsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdFreezeAccount: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdMakeProofreader: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdNotificationsSubscribe: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'device?':
          "'iOS' | 'Android' | 'Chrome' | 'Firefox' | 'Safari' | 'Edge' | 'Amazon' | 'WindowsPhone' | 'Windows' | 'MacOS'",
        'endpoint?': type('string').describe('OneSignal calls this "player ID".'),
        'type?': "'OneSignal'",
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdNotificationsUnsubscribe: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'device?':
          "'iOS' | 'Android' | 'Chrome' | 'Firefox' | 'Safari' | 'Edge' | 'Amazon' | 'WindowsPhone' | 'Windows' | 'MacOS'",
        'endpoint?': type('string').describe('OneSignal calls this "player ID".'),
        'type?': "'OneSignal'",
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdPayment: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PaymentInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdPayment: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'billing?': BillingAddressSchema,
        'card?': CreditCardSchema,
        'cards?': type(CreditCardSchema).array(),
        'corporate?': type({
          'allow_api_invoicing?': 'boolean',
          'allow_payment_code?': 'boolean',
          'auto_charge?': 'boolean',
          'billing?': BillingAddressSchema,
          'card?': CreditCardSchema,
          'contact_email_address?': 'string',
          'payment_code?': 'string',
        }),
        'shared_card?': CreditCardSchema,
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdPermissions: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PermissionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdProfilePicture: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        profile_picture: type('File').describe(
          'Profile picture file contents. Accepted extensions are png, jpg.',
        ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdProjectsVendor: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'joined?': 'boolean',
        'completed?': 'boolean',
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdReject: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdResendEmailConfirmation: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(OperationStatusSchema).and(type({ 'status?': "'success'" })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdResponsivity: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'period?': "'monthly' | 'weekly'",
      }),
    )
    .output(ResponsivityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdStats: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(StatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdStatsPopularPairs: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PopularLanguagePairsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdStatsProjects: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ClientProjectStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdSuspend: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'reason?': type('string').describe('Suspension reason for vendor'),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdUnfreezeAccount: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserIdUserGroups: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(UserGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdUserGroups: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'allow_hash_in_url?': type('boolean').describe(
          'When true, hash params are included in filenames. When false, params are ignored.',
        ),
        'allow_query_in_url?': type('boolean').describe(
          'When true, query params are included in filenames. When false, params are ignored.',
        ),
        'auto_detect_source_language?': type('boolean').describe(
          'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
        'elements?': type('string').describe('Continuous project exclusive elements and rules'),
        'follow_user?': type('boolean').describe(
          'Specify whether we should follow the user around in your website and automatically translate pages.',
        ),
        'force_cache_refresh_interval?': type('boolean').describe(
          'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
        ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'language_mappings?': type('string').describe('Continuous project language mappings'),
        'live?': type('boolean').describe(
          'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
        ),
        'modify_links?': type('boolean').describe(
          'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
        ),
        'name?': 'string',
        'optimize_per_page?': type('boolean').describe(
          'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
        ),
        'pages?': type('string').describe('Continuous project page rules'),
        'path_regex?': type('string').describe('Custom regex for path-type URL mode.'),
        'position?': type('string').describe(
          'Options are "bottom-left", "bottom-right", "in-place"',
        ),
        'query_name?': type('string').describe(
          "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
        ),
        'reboot_on_url_change?': type('boolean').describe(
          'When true, Active ecosystem reboots itself when url changes.',
        ),
        'restricted_domains?': type('string').describe(
          "JSON string for a list of domains that this widget's API interactions are limited to.",
        ),
        'sections?': type('string').describe('Continuous project section rules'),
        'test_mode?': type('boolean').describe(
          'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
        ),
        'theme?': type('string').describe('\\"light\\", \\"dark\\" OR custom JSON.'),
        'token?': type('string').describe(
          'Token that you should use when you are using this widget on your website.',
        ),
        'url_change_mode?': type('string').describe(
          "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
        ),
        'url_mode?': type('string').describe(
          "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
        ),
        'use_cache?': type('boolean').describe(
          'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
        ),
        'use_dummy_translations?': type('boolean').describe(
          'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
        ),
        'variables?': type('string').describe('Continuous project variable definitions'),
      }),
    )
    .output(UserGroupListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
