import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountGlossaryUploadRequestSchema = type({
  glossary: type('File').describe('Glossary file. Currently supported formats: .xlsx, .tbx'),
})

export type AccountGlossaryUploadRequest = typeof AccountGlossaryUploadRequestSchema.infer

export const AccountStyleGuideUploadRequestSchema = type({
  styleguide: type('File').describe(
    'Style guide file. Currently supported formats: .pdf, .docx, .txt',
  ),
})

export type AccountStyleGuideUploadRequest = typeof AccountStyleGuideUploadRequestSchema.infer

export const ActiveWidgetSchema = type({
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
  'position?': type('string').describe('Options are "bottom-left", "bottom-right", "in-place"'),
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
})

export type ActiveWidget = typeof ActiveWidgetSchema.infer

export const HrefSchema = type({ 'href?': 'string' })

export type Href = typeof HrefSchema.infer

export const LinksMetaSchema = type({ 'self?': HrefSchema })

export type LinksMeta = typeof LinksMetaSchema.infer

export const PagingLinksMetaSchema = type(LinksMetaSchema).and(
  type({ 'next?': 'string', 'previous?': 'string' }),
)

export type PagingLinksMeta = typeof PagingLinksMetaSchema.infer

export const PagingMetaSchema = type({
  'paging?': type({
    'count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'links?': PagingLinksMetaSchema,
    'page?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'per_page?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'total_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
})

export type PagingMeta = typeof PagingMetaSchema.infer

export const ActiveWidgetListSchema = type({
  'meta?': PagingMetaSchema,
  'widgets?': type(ActiveWidgetSchema).array(),
})

export type ActiveWidgetList = typeof ActiveWidgetListSchema.infer

export const ActivityLinksSchema = type(LinksMetaSchema).and(
  type({ 'comments?': HrefSchema, 'project?': HrefSchema }),
)

export type ActivityLinks = typeof ActivityLinksSchema.infer

export const ActivitySchema = type({
  'activity_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix epoch time'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'links?': ActivityLinksSchema,
  'source_text?': type('string').describe('Source text'),
  'target_text?': type('string').describe(
    'Target text of the activity, which is actually the translation of the source text.',
  ),
  'translator?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier of the translator/proofreader of this activity.'),
  'type?': type("'translated' | 'proofread'").describe(
    "Currently there are two available activity types; 'translated', 'proofread'.",
  ),
})

export type Activity = typeof ActivitySchema.infer

export const ActivityListSchema = type({
  'activities?': type(ActivitySchema).array(),
  'meta?': PagingMetaSchema,
})

export type ActivityList = typeof ActivityListSchema.infer

export const FileAsDataSchema = type({
  'data?': type('string').describe('Base64 encoded contents of your file.'),
  'name?': type('string').describe('Name of your file'),
})

export type FileAsData = typeof FileAsDataSchema.infer

export const AddOrUpdateDocumentRequestSchema = type({ 'document?': FileAsDataSchema })

export type AddOrUpdateDocumentRequest = typeof AddOrUpdateDocumentRequestSchema.infer

export const AddressSchema = type({
  'city?': 'string',
  'country?': 'string',
  'phone?': 'string',
  'state?': 'string',
  'street?': 'string',
  'zip?': 'string',
})

export type Address = typeof AddressSchema.infer

export const AnalyticsCollectionSchema = type({
  'anonymousId?': 'string',
  'properties?': type({ '[string]': 'string' }),
  'sessionId?': 'string',
  'type?': 'string',
  'userId?': 'string',
})

export type AnalyticsCollection = typeof AnalyticsCollectionSchema.infer

export const AnalyticsTokenSchema = type({ 'jwt?': 'string' })

export type AnalyticsToken = typeof AnalyticsTokenSchema.infer

export const AsyncOperationStatusEnumSchema = type("'sent' | 'started' | 'completed' | 'failed'")

export type AsyncOperationStatusEnum = typeof AsyncOperationStatusEnumSchema.infer

export const AsyncOperationStatusSchema = type({
  'duration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('operation duration in milliseconds'),
  'key?': 'string',
  'message?': type({}),
  'status?': AsyncOperationStatusEnumSchema,
})

export type AsyncOperationStatus = typeof AsyncOperationStatusSchema.infer

export const AvailableVendorsFilterSchema = type({
  'corporateId?': type('number').describe(
    'Corporate account ID to filter for vendor authorization',
  ),
  'manualWorkPermission?': type('boolean').describe('Filter vendors for manual work permission'),
  'sourceLanguage?': type('string').describe('Source language code'),
  'targetLanguages?': type('string[]').describe('List of target language codes.'),
  'types?': type("'translator' | 'proofreader' | 'both'").array().describe('List of vendor types'),
})

export type AvailableVendorsFilter = typeof AvailableVendorsFilterSchema.infer

export const BillingAddressSchema = type(AddressSchema).and(
  type({
    'name?': type('string').describe(
      'addressing name, such as company name. used in billing address.',
    ),
  }),
)

export type BillingAddress = typeof BillingAddressSchema.infer

export const BlogArticleLinksSchema = type(LinksMetaSchema).and(
  type({
    'android?': HrefSchema,
    'header_image?': HrefSchema,
    'ios?': HrefSchema,
    'web?': HrefSchema,
  }),
)

export type BlogArticleLinks = typeof BlogArticleLinksSchema.infer

export const BlogArticleSchema = type({
  'announcement_type?': "'article' | 'case' | 'famous-translators' | 'sales'",
  'author?': 'string',
  'content?': type('string').describe('Article content'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'excerpt?': type('string').describe('Article excerpt'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'language?': type('string').describe('language code'),
  'links?': BlogArticleLinksSchema,
  'slug?': 'string',
  'title?': 'string',
  'topic?': 'string',
})

export type BlogArticle = typeof BlogArticleSchema.infer

export const BlogArticleListSchema = type({
  'articles?': type(BlogArticleSchema).array(),
  'meta?': PagingMetaSchema,
})

export type BlogArticleList = typeof BlogArticleListSchema.infer

export const CMSchema = type({
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type CM = typeof CMSchema.infer

export const LanguageScoreSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type LanguageScore = typeof LanguageScoreSchema.infer

export const LanguagePairSchema = type({
  'source_language?': 'string',
  'target_language?': 'string',
})

export type LanguagePair = typeof LanguagePairSchema.infer

export const UserLinksSchema = type(LinksMetaSchema).and(
  type({
    'login_as?': HrefSchema.describe('Exculusive users only'),
    'projects?': HrefSchema.describe('client users only'),
    'responsivity?': HrefSchema.describe('vendor users only'),
    'stats?': HrefSchema,
  }),
)

export type UserLinks = typeof UserLinksSchema.infer

export const SocialMediaSchema = type({
  'facebook_url?': 'string',
  'linkedIn_url?': 'string',
  'twitter_url?': 'string',
})

export type SocialMedia = typeof SocialMediaSchema.infer

export const UserGroupSchema = type({
  'corporate_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'permissions?': 'string[]',
})

export type UserGroup = typeof UserGroupSchema.infer

export const ProfileSurveySchema = type({
  'current_services?': 'string',
  'daily_proofreading_capacity?': 'string',
  'daily_translation_capacity?': 'string',
  'dtp_software?': 'string',
  'experience?': 'string',
  'is_certified_translator?': 'string',
  'is_sworn_translator?': 'string',
  'memoq?': 'string',
  'memsource?': 'string',
  'omegat?': 'string',
  'proofreader_experience?': 'string',
  'provides_creative_writing_service?': 'string',
  'provides_postedit_service?': 'string',
  'reference?': 'string',
  'sdl_trados?': 'string',
  'skype_id?': 'string',
  'smartcat?': 'string',
  'smartling?': 'string',
  'software?': 'string',
  'specialization?': 'string',
  'subtitle_edit?': 'string',
  'subtitle_workshop?': 'string',
  'translator_association?': 'string',
  'transsuite_2000?': 'string',
  'vendor_profile_lsp?': 'string',
  'wordbee?': 'string',
  'wordfast?': 'string',
  'work_type?': 'string',
  'work_with?': 'string',
  'working_as?': 'string',
  'working_timezone?': 'string',
  'xbench?': 'string',
  'xtm?': 'string',
})

export type ProfileSurvey = typeof ProfileSurveySchema.infer

export const TagSchema = type('string')

export type Tag = typeof TagSchema.infer

export const UserSchema = type({
  'billing?': BillingAddressSchema,
  'birthday?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'can_work_manual_files?': type('boolean').describe('\\@deprecated. use `vendor` key'),
  'city?': type('string').describe('\\@deprecated. use mailing or billing key.'),
  'client?': type({
    'corporate?': type({
      'email?': 'string',
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'logo?': 'string',
      'name?': 'string',
      'phone_number?': 'string',
    }),
    'nps?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'subjects?': type({
      '[string]': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  }),
  'corporate_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'country?': type('string').describe('\\@deprecated. use mailing or billing key.'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix epoch time'),
  'do_not_contact?': 'boolean',
  'email?': 'string',
  'first_name?': 'string',
  'has_pwd?': 'boolean',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'is_client?': 'boolean',
  'is_developer?': 'boolean',
  'is_proofreader?': type('boolean').describe('\\@deprecated. use `vendor` key'),
  'is_prospect?': 'boolean',
  'is_sales_person?': 'boolean',
  'is_vendor?': 'boolean',
  'language_pairs?': type(LanguagePairSchema).array().describe('\\@deprecated. use `vendor` key'),
  'last_name?': 'string',
  'last_seen_online_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix epoch time'),
  'links?': UserLinksSchema,
  'locale?': type('string').describe('User Locale'),
  'mailing?': AddressSchema,
  'name?': 'string',
  'native_language?': type('string').describe('\\@deprecated. Native language of user'),
  'nps?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('\\@deprecated. use /stats endpoint for the current nps value.'),
  'phone_number?': 'string',
  'profile_picture_path?': 'string',
  'social_media?': SocialMediaSchema,
  'state?': type('string').describe('\\@deprecated. use mailing or billing key.'),
  'status?': 'string',
  'street?': type('string').describe('\\@deprecated. use mailing or billing key.'),
  'timezone?': 'string',
  'tms_user_name?': type('string').describe('\\@deprecated. use `vendor` key'),
  'user_groups?': type(UserGroupSchema).array(),
  'vendor?': type({
    'can_work_manual_files?': 'boolean',
    'email_open_rate?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38),
    'is_frozen?': 'boolean',
    'is_proofreader?': 'boolean',
    'language_pairs?': type(LanguagePairSchema).array(),
    'native_language?': type('string').describe('Native language of user'),
    'pam_tqs?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'paypal_email?': 'string',
    'profile_survey?': ProfileSurveySchema.describe('Vendor Profile Survey answers'),
    'require_1099?': 'boolean',
    'tags?': type(TagSchema).array(),
    'tms_user_name?': 'string',
    'vendor_type?': 'string',
  }),
  'zip_code?': type('string').describe(
    '\\@deprecated. use mailing or billing key. new key name is "zip".',
  ),
})

export type User = typeof UserSchema.infer

export const ErrorSchema = type({
  'code?': 'string',
  'help?': 'string',
  'http_code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
})

export type Error = typeof ErrorSchema.infer

export const ProjectLinksSchema = type(LinksMetaSchema).and(
  type({
    'documents?': HrefSchema,
    'glossaries?': HrefSchema,
    'payment?': HrefSchema,
    'quote-pdf?': HrefSchema,
    'styleguides?': HrefSchema,
  }),
)

export type ProjectLinks = typeof ProjectLinksSchema.infer

export const VendorProjectPairSchema = type({
  'currency?': 'string',
  'is_proofreader?': type('boolean').describe(
    'Indicates if the vendor be able to proofred this pair',
  ),
  'proofreader?': UserSchema,
  'proofreading_rate?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'source_language?': type('string').describe('Source language code'),
  'target_language?': type('string').describe('Target language code'),
  'translation_rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type VendorProjectPair = typeof VendorProjectPairSchema.infer

export const VendorProjectRoleSchema = type("'translator' | 'proofreader' | 'both'").describe(
  "Currently authed vendor's role in this project. If vendor has already joined, this contains the role they joined the project with. If not joined yet, this is the role that they can join the project with.",
)

export type VendorProjectRole = typeof VendorProjectRoleSchema.infer

export const ProjectSourceSchema = type("'api' | 'web'")

export type ProjectSource = typeof ProjectSourceSchema.infer

export const ProjectStatusSchema = type(
  "'pending' | 'started' | 'completed' | 'translated' | 'proofread'",
)

export type ProjectStatus = typeof ProjectStatusSchema.infer

export const ProjectSchema = type({
  'average_scores?': type({ '[string]': LanguageScoreSchema }),
  'budget_code?': 'string',
  'callback_url?': type('string').describe('Callback URL to notify when project status changed.'),
  'can_pam_manage?': 'boolean',
  'client?': UserSchema.describe(
    'User entity for Client. This is only given when project is requested with detailed=true',
  ),
  'cm_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Assigned admin's id"),
  'completed_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'continuous_project_type?': 'string',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix epoch time'),
  'custom?': type({}).describe('Custom data provided while creating a new project.'),
  'delivery_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix epoch time'),
  'errors?': type(ErrorSchema)
    .array()
    .describe(
      'A list of errors. Visible when creating a project and uploading your documents at the same time, in case of multiple errors.',
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'is_api_project?': 'boolean',
  'is_certified?': 'boolean',
  'is_continuous?': 'boolean',
  'is_manual?': 'boolean',
  'links?': ProjectLinksSchema,
  'pairs?': type(VendorProjectPairSchema)
    .array()
    .describe(
      "Currently authed vendor's available working language pairs in this project. Includes rates per language pair. Includes complex pair logic such as bilingualism, project reverse pair enforcement etc.",
    ),
  'pivoted_projects?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Quote IDs of pivots'),
  'price?': type({
    'amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'base_amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'base_currency?': 'string',
    'currency?': 'string',
    'usd_amount?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('USD is our base pricing currency. If `currency` is different, this will help.'),
  }),
  'price_without_discount?': type({
    'amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'base_amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'base_currency?': 'string',
    'currency?': 'string',
    'usd_amount?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('USD is our base pricing currency. If `currency` is different, this will help.'),
  }),
  'role?': VendorProjectRoleSchema,
  'should_send_client_survey?': 'boolean',
  'source?': ProjectSourceSchema.describe(
    'The source platform where this project was first created. Current options are "api", "web".',
  ),
  'source_language?': 'string',
  'status?': ProjectStatusSchema,
  'subjects?': 'string[]',
  'target_languages?': 'string[]',
  'tms_name?': type('string').describe(
    'TMS project name for this MW project. Requires privileged scope.',
  ),
  'valid_until?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix epoch time. Available only if status is `pending`.'),
  'vendor_word_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'word_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'word_count_analysis?': type({
    'base?': 'number',
    'duplicate?': 'number',
    'exclusion?': 'number',
    'final?': 'number',
    'tm?': 'number',
  }),
})

export type Project = typeof ProjectSchema.infer

export const CallbackResultSchema = type({
  'data?': ProjectSchema,
  'result?': type('string').describe('Callback response returned from `url`.'),
  'type?': ProjectStatusSchema,
  'url?': type('string').describe('The URL that received the callback.'),
})

export type CallbackResult = typeof CallbackResultSchema.infer

export const CancelProjectRequestSchema = type({
  'reason?': type('string').describe('Cancellation reason'),
})

export type CancelProjectRequest = typeof CancelProjectRequestSchema.infer

export const ProofreaderWithLanguageSchema = type({
  'full_name?': type('string').describe('full name of the proofreader'),
  'id?': type('number').describe('proofreader id'),
  'language?': type('string').describe('language code (i.e en-US)'),
  'vendor_link?': type('string').describe(
    'link to the vendor that can be only used in motaword admin application',
  ),
})

export type ProofreaderWithLanguage = typeof ProofreaderWithLanguageSchema.infer

export const ClientProfileSchema = type({
  'account_creation_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'client_project_count?': type('number').describe('total project count that this client sent'),
  'corporate?': type('string').describe('corporate name'),
  'corporate_id?': type('number').describe('corporate id'),
  'corporate_user_count?': type('number').describe('total user count in a corporation'),
  'frequent_file_extension?': type('string').describe(
    'the file extension for the files that usually this client sent',
  ),
  'frequent_language_pairs?': type('string[]').describe('frequent language pairs'),
  'full_name?': type('string').describe('full name of the client'),
  'growth?': type('boolean').describe(
    'The answer for the question "Is there any growth for this corporate\'s spending". The values can be true, false or null if the corporate is oour client for less than 6 months',
  ),
  'is_complex?': type('boolean').describe(
    'the answer for the question "Is this client usually sent complex projects?"',
  ),
  'last_12_months_spending?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe("corporate's spending in twelve months"),
  'last_project?': type('number').describe('the quote number for the last project of this client'),
  'last_project_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('the creation date of the last project that is sent by this client'),
  'last_proofreaders?': type(ProofreaderWithLanguageSchema)
    .array()
    .describe('list of prooofreaders for the target languages of last project'),
  'notes?': type('string[]').describe(
    'notes that is submited for this client and/or with her projects',
  ),
  'nps?': type({
    'average?': type({
      'completed_surveys_count?': type('number').describe(
        'total number of completed survey count by this client',
      ),
      'score?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('average score for all coompleted surveys'),
    }).describe('information for all nps survey that this client completed'),
    'last?': type({
      'completion_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('last surveys completion date'),
      'score?': type('number').describe('score that the client gave us'),
    }).describe('last survey info'),
  }).describe('net promoter score info for this client'),
  'user_rank_in_project_count?': type('number').describe(
    'rank of the user in all corporate users for project count. If the user is the most active user foor sending projects her rank is 1',
  ),
  'user_rank_in_spending?': type('number').describe(
    'rank of the user in all corporate users for total spending. If the user is the most active user for spending her rank is 1',
  ),
})

export type ClientProfile = typeof ClientProfileSchema.infer

export const ClientProjectStatSchema = type({
  'languages?': 'string[]',
  'month?': 'string',
  'number_of_projects?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_spending?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'week?': 'string',
})

export type ClientProjectStat = typeof ClientProjectStatSchema.infer

export const ClientProjectStatsSchema = type({ 'stats?': type(ClientProjectStatSchema).array() })

export type ClientProjectStats = typeof ClientProjectStatsSchema.infer

export const MonetarySchema = type({
  'amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'currency?': 'string',
})

export type Monetary = typeof MonetarySchema.infer

export const ClientStatsSchema = type({
  'document_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'nps?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'started_project_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_discounted?': MonetarySchema,
  'total_project_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_spending?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'translator_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ClientStats = typeof ClientStatsSchema.infer

export const LanguageStringStatSchema = type({
  'project_string_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'source_language?': 'string',
  'tm_string_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type LanguageStringStat = typeof LanguageStringStatSchema.infer

export const ClientStringStatsSchema = type({
  'language_counts?': type(LanguageStringStatSchema).array(),
  'total_project_strings_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_tm_strings_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ClientStringStats = typeof ClientStringStatsSchema.infer

export const ClientStringTranslationSchema = type({
  'content?': 'string',
  'last_changed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'resource?': 'string',
  'resource_id?': 'string',
  'state?': "'Translated' | 'Approved'",
  'target_language?': 'string',
})

export type ClientStringTranslation = typeof ClientStringTranslationSchema.infer

export const ClientStringWithTranslationsSchema = type({
  'content?': 'string',
  'language?': 'string',
  'last_changed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'translations?': type(ClientStringTranslationSchema).array(),
})

export type ClientStringWithTranslations = typeof ClientStringWithTranslationsSchema.infer

export const ClientStringsSchema = type({
  'meta?': PagingMetaSchema,
  'strings?': type(ClientStringWithTranslationsSchema).array(),
})

export type ClientStrings = typeof ClientStringsSchema.infer

export const CommentLinksSchema = type(LinksMetaSchema).and(
  type({
    'activity?': HrefSchema.describe('Link to the activity to which this comment was submitted.'),
    'project?': HrefSchema,
  }),
)

export type CommentLinks = typeof CommentLinksSchema.infer

export const CommentSchema = type({
  comment: type('string').describe('Comment text.'),
  'commented_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix epoch time'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'links?': CommentLinksSchema,
})

export type Comment = typeof CommentSchema.infer

export const CommentListSchema = type({
  'activities?': type(CommentSchema).array(),
  'meta?': PagingMetaSchema,
})

export type CommentList = typeof CommentListSchema.infer

export const CommissionSchema = type({
  'amount?': MonetarySchema,
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'project?': ProjectSchema,
  'status?': "'completed' | 'unclaimed' | 'failed' | 'sent' | 'waiting' | 'waiting_invoice'",
})

export type Commission = typeof CommissionSchema.infer

export const CommissionListSchema = type({
  'commissions?': type(CommissionSchema).array(),
  'meta?': PagingMetaSchema,
})

export type CommissionList = typeof CommissionListSchema.infer

export const CommissionStatsSchema = type({
  'balance?': MonetarySchema,
  'paid?': MonetarySchema,
  'quote_total?': MonetarySchema,
  'total?': MonetarySchema,
})

export type CommissionStats = typeof CommissionStatsSchema.infer

export const ContinuousProjectLinksSchema = type(LinksMetaSchema).and(
  type({
    'editors?': type({
      '[string]': HrefSchema.describe('MotaWord editor link for this file, in this language code.'),
    }),
  }),
)

export type ContinuousProjectLinks = typeof ContinuousProjectLinksSchema.infer

export const SubscriptionSchema = type({
  'downgrade?': type('string[]').describe('Stripe downgradable plan'),
  'payment_method?': type('number.integer').describe(
    'Stripe subscription plan payment card internal id',
  ),
  'period_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Stripe plan period end'),
  'plan_id?': type('string').describe('Stripe subscription plan id'),
  'plan_name?': type('string').describe('Stripe subscription plan name'),
  'price?': type('string').describe('Stripe plan price'),
  'products?': 'unknown[]',
  'schedule_name?': type('string').describe('Stripe Scheduled plan period end'),
  'schedule_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Stripe Scheduled start date'),
  'subscription_id?': type('string').describe('Stripe subscription id for this project'),
  'upgrade?': type('string[]').describe('Stripe upgradable plan'),
  'withTrial?': type('unknown').describe('Stripe plan trial'),
})

export type Subscription = typeof SubscriptionSchema.infer

export const ContinuousProjectSchema = type({
  'analytics_enabled?': type('boolean').describe(
    'Should we collect analytics data from Active for this continuous project?',
  ),
  'auto_start_postedit?': type('boolean').describe(
    'Immediately start post-editing project for translation requests that are applied MT.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'is_enabled?': 'boolean',
  'last_activity_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'links?': ContinuousProjectLinksSchema,
  'mt_enabled?': type('boolean').describe(
    'Immediately apply MT on translation requests if they are missing from TM.',
  ),
  'mt_engine?': type('string').describe(
    'One of "MOTAWORD", "GOOGLE", "AMAZON", "MS". Default is "MOTAWORD".',
  ),
  'name?': 'string',
  'postedit_enabled?': type('boolean').describe(
    'Get an instant quote for translation requests that are applied MT.',
  ),
  'source_language?': 'string',
  'status?': type('string').describe(
    'One of "a => ACTIVE", "i => INACTIVE", "d => DELETED", "c => SCHEDULED CANCELLATION", "p => SCHEDULED CHANGE"',
  ),
  'subscription?': SubscriptionSchema,
  'target_languages?': 'string[]',
  'type?': type('string').describe(
    'Continuous project type. We currently have only 2 types, NULL and "active".',
  ),
  'word_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ContinuousProject = typeof ContinuousProjectSchema.infer

export const ContinuousProjectCachedStringsSchema = type({ '[string]': 'string' }).describe(
  'source > target map of strings for translations',
)

export type ContinuousProjectCachedStrings = typeof ContinuousProjectCachedStringsSchema.infer

export const ContinuousProjectLanguageCacheSchema = type({
  'mt?': ContinuousProjectCachedStringsSchema,
  'nonparsed?': ContinuousProjectCachedStringsSchema,
  'tm?': ContinuousProjectCachedStringsSchema,
}).describe('TM, MT and Nonparsed cache list for translations')

export type ContinuousProjectLanguageCache = typeof ContinuousProjectLanguageCacheSchema.infer

export const ContinuousProjectCacheSchema = type({
  'meta?': PagingMetaSchema,
  'translations?': type({ '[string]': ContinuousProjectLanguageCacheSchema }),
}).describe('Continuous project cache for translations per target language.')

export type ContinuousProjectCache = typeof ContinuousProjectCacheSchema.infer

export const ContinuousProjectCostsSchema = type({
  'mt?': MonetarySchema,
  'post_edit?': MonetarySchema,
  'saved?': MonetarySchema,
  'total?': MonetarySchema,
})

export type ContinuousProjectCosts = typeof ContinuousProjectCostsSchema.infer

export const DocumentLinksSchema = type(LinksMetaSchema).and(
  type({
    'admins?': type({
      '[string]': HrefSchema.describe('MotaWord admin link for this file, in this language code.'),
    }),
    'download?': HrefSchema,
    'editors?': type({
      '[string]': HrefSchema.describe('MotaWord editor link for this file, in this language code.'),
    }),
    'preview-box?': HrefSchema.describe(
      'Box.com URL to preview this document. This URL is temporary. You need to re-fetch the file to refresh the Box.com preview URL. Available for documents and style guides.',
    ),
    'preview-pdf?': HrefSchema.describe(
      'This is our fallback preview URL, providing a PDF file. Use this file to embed in your PDF viewer. Available for documents and style guides.',
    ),
    'preview-pdf-viewer?': HrefSchema.describe(
      'This is another version of preview-pdf, this time pointing to a preview viewer page on front application. This page requires authentication and comes with its own PDF viewer.',
    ),
    'progress?': HrefSchema.describe('Progress endpoint URL for this file'),
    'project?': HrefSchema,
    'strings?': HrefSchema.describe('Strings endpoint URL for this file'),
    'thumbnail?': HrefSchema.describe(
      'Thumbnail preview URL of the document. If doc has a page structure, this is probably only the first page.',
    ),
  }),
)

export type DocumentLinks = typeof DocumentLinksSchema.infer

export const ContinuousProjectDocumentSchema = type({
  'billed_word_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': 'string',
  'links?': DocumentLinksSchema,
  'name?': 'string',
  'post_edit_enabled?': 'boolean',
  'project_id?': 'string',
  'source_language?': 'string',
  'target_languages?': 'string[]',
  'word_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ContinuousProjectDocument = typeof ContinuousProjectDocumentSchema.infer

export const ContinuousProjectDocumentListSchema = type({
  'documents?': type(ContinuousProjectDocumentSchema).array(),
  'meta?': PagingMetaSchema,
})

export type ContinuousProjectDocumentList = typeof ContinuousProjectDocumentListSchema.infer

export const ContinuousProjectDocumentProgressBodySchema = type({
  'documentName?': 'string',
  'filterByLanguage?': 'string',
})

export type ContinuousProjectDocumentProgressBody =
  typeof ContinuousProjectDocumentProgressBodySchema.infer

export const ContinuousProjectDocumentStringsBodySchema = type({ 'documentName?': 'string' })

export type ContinuousProjectDocumentStringsBody =
  typeof ContinuousProjectDocumentStringsBodySchema.infer

export const InvoiceLinksSchema = type(LinksMetaSchema).and(
  type({
    'corporate?': HrefSchema,
    'html?': HrefSchema,
    'json?': HrefSchema,
    'pdf?': HrefSchema,
    'project?': HrefSchema,
    'view?': HrefSchema,
  }),
)

export type InvoiceLinks = typeof InvoiceLinksSchema.infer

export const InvoiceSchema = type({
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Monetary amount'),
  'base_amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Monetary amount'),
  'base_currency?': 'string',
  'billing?': BillingAddressSchema,
  'currency?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'invoice_no?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'invoiced_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'links?': InvoiceLinksSchema,
  'status?': 'string',
})

export type Invoice = typeof InvoiceSchema.infer

export const ContinuousProjectInvoicesSchema = type({ 'invoices?': type(InvoiceSchema).array() })

export type ContinuousProjectInvoices = typeof ContinuousProjectInvoicesSchema.infer

export const ContinuousProjectLanguageSchema = type({ 'code?': 'string', 'is_enabled?': 'boolean' })

export type ContinuousProjectLanguage = typeof ContinuousProjectLanguageSchema.infer

export const ProgressSubSchema = type({
  'proofreading?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'total?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'translation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'word_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ProgressSub = typeof ProgressSubSchema.infer

export const ProgressLinkSchema = type(LinksMetaSchema).and(type({ 'project?': HrefSchema }))

export type ProgressLink = typeof ProgressLinkSchema.infer

export const ProgressSchema = type(
  type({
    'languages?': type({ '[string]': ProgressSubSchema }),
    'links?': ProgressLinkSchema,
    'project_status?': ProjectStatusSchema,
  }),
).and(ProgressSubSchema)

export type Progress = typeof ProgressSchema.infer

export const ContinuousProjectWordCountsSchema = type({
  'mt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'post_edit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ContinuousProjectWordCounts = typeof ContinuousProjectWordCountsSchema.infer

export const ContinuousProjectProgressSchema = type({
  'costs?': ContinuousProjectCostsSchema,
  'progress?': ProgressSchema,
  'word_counts?': ContinuousProjectWordCountsSchema,
})

export type ContinuousProjectProgress = typeof ContinuousProjectProgressSchema.infer

export const ContinuousProjectUpdateContentSchema = type({
  'analytics_enabled?': 'boolean',
  'auto_start_postedit?': 'boolean',
  'is_enabled?': 'boolean',
  'languages?': type(ContinuousProjectLanguageSchema).array(),
  'mt_enabled?': 'boolean',
  'name?': 'string',
  'postedit_enabled?': 'boolean',
})

export type ContinuousProjectUpdateContent = typeof ContinuousProjectUpdateContentSchema.infer

export const ContinuousProjectsListSchema = type({
  'meta?': PagingMetaSchema,
  'projects?': type(ContinuousProjectSchema).array(),
})

export type ContinuousProjectsList = typeof ContinuousProjectsListSchema.infer

export const CorporateAccountSchema = type({
  'billing?': BillingAddressSchema,
  'domain?': 'string',
  'email?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'logo?': 'string',
  'name?': 'string',
  'web_site?': type('string').describe('Deprecated, use `domain`.'),
})

export type CorporateAccount = typeof CorporateAccountSchema.infer

export const CreditCardSchema = type({
  'bin?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'is_default?': 'boolean',
  'payment_code?': 'string',
})

export type CreditCard = typeof CreditCardSchema.infer

export const DeliveryPredictionInLanguageSchema = type({
  'language?': 'string',
  'late?': type('boolean').describe('true for late, false for on-time delivery'),
  'probability?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type DeliveryPredictionInLanguage = typeof DeliveryPredictionInLanguageSchema.infer

export const DeliveryPredictionPayloadSchema = type({
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type DeliveryPredictionPayload = typeof DeliveryPredictionPayloadSchema.infer

export const DeliveryPredictionResponseSchema = type({
  'result?': type(DeliveryPredictionInLanguageSchema).array(),
})

export type DeliveryPredictionResponse = typeof DeliveryPredictionResponseSchema.infer

export const DeprecatedStringTranslationContentSchema = type({
  'contents?': 'string[]',
  'source_language?': 'string',
  'target_languages?': 'string[]',
})

export type DeprecatedStringTranslationContent =
  typeof DeprecatedStringTranslationContentSchema.infer

export const ManualFileSchema = type({
  'driveFileId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isProofread?': 'boolean',
  'isTranslated?': 'boolean',
  'language?': 'string',
  'proofreadingFileId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'translationFileId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ManualFile = typeof ManualFileSchema.infer

export const DocumentSchema = type({
  'file_type?': type('string').describe('Extension of the file'),
  'has_custom_package?': 'boolean',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'links?': DocumentLinksSchema,
  'manual_files?': type(ManualFileSchema).array(),
  'name?': 'string',
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'review_in_manual_editor?': 'boolean',
  'scheme?': type({}),
  'search_score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'source_language?': 'string',
  'subject?': 'string',
  'target_languages?': 'string[]',
  'uploaded_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix epoch time'),
  'word_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Document = typeof DocumentSchema.infer

export const DocumentInSearchSchema = type(DocumentSchema).and(
  type({ 'search_result_reason?': 'string' }),
)

export type DocumentInSearch = typeof DocumentInSearchSchema.infer

export const DocumentListSchema = type({
  'documents?': type(DocumentSchema).array(),
  'meta?': PagingMetaSchema,
})

export type DocumentList = typeof DocumentListSchema.infer

export const DocumentSubjectsSchema = type({ 'name?': 'string' })

export type DocumentSubjects = typeof DocumentSubjectsSchema.infer

export const LinkedSourceDocumentSchema = type({
  'name?': 'string',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('file size in bytes. optional.'),
  'source?': type("'dropbox' | 'googledrive' | 'icloud'").describe(
    'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
  ),
  'url?': 'string.url',
})

export type LinkedSourceDocument = typeof LinkedSourceDocumentSchema.infer

export const DocumentUpdatesSchema = type({
  'documents[]?': type('File[]').describe(
    'You can add as many files as you want in documents[] parameter.',
  ),
  'schemes[]?': type('string').describe(
    'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
  ),
  'source-links[]?': type(LinkedSourceDocumentSchema)
    .array()
    .describe(
      'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
    ),
})

export type DocumentUpdates = typeof DocumentUpdatesSchema.infer

export const DocumentUploadRequestSchema = type({
  'documents?': type('File').describe(
    'Single file data. The name is plural to provide a consistent naming convention.',
  ),
  'schemes?': type('string').describe(
    'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
  ),
  'source-link?': LinkedSourceDocumentSchema,
})

export type DocumentUploadRequest = typeof DocumentUploadRequestSchema.infer

export const EarningSchema = type({
  'amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'currency?': 'string',
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'status?': "'paid' | 'pending' | 'failed'",
  'words?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'words_approved?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'words_translated?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Earning = typeof EarningSchema.infer

export const ProjectTQSSchema = type({
  'is_above_average?': type('boolean').describe(
    'Is this score above or below the average among other vendors in the same project?',
  ),
  'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'strings_edited?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of translated strings by this translator which was edited by a proofreader.',
    ),
  'strings_translated?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of translated strings by this translator.'),
})

export type ProjectTQS = typeof ProjectTQSSchema.infer

export const EarningWithTQSSchema = type(type(EarningSchema).and(ProjectTQSSchema)).and(
  type({
    'project_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
)

export type EarningWithTQS = typeof EarningWithTQSSchema.infer

export const EarningsSchema = type({
  'completed?': type(EarningWithTQSSchema).array(),
  'ongoing?': type(EarningWithTQSSchema).array(),
  'total?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type Earnings = typeof EarningsSchema.infer

export const EmailSchema = type({ 'email?': 'string' })

export type Email = typeof EmailSchema.infer

export const FileNeedsVendorSchema = type({
  'fileId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'guid?': 'string',
  'projectId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'reason?': 'string',
  'targetLanguage?': 'string[]',
  'taskType?': 'string[]',
})

export type FileNeedsVendor = typeof FileNeedsVendorSchema.infer

export const SimpleModelSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type SimpleModel = typeof SimpleModelSchema.infer

export const FilterContentsSchema = type({
  'budget_codes?': 'string[]',
  'categories?': 'string[]',
  'clients?': type(SimpleModelSchema).array(),
  'documents?': type(SimpleModelSchema).array(),
  'projects?': type(SimpleModelSchema).array(),
  'severities?': 'string[]',
  'source_languages?': 'string[]',
  'subjects?': 'string[]',
  'target_languages?': 'string[]',
  'vendors?': type(SimpleModelSchema).array(),
})

export type FilterContents = typeof FilterContentsSchema.infer

export const FilterDatesSchema = type({
  'date_from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'date_to?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
})

export type FilterDates = typeof FilterDatesSchema.infer

export const FilterVendorRequestSchema = type({
  'clients?': 'number.integer[]',
  'communication_channel?': 'string[]',
  'corporate_ids_for_auth?': 'number.integer[]',
  'corporates?': 'number.integer[]',
  'country?': 'string[]',
  'created_at?': 'string',
  'current_services?': 'string[]',
  'daily_proofreading_capacity?': 'number.integer',
  'daily_translation_capacity?': 'number.integer',
  'destination_languages?': 'number.integer[]',
  'dtp_software?': 'string[]',
  'email_address?': 'string',
  'experience?': 'string[]',
  'first_name?': 'string',
  'id?': 'number.integer[]',
  'is_certified_translator?': 'boolean',
  'is_sworn_translator?': 'boolean',
  'language_pairs?': 'number.integer[][]',
  'last_name?': 'string',
  'last_online?': 'string',
  'last_worked?': 'string',
  'memoq?': 'number.integer',
  'memsource?': 'number.integer',
  'min_tqs?': 'number',
  'omegat?': 'number.integer',
  'project_count?': 'number.integer',
  'proofreader_experience?': 'number.integer',
  'provides_creative_writing_service?': 'boolean',
  'provides_postedit_service?': 'boolean',
  'quote_file_subjects?': 'string[]',
  'reference?': 'string',
  'sdl_trados?': 'number.integer',
  'search?': 'string',
  'skype_id?': 'string',
  'smartcat?': 'number.integer',
  'smartling?': 'number.integer',
  'source_languages?': 'number.integer[]',
  'specialization?': 'string[]',
  'status?': 'string[]',
  'subtitle_edit?': 'number.integer',
  'subtitle_workshop?': 'number.integer',
  'translator_association?': 'string',
  'transsuite_2000?': 'number.integer',
  'user_working_timezone?': 'string[]',
  'vendor_profile_lsp?': 'string',
  'vendor_tags?': 'string[]',
  'vendor_type?': 'string[]',
  'vendor_working_timezone?': 'string[]',
  'word_count?': 'number.integer',
  'wordbee?': 'number.integer',
  'wordfast?': 'number.integer',
  'work_type?': 'string',
  'work_with?': 'string',
  'working_as?': 'string[]',
  'xbench?': 'number.integer',
  'xtm?': 'number.integer',
})

export type FilterVendorRequest = typeof FilterVendorRequestSchema.infer

export const FormatsSchema = type({
  'documents?': type({ 'extensions?': 'string[]', 'mimes?': 'string[]' }),
  'glossaries?': type({ 'extensions?': 'string[]' }),
  'styleguides?': type({ 'extensions?': 'string[]' }),
})

export type Formats = typeof FormatsSchema.infer

export const GetQuotesForDocumentsBodySchema = type({
  'files?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
})

export type GetQuotesForDocumentsBody = typeof GetQuotesForDocumentsBodySchema.infer

export const GetQuotesForLanguagesBodySchema = type({ 'languages?': 'string[]' })

export type GetQuotesForLanguagesBody = typeof GetQuotesForLanguagesBodySchema.infer

export const GlossarySchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'links?': DocumentLinksSchema,
  'name?': 'string',
  'uploaded_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix epoch time'),
})

export type Glossary = typeof GlossarySchema.infer

export const GlossaryListSchema = type({
  'glossaries?': type(GlossarySchema).array(),
  'meta?': PagingMetaSchema,
})

export type GlossaryList = typeof GlossaryListSchema.infer

export const GlossaryUploadRequestSchema = type({
  glossaries: type('File').describe(
    'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
  ),
})

export type GlossaryUploadRequest = typeof GlossaryUploadRequestSchema.infer

export const InstantContentsTranslationResultSchema = type({
  'results?': type({ '[string]': 'string' }).describe(
    'a map of source string > translated string.',
  ),
})

export type InstantContentsTranslationResult = typeof InstantContentsTranslationResultSchema.infer

export const InstantFilesTranslationResultSchema = type({
  'results?': type({ '[string]': 'string' }).describe(
    'a map of source file name > base64-encoded translated file.',
  ),
})

export type InstantFilesTranslationResult = typeof InstantFilesTranslationResultSchema.infer

export const InstantTranslationFilterSchema = type({
  'skipMt?': 'string[]',
  'skipPostEdit?': 'string[]',
})

export type InstantTranslationFilter = typeof InstantTranslationFilterSchema.infer

export const InstantTranslationRequestSchema = type({
  'contents?': type('string[]').describe(
    'Simple list of strings to be translated. You can also choose to upload files instead of strings.',
  ),
  'documents?': type(FileAsDataSchema)
    .array()
    .describe('You can add as many files as you want in documents parameter.'),
  'filters?': InstantTranslationFilterSchema,
  'meta?': type({}).describe(
    'Free-form meta data to attach to your instant translation request. This can be used in statistics and analytical dashboards.',
  ),
})

export type InstantTranslationRequest = typeof InstantTranslationRequestSchema.infer

export const InstantTranslationResultSchema = type(InstantContentsTranslationResultSchema).or(
  InstantFilesTranslationResultSchema,
)

export type InstantTranslationResult = typeof InstantTranslationResultSchema.infer

export const IntegrationsTokenSchema = type({ 'token?': 'string' })

export type IntegrationsToken = typeof IntegrationsTokenSchema.infer

export const InvitedVendorSchema = type({
  'action?': type('string').describe('Action to be taken'),
  'email_open_rate?': type('number').describe('Email opening rate of the vendor'),
  'is_entered?': type('boolean').describe('Did the vendor enter the given project'),
  'is_get_paid?': type('boolean').describe('Is vendor get ever paid?'),
  'is_worked?': type('boolean').describe('Did the vendor work on the given project'),
  'is_worked_in_any_project?': type('boolean').describe('Vendors working status in any project'),
  'last_project_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Last project date'),
  'project_status_when_interacted?': type('number').describe(
    'Project translation percentage when interacted with the vendor',
  ),
  'registration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Registration date'),
  'responsiveness?': type('number').describe('Responsiveness of the vendor'),
  'user_id?': type('number').describe('Id in the Users'),
  'vendor_id?': type('number').describe('Id in the Vendors'),
  'vendor_name?': type('string').describe('The name of the vendor'),
  'vendor_type?': type('string').describe(
    'Type of the vendor in the given project namely translator or proofreader',
  ),
})

export type InvitedVendor = typeof InvitedVendorSchema.infer

export const InvitedVendorsByLanguageSchema = type({
  'invited_vendors?': type(InvitedVendorSchema)
    .array()
    .describe('Invited vendors for this target language'),
  'target_language?': type('string').describe('Target Language that the vendors invited for'),
})

export type InvitedVendorsByLanguage = typeof InvitedVendorsByLanguageSchema.infer

export const LanguageSchema = type({ 'code?': 'string', 'name?': 'string' })

export type Language = typeof LanguageSchema.infer

export const LanguagePairsReportSchema = type({
  'meta?': PagingMetaSchema,
  'report?': type(
    type({
      'language_pair?': type({ 'source_language?': 'string', 'target_language?': 'string' }),
      'spending?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'word_count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ).array(),
})

export type LanguagePairsReport = typeof LanguagePairsReportSchema.infer

export const ListOrderTypeSchema = type("'asc' | 'desc'")

export type ListOrderType = typeof ListOrderTypeSchema.infer

export const LocationUpdateContentSchema = type({
  lat: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Latitude of location'),
  lon: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Longitude of location'),
  'timestamp?': 'number.integer',
})

export type LocationUpdateContent = typeof LocationUpdateContentSchema.infer

export const MachineTranslatedStringsSchema = type({
  'cost?': MonetarySchema,
  'strings?': type(ClientStringWithTranslationsSchema).array(),
})

export type MachineTranslatedStrings = typeof MachineTranslatedStringsSchema.infer

export const NewProjectSchema = type({
  'callback_url?': type('string').describe(
    "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
  ),
  'coupon_code?': type('string').describe('Coupon code to redeem'),
  'custom?': type('string[]').describe(
    'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value.',
  ),
  'documents[]?': type('File').describe(
    'Optional. You can add as many files as you want in documents[] parameter. Or you add your documents later in separate calls.',
  ),
  'glossaries[]?': type('File').describe('Optional. Only one glossary is supported at the moment.'),
  'source_language?': 'string',
  'styleguides[]?': type('File').describe(
    'Optional. You can add as many files as you want in styleguides[] parameter. Or you add your style guides later in separate calls.',
  ),
  'target_languages[]?': 'string[]',
})

export type NewProject = typeof NewProjectSchema.infer

export const NewSalesActivitySchema = type({
  'subject?': 'string',
  'timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'type?': type('string').describe('Activity Type'),
})

export type NewSalesActivity = typeof NewSalesActivitySchema.infer

export const NotificationSubscriptionSchema = type({
  'device?':
    "'iOS' | 'Android' | 'Chrome' | 'Firefox' | 'Safari' | 'Edge' | 'Amazon' | 'WindowsPhone' | 'Windows' | 'MacOS'",
  'endpoint?': type('string').describe('OneSignal calls this "player ID".'),
  'type?': "'OneSignal'",
})

export type NotificationSubscription = typeof NotificationSubscriptionSchema.infer

export const OperationStatusEnumSchema = type("'success' | 'error'")

export type OperationStatusEnum = typeof OperationStatusEnumSchema.infer

export const OperationStatusSchema = type({ 'status?': OperationStatusEnumSchema })

export type OperationStatus = typeof OperationStatusSchema.infer

export const PackageStatusEnumSchema = type("'started' | 'packaging' | 'completed'").describe(
  "The status of translation packaging. Possible values are 'started', 'packaging', 'completed'. When completed, you can make a /download call to download the last translation package.",
)

export type PackageStatusEnum = typeof PackageStatusEnumSchema.infer

export const PackageStatusSchema = type({ 'status?': PackageStatusEnumSchema })

export type PackageStatus = typeof PackageStatusSchema.infer

export const PackageSchema = type(PackageStatusSchema).and(
  type({
    'key?': type('string').describe(
      'This is the unique package tracking key. You can use this key to track the current progress of the translation packaging with /package/check call.',
    ),
  }),
)

export type Package = typeof PackageSchema.infer

export const PamMessageSchema = type({
  'message?': type('string').describe('the message to be sent'),
  'recipients?': type('string[]').describe('name of the recipients in the channel'),
  'slots?': type('string[]').describe('contexts for next message'),
  'thread_id?': type('string').describe('id of the thread'),
  'thread_key?': type('string').describe('the key for thread_id default is project'),
})

export type PamMessage = typeof PamMessageSchema.infer

export const PasswordUpdateContentSchema = type({
  'password?': type('string').describe('New Password'),
})

export type PasswordUpdateContent = typeof PasswordUpdateContentSchema.infer

export const PaymentInfoSchema = type({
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
})

export type PaymentInfo = typeof PaymentInfoSchema.infer

export const PermissionSchema = type('string')

export type Permission = typeof PermissionSchema.infer

export const PermissionListSchema = type({
  'meta?': PagingMetaSchema,
  'permissions?': type(PermissionSchema).array(),
})

export type PermissionList = typeof PermissionListSchema.infer

export const PopularLanguagePairsSchema = type({ 'pairs?': type(LanguagePairSchema).array() })

export type PopularLanguagePairs = typeof PopularLanguagePairsSchema.infer

export const ProfilePictureUploadSchema = type({
  profile_picture: type('File').describe(
    'Profile picture file contents. Accepted extensions are png, jpg.',
  ),
})

export type ProfilePictureUpload = typeof ProfilePictureUploadSchema.infer

export const ProjectCompletionReportSchema = type({
  'admin_user_id?': type('number').describe("Assigned admin's user id"),
  'completion_report_data?': type(InvitedVendorsByLanguageSchema).array(),
  'id?': type('number').describe('internal id of the project'),
  'quote_id?': type('number').describe('quote id of the project'),
})

export type ProjectCompletionReport = typeof ProjectCompletionReportSchema.infer

export const ProjectIdSchema = type({
  'internal-id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'public-id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ProjectId = typeof ProjectIdSchema.infer

export const ProjectInSearchSchema = type(ProjectSchema).and(
  type({ 'search_result_reason?': 'string' }),
)

export type ProjectInSearch = typeof ProjectInSearchSchema.infer

export const ProjectLaunchResponseEnumSchema = type("'started'")

export type ProjectLaunchResponseEnum = typeof ProjectLaunchResponseEnumSchema.infer

export const ProjectLaunchResponseSchema = type({ 'status?': ProjectLaunchResponseEnumSchema })

export type ProjectLaunchResponse = typeof ProjectLaunchResponseSchema.infer

export const ProjectListSchema = type({
  'meta?': PagingMetaSchema,
  'projects?': type(ProjectSchema).array(),
})

export type ProjectList = typeof ProjectListSchema.infer

export const ProjectPaymentSchema = type({
  'bin?': type('string').describe(
    'Last 4 digits of the credit card you are using one-time. This parameter is only required when stripe_token is provided.',
  ),
  'budget_code?': type('string').describe(
    'Optional with corporate accounts. Not available for others.',
  ),
  'card_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Optional. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin.',
    ),
  'payment_code?': type('string').describe('Optional. `corporate` payment method requires this.s'),
  'payment_method?': type("'corporate' | 'client' | 'app' | 'credit' | 'corporate_card'").describe(
    "Optional. Determines which method to use for payment. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin. `corporate` method follows corporate account policy automatically, either follows invoicing flow or automatically charges corporate's primary card.",
  ),
  'stripe_token?': type('string').describe(
    'This is required if you are using a one-time credit card. This is the token generted from frontend via Stripe SDK. If you are using a one-time card with `stripe_token`, you must also provide `bin`, last 4 digits of the card.',
  ),
})

export type ProjectPayment = typeof ProjectPaymentSchema.infer

export const ProjectUpdateSchema = type({
  'callback_url?': type('string').describe(
    "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
  ),
  'coupon_code?': type('string').describe('Coupon code to redeem'),
  'custom?': type('string[]').describe(
    'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
  ),
  'source_language?': 'string',
  'target_languages[]?': 'string[]',
})

export type ProjectUpdate = typeof ProjectUpdateSchema.infer

export const QaEntrySchema = type({
  'category?': 'string',
  'comment?': 'string',
  'docId?': 'string',
  'editorLink?': 'string',
  'end?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'inSource?': 'boolean',
  'isCurrent?': 'boolean',
  'module?': 'string',
  'projectId?': SimpleModelSchema,
  'severity?': 'string',
  'source?': 'string',
  'sourceLanguage?': SimpleModelSchema,
  'start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'state?': 'string',
  'targetLanguage?': SimpleModelSchema,
  'translation?': 'string',
  'uniqueKey?': 'string',
  'vendor?': SimpleModelSchema,
})

export type QaEntry = typeof QaEntrySchema.infer

export const QaFilterSchema = type({
  'budget_codes?': 'string[]',
  'categories?': 'string[]',
  'clients?': 'number[]',
  'date_from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'date_to?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'documents?': 'number[]',
  'projects?': 'number[]',
  'severities?': 'string[]',
  'source_languages?': 'string[]',
  'subjects?': 'string[]',
  'target_languages?': 'string[]',
  'vendors?': 'number[]',
})

export type QaFilter = typeof QaFilterSchema.infer

export const QaWarningsSchema = type({ 'report?': type(QaEntrySchema).array() })

export type QaWarnings = typeof QaWarningsSchema.infer

export const RegeneratePreviewResponseSchema = type({ 'link?': HrefSchema, 'source?': 'string' })

export type RegeneratePreviewResponse = typeof RegeneratePreviewResponseSchema.infer

export const ReportContentSchema = type({
  'activity_type?': type('string').describe('Activity Type'),
  'message?': type('string').describe('Report Message'),
})

export type ReportContent = typeof ReportContentSchema.infer

export const ReportFilterSchema = type({
  'budget_code?': type('string').describe('budget code filter. valid for corporate accounts only.'),
  'date_from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'date_to?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'source_languages?': type('string[]').describe('List of source language codes.'),
  'target_languages?': type('string[]').describe('List of target language codes.'),
  'users?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('List of corporate user IDs. Valid for corporate accounts only.'),
})

export type ReportFilter = typeof ReportFilterSchema.infer

export const ResponsivitySchema = type({
  'invited?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'month?': 'string',
  'notEntered?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'onlyEntered?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'week?': 'string',
  'worked?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Responsivity = typeof ResponsivitySchema.infer

export const ResponsivityListSchema = type({
  'links?': LinksMetaSchema,
  'responsivity?': type(ResponsivitySchema).array(),
})

export type ResponsivityList = typeof ResponsivityListSchema.infer

export const SalesActivitySchema = type({
  'body?': 'string',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('timestamp'),
  'created_by?': 'string',
  'type?': 'string',
})

export type SalesActivity = typeof SalesActivitySchema.infer

export const SalesActivitiesSchema = type({ 'activities?': type(SalesActivitySchema).array() })

export type SalesActivities = typeof SalesActivitiesSchema.infer

export const SalesActivityTypeSchema = type("'EMAIL' | 'NOTE' | 'INCOMING_EMAIL' | 'TASK'")

export type SalesActivityType = typeof SalesActivityTypeSchema.infer

export const StringTranslationStateSchema = type("'Approved' | 'Translated'")

export type StringTranslationState = typeof StringTranslationStateSchema.infer

export const StringInSearchSchema = type({
  'file_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'internal_project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
  ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'search_score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'source?': 'string',
  'status?': StringTranslationStateSchema,
  'string_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'target?': 'string',
  'targets?': 'string[]',
  'tm_name?': 'string',
  'type?': type("'LOCAL_PROJECT' | 'IMPORTED_TM'").describe(
    'String search result typ from ZNT. Options are LOCAL_PROJECT, IMPORTED_TM. Imported TM results should probably not be visible to end users.',
  ),
})

export type StringInSearch = typeof StringInSearchSchema.infer

export const SearchEverywhereResultSchema = type({
  'meta?': PagingMetaSchema,
  'result?': type({
    'documents?': type(DocumentInSearchSchema).array(),
    'projects?': type(ProjectInSearchSchema).array(),
    'strings?': type(StringInSearchSchema).array(),
  }),
})

export type SearchEverywhereResult = typeof SearchEverywhereResultSchema.infer

export const SingleStringSchema = type({
  'content?': type('string').describe('source string content'),
  'file_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': 'string',
})

export type SingleString = typeof SingleStringSchema.infer

export const VendorEarningStatsSchema = type({
  'total?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('total amount of USD that this user has earned in the platform so far.'),
})

export type VendorEarningStats = typeof VendorEarningStatsSchema.infer

export const VendorProjectStatsSchema = type({
  'invited?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'total number of projects that this user was invited to. TODO this key is to replace "total" key due to naming ambiguity.',
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('total number of projects that this user was invited to.'),
  'worked?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('total number of projects that this user actually worked on.'),
})

export type VendorProjectStats = typeof VendorProjectStatsSchema.infer

export const VendorWordStatsSchema = type({
  'approved?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('total number of words that this user has approved so far.'),
  'translated?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('total number of words that this user has translated so far.'),
})

export type VendorWordStats = typeof VendorWordStatsSchema.infer

export const VendorStatsSchema = type({
  'earnings?': VendorEarningStatsSchema,
  'projects?': VendorProjectStatsSchema,
  'words?': VendorWordStatsSchema,
})

export type VendorStats = typeof VendorStatsSchema.infer

export const StatsSchema = type({ 'client?': ClientStatsSchema, 'vendor?': VendorStatsSchema })

export type Stats = typeof StatsSchema.infer

export const StringTranslationSchema = type({
  'content?': type('string').describe('source string content'),
  'id?': 'string',
  'state?': StringTranslationStateSchema,
})

export type StringTranslation = typeof StringTranslationSchema.infer

export const StringWithTranslationsSchema = type(SingleStringSchema).and(
  type({ 'translations?': type({ '[string]': StringTranslationSchema }) }),
)

export type StringWithTranslations = typeof StringWithTranslationsSchema.infer

export const StringListSchema = type({
  'meta?': PagingMetaSchema,
  'translations?': type(StringWithTranslationsSchema).array(),
})

export type StringList = typeof StringListSchema.infer

export const StyleGuideSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'links?': DocumentLinksSchema,
  'name?': 'string',
  'uploaded_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix epoch time'),
})

export type StyleGuide = typeof StyleGuideSchema.infer

export const StyleGuideListSchema = type({
  'meta?': PagingMetaSchema,
  'styleguides?': type(StyleGuideSchema).array(),
})

export type StyleGuideList = typeof StyleGuideListSchema.infer

export const StyleGuideUploadRequestSchema = type({
  styleguides: type('File').describe(
    'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
  ),
})

export type StyleGuideUploadRequest = typeof StyleGuideUploadRequestSchema.infer

export const SurveyAnswerSchema = type({
  'answer?': 'string',
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'question_answer_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'question_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type SurveyAnswer = typeof SurveyAnswerSchema.infer

export const SurveyAnswersSchema = type({ 'answers?': type(SurveyAnswerSchema).array() })

export type SurveyAnswers = typeof SurveyAnswersSchema.infer

export const SurveyQuestionSchema = type({
  'answers?': type(SimpleModelSchema).array(),
  'question?': type({
    'enabled?': 'boolean',
    'format?': 'string',
    'id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'question?': 'string',
    'text?': 'string',
  }),
  'question_answers?': type(SimpleModelSchema).array(),
})

export type SurveyQuestion = typeof SurveyQuestionSchema.infer

export const SurveyQuestionsSchema = type(SurveyQuestionSchema).array()

export type SurveyQuestions = typeof SurveyQuestionsSchema.infer

export const SuspendUserRequestSchema = type({
  'reason?': type('string').describe('Suspension reason for vendor'),
})

export type SuspendUserRequest = typeof SuspendUserRequestSchema.infer

export const TokenSchema = type({
  'access_token?': 'string',
  'expires_in?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'refresh_token?': 'string',
  'scope?': 'string',
  'token_type?': 'string',
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Token = typeof TokenSchema.infer

export const TokenErrorSchema = type(ErrorSchema).and(
  type({
    'account_status?':
      "'registered' | 'email_confirmed' | 'deleted' | 'suspended' | 'rejected' | 'approved' | 'resume' | 'webinar' | 'course'",
  }),
)

export type TokenError = typeof TokenErrorSchema.infer

export const TokenRequestSchema = type({
  grant_type: type('string').describe(
    "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
  ),
  'password?': type('string').describe('MW Account password (to be used in password grant type)'),
  'refresh_token?': type('string').describe('Refresh token value for refresh token flow.'),
  scope: type('string').describe("Authorization scope. Use 'privileged' for private endpoints."),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Value for user_id grant type flow.'),
  'username?': type('string').describe('MW Account email (to be used in password grant type)'),
})

export type TokenRequest = typeof TokenRequestSchema.infer

export const TranslationMemoryUnitSchema = type({
  'sourceLanguage?': 'string',
  'sourceText?': 'string',
  'targetLanguage?': 'string',
  'targetText?': 'string',
})

export type TranslationMemoryUnit = typeof TranslationMemoryUnitSchema.infer

export const UpdatePaymentInfoSchema = type(AddressSchema).and(
  type({
    'bin?': 'string',
    'save_as_corporate_primary?': 'boolean',
    'share_with_corporate_users?': 'boolean',
    'stripeToken?': 'string',
  }),
)

export type UpdatePaymentInfo = typeof UpdatePaymentInfoSchema.infer

export const UseAsDraftPayloadSchema = type({
  'fromFileId?': 'number',
  'fromManualTranslationFileId?': 'number',
  'toManualTranslationFileId?': 'number',
})

export type UseAsDraftPayload = typeof UseAsDraftPayloadSchema.infer

export const UseAsRegularPayloadSchema = type({
  'allowOriginalFilePreview?': 'boolean',
  'allowReviewInManualEditor?': 'boolean',
  'disableInvitations?': 'boolean',
  'fromManualTranslationFileId?': 'number',
  'hideNumbers?': 'boolean',
  'recreate?': 'boolean',
})

export type UseAsRegularPayload = typeof UseAsRegularPayloadSchema.infer

export const UserGroupListSchema = type({
  'meta?': PagingMetaSchema,
  'user_groups?': type(UserGroupSchema).array(),
})

export type UserGroupList = typeof UserGroupListSchema.infer

export const UserListSchema = type({
  'meta?': PagingMetaSchema,
  'users?': type(UserSchema).array(),
})

export type UserList = typeof UserListSchema.infer

export const UserUpdateContentSchema = type(AddressSchema).and(
  type({
    'birthday?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'email?': type('string').describe('Optional. User e-mail.'),
    'first_name?': type('string').describe('Optional. User first name.'),
    'id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Optional. ID of the user being updated.'),
    'last_name?': type('string').describe('Optional. User last name.'),
    'notifications?': type({
      'phone_number?': type('string').describe('User phone number'),
      'sms_enabled?': type('boolean').describe('User sms notification setting'),
    }).describe('Notification settings'),
    'notify?': type('boolean').describe(
      'Notify new user account creation with login information and MotaWord introduction.',
    ),
    'paypal_email?': type('string').describe('Optional. Vendor paypal e-mail'),
    'require_1099?': type('boolean').describe(
      'Optional. Whether this vendor requires 1099 form in US for their earnings.',
    ),
    'user_groups?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .array()
      .describe('A list of user group IDs'),
  }),
)

export type UserUpdateContent = typeof UserUpdateContentSchema.infer

export const UsersReportSchema = type({
  'meta?': PagingMetaSchema,
  'report?': type(
    type({
      'currency?': 'string',
      'spending?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'user?': UserSchema,
      'word_count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ).array(),
})

export type UsersReport = typeof UsersReportSchema.infer

export const VendorWithNeedsSchema = type({
  'matchedNeeds?': type(FileNeedsVendorSchema).array(),
  'userId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type VendorWithNeeds = typeof VendorWithNeedsSchema.infer

export const VendorInvitationListSchema = type({ 'vendors?': type(VendorWithNeedsSchema).array() })

export type VendorInvitationList = typeof VendorInvitationListSchema.infer

export const VendorTagSchema = type({ 'color?': 'string', 'name?': 'string' })

export type VendorTag = typeof VendorTagSchema.infer

export const WebhookSchema = type({
  'callback_url?': type('string').describe(
    "Webhook URL. We will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
  ),
})

export type Webhook = typeof WebhookSchema.infer

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const MwoAuthSecurityScheme = {
  description: 'OAuth2 authentication, Client Credentials flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: '/token',
      refreshUrl: '/token',
      scopes: { default: 'default', privileged: 'privileged' },
      tokenUrl: '/token',
    },
    clientCredentials: {
      scopes: { default: 'default', privileged: 'privileged' },
      tokenUrl: '/token',
    },
    password: {
      refreshUrl: '/token',
      scopes: { default: 'default', privileged: 'privileged' },
      tokenUrl: '/token',
    },
  },
  type: 'oauth2',
}

export const getHandler = defineHandler({ response: { '~standard': type({})['~standard'] } })

export const getAsyncDownloadHandler = defineHandler({
  query: { '~standard': type({ async_request_key: 'string' })['~standard'] },
})

export const getBlogsHandler = defineHandler({
  query: {
    '~standard': type({
      'locale?': 'string',
      'fallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BlogArticleListSchema['~standard'] },
})

export const deleteCacheKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getCommissionsHandler = defineHandler({
  response: { '~standard': CommissionListSchema['~standard'] },
})

export const postCommissionsHandler = defineHandler({
  json: { '~standard': ReportFilterSchema['~standard'] },
  response: { '~standard': CommissionListSchema['~standard'] },
})

export const getContinuousProjectsHandler = defineHandler({
  query: { '~standard': type({ 'type?': "'active' | null" })['~standard'] },
  response: { '~standard': ContinuousProjectsListSchema['~standard'] },
})

export const postContinuousProjectsHandler = defineHandler({
  json: { '~standard': ContinuousProjectSchema['~standard'] },
  response: { '~standard': ContinuousProjectSchema['~standard'] },
})

export const getContinuousProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ContinuousProjectSchema['~standard'] },
})

export const postContinuousProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ContinuousProjectUpdateContentSchema['~standard'] },
  response: { '~standard': ContinuousProjectSchema['~standard'] },
})

export const deleteContinuousProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getContinuousProjectsIdAnalyticsTokenHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': AnalyticsTokenSchema['~standard'] },
})

export const postContinuousProjectsIdCollectAnalyticsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': AnalyticsCollectionSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postContinuousProjectsIdCompleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postContinuousProjectsIdDocumentsQuoteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': GetQuotesForDocumentsBodySchema['~standard'] },
  response: { '~standard': ProjectListSchema['~standard'] },
})

export const postContinuousProjectsIdDocumentsDocumentIdCompleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postContinuousProjectsIdDocumentsDocumentIdQuoteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectListSchema['~standard'] },
})

export const postContinuousProjectsIdLanguagesQuoteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': GetQuotesForLanguagesBodySchema['~standard'] },
  response: { '~standard': ProjectListSchema['~standard'] },
})

export const postContinuousProjectsIdLanguagesTargetLanguageCompleteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      targetLanguage: 'string',
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postContinuousProjectsIdLanguagesTargetLanguageQuoteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      targetLanguage: 'string',
    })['~standard'],
  },
  response: { '~standard': ProjectListSchema['~standard'] },
})

export const getContinuousProjectsIdSubscriptionHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const putContinuousProjectsIdSubscriptionHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const postContinuousProjectsIdSubscriptionHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const deleteContinuousProjectsIdSubscriptionHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const putContinuousProjectsIdSubscriptionPaymentHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const postContinuousProjectsIdTranslateTargetLanguageHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      targetLanguage: 'string',
    })['~standard'],
  },
  json: { '~standard': InstantTranslationRequestSchema['~standard'] },
  response: { '~standard': InstantTranslationResultSchema['~standard'] },
})

export const getContinuousProjectsProjectIdDocumentsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'filterByLanguage?': 'string' })['~standard'] },
  response: { '~standard': ContinuousProjectDocumentListSchema['~standard'] },
})

export const postContinuousProjectsProjectIdDocumentsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': AddOrUpdateDocumentRequestSchema['~standard'] },
  response: { '~standard': ContinuousProjectDocumentSchema['~standard'] },
})

export const postContinuousProjectsProjectIdDocumentsProgressHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ContinuousProjectDocumentProgressBodySchema['~standard'] },
  response: { '~standard': ProgressSchema['~standard'] },
})

export const postContinuousProjectsProjectIdDocumentsStringsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ContinuousProjectDocumentStringsBodySchema['~standard'] },
  response: { '~standard': StringListSchema['~standard'] },
})

export const getContinuousProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ContinuousProjectDocumentSchema['~standard'] },
})

export const postContinuousProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': AddOrUpdateDocumentRequestSchema['~standard'] },
  response: { '~standard': ContinuousProjectDocumentSchema['~standard'] },
})

export const getContinuousProjectsProjectIdDocumentsDocumentIdProgressHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'filterByLanguage?': 'string' })['~standard'] },
  response: { '~standard': ProgressSchema['~standard'] },
})

export const getContinuousProjectsProjectIdDocumentsDocumentIdStringsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': StringListSchema['~standard'] },
})

export const getContinuousProjectsProjectIdInvoicesHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ContinuousProjectInvoicesSchema['~standard'] },
})

export const getContinuousProjectsProjectIdProgressHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'filterByLanguage?': 'string' })['~standard'] },
  response: { '~standard': ContinuousProjectProgressSchema['~standard'] },
})

export const getContinuousProjectsProjectIdStringsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': StringListSchema['~standard'] },
})

export const getContinuousProjectsProjectIdStringsCachedHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'flatten?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ContinuousProjectCacheSchema['~standard'] },
})

export const deleteContinuousProjectsProjectIdStringsCachedHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'locale?': 'string',
      'file_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postContinuousProjectsProjectIdStringsRecacheTmsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'locale?': 'string',
      'file_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getContinuousProjectsProjectIdWidgetsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ActiveWidgetListSchema['~standard'] },
})

export const postContinuousProjectsProjectIdWidgetsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ActiveWidgetSchema['~standard'] },
  response: { '~standard': ActiveWidgetSchema['~standard'] },
})

export const getContinuousProjectsProjectIdWidgetsWidgetIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      widgetId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ActiveWidgetSchema['~standard'] },
})

export const postContinuousProjectsProjectIdWidgetsWidgetIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      widgetId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ActiveWidgetSchema['~standard'] },
  response: { '~standard': ActiveWidgetSchema['~standard'] },
})

export const deleteContinuousProjectsProjectIdWidgetsWidgetIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      widgetId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postContinuousProjectsProjectIdWidgetsWidgetIdResetTokenHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      widgetId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ActiveWidgetSchema['~standard'] },
})

export const getCorporateHandler = defineHandler({
  response: { '~standard': CorporateAccountSchema['~standard'] },
})

export const getCorporatePermissionsHandler = defineHandler({
  response: { '~standard': PermissionListSchema['~standard'] },
})

export const getCorporateUserGroupsHandler = defineHandler({
  response: { '~standard': UserGroupListSchema['~standard'] },
})

export const postCorporateUserGroupsHandler = defineHandler({
  json: { '~standard': UserGroupSchema['~standard'] },
  response: { '~standard': UserGroupSchema['~standard'] },
})

export const getCorporateUsersHandler = defineHandler({
  response: { '~standard': UserListSchema['~standard'] },
})

export const postCorporateUsersHandler = defineHandler({
  json: { '~standard': UserUpdateContentSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getCorporatesAllHandler = defineHandler({
  response: { '~standard': type(CorporateAccountSchema).array()['~standard'] },
})

export const getCorporatesCorporateIdHandler = defineHandler({
  param: {
    '~standard': type({
      corporateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': CorporateAccountSchema['~standard'] },
})

export const getCorporatesCorporateIdPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      corporateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PermissionListSchema['~standard'] },
})

export const getCorporatesCorporateIdUserGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      corporateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': UserGroupListSchema['~standard'] },
})

export const postCorporatesCorporateIdUserGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      corporateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UserGroupSchema['~standard'] },
  response: { '~standard': UserGroupSchema['~standard'] },
})

export const getCorporatesCorporateIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      corporateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': UserListSchema['~standard'] },
})

export const deleteDeleteAccountHandler = defineHandler({
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': 'string',
      'type_filter?':
        "'ALL' | 'TEXT_DOCUMENTS' | 'PRESENTATIONS' | 'SPREADSHEETS' | 'PDFS' | 'IMAGES' | 'SUBTITLES' | 'DESIGNS' | 'LOCALIZATION' | 'WEB' | 'STYLE_GUIDES' | 'GLOSSARIES'",
      'language_code?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'order_by?': "'id' | 'updated_at' | 'created_at' | 'name'",
      'order_type?': ListOrderTypeSchema,
      'with[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'preview' | 'editors'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': DocumentListSchema['~standard'] },
})

export const getDocumentsSubjectsHandler = defineHandler({
  response: { '~standard': type(DocumentSubjectsSchema).array()['~standard'] },
})

export const getDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string' })['~standard'] },
  response: { '~standard': ContinuousProjectDocumentSchema['~standard'] },
})

export const getDocumentsDocumentIdProgressHandler = defineHandler({
  param: {
    '~standard': type({
      documentId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': ProgressSchema['~standard'] },
})

export const postDocumentsDocumentIdRegeneratePreviewHandler = defineHandler({
  param: {
    '~standard': type({
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': RegeneratePreviewResponseSchema['~standard'] },
})

export const getDocumentsDocumentIdSimilarsHandler = defineHandler({
  param: {
    '~standard': type({
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'with[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'preview' | 'editors'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': DocumentListSchema['~standard'] },
})

export const postDocumentsDocumentIdUseAsDraftHandler = defineHandler({
  param: {
    '~standard': type({
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UseAsDraftPayloadSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postDocumentsDocumentIdUseAsRegularHandler = defineHandler({
  param: {
    '~standard': type({
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UseAsRegularPayloadSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postDowngradeProofreaderHandler = defineHandler({
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getEarningsHandler = defineHandler({
  response: { '~standard': EarningsSchema['~standard'] },
})

export const getFormatsHandler = defineHandler({ response: { '~standard': type({})['~standard'] } })

export const postFreezeAccountHandler = defineHandler({
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getGlossaryHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const postGlossaryHandler = defineHandler({
  form: { '~standard': AccountGlossaryUploadRequestSchema['~standard'] },
  json: { '~standard': AccountGlossaryUploadRequestSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getIntegrationsTokenHandler = defineHandler({
  response: { '~standard': IntegrationsTokenSchema['~standard'] },
})

export const postInvitationVendorsHandler = defineHandler({
  json: { '~standard': type(FileNeedsVendorSchema).array()['~standard'] },
  response: { '~standard': VendorInvitationListSchema['~standard'] },
})

export const getLanguagesHandler = defineHandler({
  response: { '~standard': type(LanguageSchema).array()['~standard'] },
})

export const postLocationHandler = defineHandler({
  json: { '~standard': LocationUpdateContentSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postMakeProofreaderHandler = defineHandler({
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getMeHandler = defineHandler({ response: { '~standard': UserSchema['~standard'] } })

export const postMeHandler = defineHandler({
  json: { '~standard': UserUpdateContentSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postMlDeliveryPredictionHandler = defineHandler({
  json: { '~standard': DeliveryPredictionPayloadSchema['~standard'] },
  response: { '~standard': DeliveryPredictionResponseSchema['~standard'] },
})

export const postNotificationsSubscribeHandler = defineHandler({
  json: { '~standard': NotificationSubscriptionSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postNotificationsUnsubscribeHandler = defineHandler({
  json: { '~standard': NotificationSubscriptionSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postPamChatHandler = defineHandler({
  json: { '~standard': PamMessageSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getPamProfilesClientClientIdHandler = defineHandler({
  param: {
    '~standard': type({
      clientId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ClientProfileSchema['~standard'] },
})

export const getPamProjectsProjectIdCompletionReportHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectCompletionReportSchema['~standard'] },
})

export const postPasswordHandler = defineHandler({
  json: { '~standard': PasswordUpdateContentSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getPaymentHandler = defineHandler({
  response: { '~standard': PaymentInfoSchema['~standard'] },
})

export const postPaymentHandler = defineHandler({
  json: { '~standard': UpdatePaymentInfoSchema['~standard'] },
  response: { '~standard': PaymentInfoSchema['~standard'] },
})

export const postPaymentResetCorporatePaymentCodeHandler = defineHandler({
  response: { '~standard': CreditCardSchema['~standard'] },
})

export const postPaymentToggleCorporateAutoChargeHandler = defineHandler({
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getPaymentCardIdHandler = defineHandler({
  param: {
    '~standard': type({
      cardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': CreditCardSchema['~standard'] },
})

export const deletePaymentCardIdDeleteHandler = defineHandler({
  param: {
    '~standard': type({
      cardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postPaymentCardIdResetPaymentCodeHandler = defineHandler({
  param: {
    '~standard': type({
      cardId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': CreditCardSchema['~standard'] },
})

export const getPermissionsHandler = defineHandler({
  response: { '~standard': PermissionListSchema['~standard'] },
})

export const postProfilePictureHandler = defineHandler({
  form: { '~standard': ProfilePictureUploadSchema['~standard'] },
  json: { '~standard': ProfilePictureUploadSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'status[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          ProjectStatusSchema.describe(
            'progress-related project status enums are not supported, such as "translated", "proofread".',
          ),
        ).array(),
      ),
      'with_pending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'with_started?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'with_completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order_by?': "'id' | 'status' | 'delivery' | 'price'",
      'order_type?': ListOrderTypeSchema,
      'with[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'client' | 'vendor'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ProjectListSchema['~standard'] },
})

export const postProjectsHandler = defineHandler({
  form: {
    '~standard': type({
      'callback_url?': type('string').describe(
        "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
      ),
      'coupon_code?': type('string').describe('Coupon code to redeem'),
      'custom?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value.',
        ),
      'documents[]?': type('File').describe(
        'Optional. You can add as many files as you want in documents[] parameter. Or you add your documents later in separate calls.',
      ),
      'glossaries[]?': type('File').describe(
        'Optional. Only one glossary is supported at the moment.',
      ),
      'source_language?': 'string',
      'styleguides[]?': type('File').describe(
        'Optional. You can add as many files as you want in styleguides[] parameter. Or you add your style guides later in separate calls.',
      ),
      'target_languages[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': NewProjectSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getProjectsFromInternalIdProjectIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectIdSchema['~standard'] },
})

export const getProjectsVendorHandler = defineHandler({
  query: {
    '~standard': type({
      'joined?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectListSchema['~standard'] },
})

export const getProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'with[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'client' | 'vendor' | 'score'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const putProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'callback_url?': type('string').describe(
        "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
      ),
      'coupon_code?': type('string').describe('Coupon code to redeem'),
      'custom?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
        ),
      'source_language?': 'string',
      'target_languages[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: { '~standard': ProjectUpdateSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const deleteProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postProjectsIdAssignCmHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': CMSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getProjectsIdCallbackActionTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      actionType: "'translated' | 'proofread' | 'completed'",
    })['~standard'],
  },
  response: { '~standard': CallbackResultSchema['~standard'] },
})

export const postProjectsIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': CancelProjectRequestSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postProjectsIdDeliverHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getProjectsIdDownloadHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getProjectsIdDownloadLanguageHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      language: 'string',
    })['~standard'],
  },
})

export const postProjectsIdEmailQuoteHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getProjectsIdInvoiceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getProjectsIdInvoiceHtmlHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getProjectsIdInvoicePdfHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const postProjectsIdLaunchHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ProjectPaymentSchema['~standard'] },
  response: { '~standard': ProjectLaunchResponseSchema['~standard'] },
})

export const postProjectsIdPackageHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'async?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getProjectsIdPackageCheckHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'key?': 'string' })['~standard'] },
  response: { '~standard': PackageStatusSchema['~standard'] },
})

export const postProjectsIdPackageLanguageHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      language: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'async?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PackageSchema['~standard'] },
})

export const getProjectsIdProgressHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ProgressSchema['~standard'] },
})

export const postProjectsIdRecreateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postProjectsIdReportsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ReportContentSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getProjectsIdSalesActivitiesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'excludeOwner?': 'string', 'type?': SalesActivityTypeSchema })['~standard'],
  },
  response: { '~standard': SalesActivitiesSchema['~standard'] },
})

export const postProjectsIdSalesActivitiesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'subject?': 'string',
      'timestamp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'type?': type('string').describe('Activity Type'),
    })['~standard'],
  },
  json: { '~standard': NewSalesActivitySchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getProjectsIdWebhooksHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const putProjectsIdWebhooksHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': WebhookSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const postProjectsIdWebhooksHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': WebhookSchema['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const deleteProjectsIdWebhooksHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getProjectsProjectIdActivitiesHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ActivityListSchema['~standard'] },
})

export const getProjectsProjectIdActivitiesActivityIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      activityId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ActivitySchema['~standard'] },
})

export const postProjectsProjectIdActivitiesActivityIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      activityId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      comment: type('string').describe('Comment text.'),
      'commented_at?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix epoch time'),
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'links?': CommentLinksSchema,
    })['~standard'],
  },
  json: { '~standard': CommentSchema['~standard'] },
  response: { '~standard': CommentSchema['~standard'] },
})

export const getProjectsProjectIdActivitiesActivityIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      activityId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': CommentListSchema['~standard'] },
})

export const getProjectsProjectIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': CommentListSchema['~standard'] },
})

export const getProjectsProjectIdDocumentsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'with[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'preview' | 'editors'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': DocumentListSchema['~standard'] },
})

export const postProjectsProjectIdDocumentsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'documents[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe('You can add as many files as you want in documents[] parameter.'),
      'schemes[]?': type('string').describe(
        'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
      ),
      'source-links[]?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'name?': 'string',
              'size?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('file size in bytes. optional.'),
              'source?': type("'dropbox' | 'googledrive' | 'icloud'").describe(
                'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
              ),
              'url?': 'string.url',
            }),
          ).array(),
        )
        .describe(
          'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
        ),
    })['~standard'],
  },
  json: { '~standard': DocumentUpdatesSchema['~standard'] },
  response: { '~standard': DocumentListSchema['~standard'] },
})

export const getProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'with[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'preview' | 'editors'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const postProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'documents?': type('File').describe(
        'Single file data. The name is plural to provide a consistent naming convention.',
      ),
      'schemes?': type('string').describe(
        'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
      ),
      'source-link?': type({
        'name?': 'string',
        'size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('file size in bytes. optional.'),
        'source?': type("'dropbox' | 'googledrive' | 'icloud'").describe(
          'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
        ),
        'url?': 'string.url',
      }),
    })['~standard'],
  },
  json: { '~standard': DocumentUploadRequestSchema['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const deleteProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getProjectsProjectIdDocumentsDocumentIdDownloadHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getProjectsProjectIdDocumentsDocumentIdTranslationsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': StringListSchema['~standard'] },
})

export const getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        language: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
  })

export const getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      documentId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      language: 'string',
    })['~standard'],
  },
  response: { '~standard': StringListSchema['~standard'] },
})

export const getProjectsProjectIdGlossariesHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GlossaryListSchema['~standard'] },
})

export const postProjectsProjectIdGlossariesHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: { '~standard': GlossaryUploadRequestSchema['~standard'] },
  json: { '~standard': GlossaryUploadRequestSchema['~standard'] },
  response: { '~standard': GlossarySchema['~standard'] },
})

export const getProjectsProjectIdGlossariesGlossaryIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      glossaryId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': GlossarySchema['~standard'] },
})

export const putProjectsProjectIdGlossariesGlossaryIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      glossaryId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: { '~standard': GlossaryUploadRequestSchema['~standard'] },
  json: { '~standard': GlossaryUploadRequestSchema['~standard'] },
  response: { '~standard': GlossarySchema['~standard'] },
})

export const deleteProjectsProjectIdGlossariesGlossaryIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      glossaryId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getProjectsProjectIdGlossariesGlossaryIdDownloadHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      glossaryId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getProjectsProjectIdStringsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': StringListSchema['~standard'] },
})

export const postProjectsProjectIdStringsPackageHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'async?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'format?': 'string',
    })['~standard'],
  },
  response: { '~standard': AsyncOperationStatusSchema['~standard'] },
})

export const getProjectsProjectIdStringsPackageStatusHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ async_request_key: 'string' })['~standard'] },
  response: { '~standard': AsyncOperationStatusSchema['~standard'] },
})

export const postProjectsProjectIdStringsLanguageCodePackageHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      languageCode: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'async?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'format?': 'string',
    })['~standard'],
  },
  response: { '~standard': AsyncOperationStatusSchema['~standard'] },
})

export const getProjectsProjectIdStringsLanguageCodePackageStatusHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      languageCode: 'string',
    })['~standard'],
  },
  query: { '~standard': type({ async_request_key: 'string' })['~standard'] },
  response: { '~standard': AsyncOperationStatusSchema['~standard'] },
})

export const getProjectsProjectIdStringsLanguageHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      language: 'string',
    })['~standard'],
  },
  response: { '~standard': StringListSchema['~standard'] },
})

export const getProjectsProjectIdStyleguidesHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'with[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'preview'[]"),
    })['~standard'],
  },
  response: { '~standard': StyleGuideListSchema['~standard'] },
})

export const postProjectsProjectIdStyleguidesHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: { '~standard': StyleGuideUploadRequestSchema['~standard'] },
  json: { '~standard': StyleGuideUploadRequestSchema['~standard'] },
  response: { '~standard': StyleGuideListSchema['~standard'] },
})

export const getProjectsProjectIdStyleguidesStyleGuideIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      styleGuideId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'with[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'preview'[]"),
    })['~standard'],
  },
  response: { '~standard': StyleGuideSchema['~standard'] },
})

export const putProjectsProjectIdStyleguidesStyleGuideIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      styleGuideId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: { '~standard': StyleGuideUploadRequestSchema['~standard'] },
  json: { '~standard': StyleGuideUploadRequestSchema['~standard'] },
  response: { '~standard': StyleGuideSchema['~standard'] },
})

export const deleteProjectsProjectIdStyleguidesStyleGuideIdHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      styleGuideId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getProjectsProjectIdStyleguidesStyleGuideIdDownloadHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      styleGuideId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getProjectsProjectIdTranslationsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': StringListSchema['~standard'] },
})

export const getProjectsProjectIdTranslationsLanguageHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      language: 'string',
    })['~standard'],
  },
  response: { '~standard': StringListSchema['~standard'] },
})

export const getProjectsProjectIdVendorsHandler = defineHandler({
  param: {
    '~standard': type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': UserListSchema['~standard'] },
})

export const postReportsFilterHandler = defineHandler({
  json: { '~standard': FilterDatesSchema['~standard'] },
  response: { '~standard': FilterContentsSchema['~standard'] },
})

export const postReportsLanguagePairsHandler = defineHandler({
  json: { '~standard': ReportFilterSchema['~standard'] },
  response: { '~standard': LanguagePairsReportSchema['~standard'] },
})

export const postReportsProjectsHandler = defineHandler({
  json: { '~standard': ReportFilterSchema['~standard'] },
  response: { '~standard': ProjectListSchema['~standard'] },
})

export const postReportsQaHandler = defineHandler({
  json: { '~standard': QaFilterSchema['~standard'] },
  response: { '~standard': QaWarningsSchema['~standard'] },
})

export const postReportsUsersHandler = defineHandler({
  json: { '~standard': ReportFilterSchema['~standard'] },
  response: { '~standard': UsersReportSchema['~standard'] },
})

export const postResendEmailConfirmationHandler = defineHandler({
  response: {
    '~standard': type(OperationStatusSchema).and(
      type({ 'status?': "'success' | 'already_confirmed'" }),
    )['~standard'],
  },
})

export const getResponsivityHandler = defineHandler({
  query: { '~standard': type({ 'period?': "'monthly' | 'weekly'" })['~standard'] },
  response: { '~standard': ResponsivityListSchema['~standard'] },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'include[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'projects' | 'documents' | 'strings'").array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': SearchEverywhereResultSchema['~standard'] },
})

export const postSearchDocumentsReindexHandler = defineHandler({
  response: { '~standard': AsyncOperationStatusSchema['~standard'] },
})

export const getSearchDocumentsReindexStatusHandler = defineHandler({
  query: { '~standard': type({ async_request_key: 'string' })['~standard'] },
  response: { '~standard': AsyncOperationStatusSchema['~standard'] },
})

export const getStatsHandler = defineHandler({
  response: { '~standard': StatsSchema['~standard'] },
})

export const getStatsCommissionsHandler = defineHandler({
  response: { '~standard': CommissionStatsSchema['~standard'] },
})

export const postStatsCommissionsHandler = defineHandler({
  json: { '~standard': ReportFilterSchema['~standard'] },
  response: { '~standard': CommissionStatsSchema['~standard'] },
})

export const getStatsPopularPairsHandler = defineHandler({
  response: { '~standard': PopularLanguagePairsSchema['~standard'] },
})

export const getStatsProjectsHandler = defineHandler({
  response: { '~standard': ClientProjectStatsSchema['~standard'] },
})

export const getStatsStringsHandler = defineHandler({
  response: { '~standard': ClientStringStatsSchema['~standard'] },
})

export const getStringsHandler = defineHandler({
  query: {
    '~standard': type({
      'source_language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ClientStringsSchema['~standard'] },
})

export const putStringsHandler = defineHandler({
  json: { '~standard': TranslationMemoryUnitSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postStringsHandler = defineHandler({
  json: { '~standard': DeprecatedStringTranslationContentSchema['~standard'] },
  response: { '~standard': MachineTranslatedStringsSchema['~standard'] },
})

export const postStringsLanguageCodePackageHandler = defineHandler({
  param: { '~standard': type({ languageCode: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'async?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'email?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': AsyncOperationStatusSchema['~standard'] },
})

export const getStringsLanguageCodePackageStatusHandler = defineHandler({
  param: { '~standard': type({ languageCode: 'string' })['~standard'] },
  query: { '~standard': type({ async_request_key: 'string' })['~standard'] },
  response: { '~standard': AsyncOperationStatusSchema['~standard'] },
})

export const getStyleguideHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const postStyleguideHandler = defineHandler({
  form: { '~standard': AccountStyleGuideUploadRequestSchema['~standard'] },
  json: { '~standard': AccountStyleGuideUploadRequestSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getSurveysScopeTypeHandler = defineHandler({
  param: { '~standard': type({ scope: 'string', type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'attach_answers_for_project?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': SurveyQuestionsSchema['~standard'] },
})

export const postSurveysScopeTypeHandler = defineHandler({
  param: { '~standard': type({ scope: 'string', type: 'string' })['~standard'] },
  json: { '~standard': SurveyAnswersSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getSwaggerHandler = defineHandler({})

export const postTokenHandler = defineHandler({
  form: {
    '~standard': type({
      grant_type: type('string').describe(
        "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
      ),
      'password?': type('string').describe(
        'MW Account password (to be used in password grant type)',
      ),
      'refresh_token?': type('string').describe('Refresh token value for refresh token flow.'),
      scope: type('string').describe(
        "Authorization scope. Use 'privileged' for private endpoints.",
      ),
      'user_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Value for user_id grant type flow.'),
      'username?': type('string').describe('MW Account email (to be used in password grant type)'),
    })['~standard'],
  },
  json: { '~standard': TokenRequestSchema['~standard'] },
  response: { '~standard': TokenSchema['~standard'] },
})

export const postUnfreezeAccountHandler = defineHandler({
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getUserGroupsHandler = defineHandler({
  response: { '~standard': UserGroupListSchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'user_type?': "'vendor' | 'all'",
      'search?': 'string',
      'email?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserListSchema['~standard'] },
})

export const postUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUsersAvailableVendorsHandler = defineHandler({
  query: {
    '~standard': type({
      'with[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'user'[]"),
    })['~standard'],
  },
  json: { '~standard': AvailableVendorsFilterSchema['~standard'] },
  response: { '~standard': UserListSchema['~standard'] },
})

export const postUsersFilterHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order_by?': 'string',
      'order?': 'string',
    })['~standard'],
  },
  json: { '~standard': FilterVendorRequestSchema['~standard'] },
  response: { '~standard': UserListSchema['~standard'] },
})

export const postUsersSendPasswordReminderHandler = defineHandler({
  json: { '~standard': EmailSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getUsersTagsHandler = defineHandler({
  response: { '~standard': type(VendorTagSchema).array()['~standard'] },
})

export const getUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': UserUpdateContentSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUserIdApproveHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const deleteUserIdDeleteAccountHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getUserIdDocumentsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': 'string',
      'type_filter?':
        "'ALL' | 'TEXT_DOCUMENTS' | 'PRESENTATIONS' | 'SPREADSHEETS' | 'PDFS' | 'IMAGES' | 'SUBTITLES' | 'DESIGNS' | 'LOCALIZATION' | 'WEB' | 'STYLE_GUIDES' | 'GLOSSARIES'",
      'language_code?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'order_by?': "'id' | 'updated_at' | 'created_at' | 'name'",
      'order_type?': ListOrderTypeSchema,
    })['~standard'],
  },
  response: { '~standard': DocumentListSchema['~standard'] },
})

export const postUserIdDowngradeProofreaderHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getUserIdEarningsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': EarningsSchema['~standard'] },
})

export const postUserIdFreezeAccountHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postUserIdMakeProofreaderHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postUserIdNotificationsSubscribeHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': NotificationSubscriptionSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postUserIdNotificationsUnsubscribeHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': NotificationSubscriptionSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getUserIdPaymentHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PaymentInfoSchema['~standard'] },
})

export const postUserIdPaymentHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': PaymentInfoSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getUserIdPermissionsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PermissionListSchema['~standard'] },
})

export const postUserIdProfilePictureHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: { '~standard': ProfilePictureUploadSchema['~standard'] },
  json: { '~standard': ProfilePictureUploadSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getUserIdProjectsVendorHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'joined?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ProjectListSchema['~standard'] },
})

export const postUserIdRejectHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postUserIdResendEmailConfirmationHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(type(OperationStatusSchema).and(type({ 'status?': "'success'" }))).or(
      type(OperationStatusSchema).and(type({ 'status?': "'already_confirmed'" })),
    )['~standard'],
  },
})

export const getUserIdResponsivityHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'period?': "'monthly' | 'weekly'" })['~standard'] },
  response: { '~standard': ResponsivityListSchema['~standard'] },
})

export const getUserIdStatsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': StatsSchema['~standard'] },
})

export const getUserIdStatsPopularPairsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PopularLanguagePairsSchema['~standard'] },
})

export const getUserIdStatsProjectsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ClientProjectStatsSchema['~standard'] },
})

export const postUserIdSuspendHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': SuspendUserRequestSchema['~standard'] },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const postUserIdUnfreezeAccountHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': OperationStatusSchema['~standard'] },
})

export const getUserIdUserGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': UserGroupListSchema['~standard'] },
})

export const postUserIdUserGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': ActiveWidgetSchema['~standard'] },
  response: { '~standard': UserGroupListSchema['~standard'] },
})
