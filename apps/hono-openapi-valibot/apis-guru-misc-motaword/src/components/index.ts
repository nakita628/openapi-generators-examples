import * as v from 'valibot'

export const AccountGlossaryUploadRequestSchema = v.pipe(
  v.object({
    glossary: v.pipe(
      v.file(),
      v.description('Glossary file. Currently supported formats: .xlsx, .tbx'),
    ),
  }),
  v.metadata({ ref: 'AccountGlossaryUploadRequest' }),
)

export type AccountGlossaryUploadRequest = v.InferOutput<typeof AccountGlossaryUploadRequestSchema>

export const AccountStyleGuideUploadRequestSchema = v.pipe(
  v.object({
    styleguide: v.pipe(
      v.file(),
      v.description('Style guide file. Currently supported formats: .pdf, .docx, .txt'),
    ),
  }),
  v.metadata({ ref: 'AccountStyleGuideUploadRequest' }),
)

export type AccountStyleGuideUploadRequest = v.InferOutput<
  typeof AccountStyleGuideUploadRequestSchema
>

export const ActiveWidgetSchema = v.pipe(
  v.object({
    allow_hash_in_url: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, hash params are included in filenames. When false, params are ignored.',
        ),
      ),
    ),
    allow_query_in_url: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, query params are included in filenames. When false, params are ignored.',
        ),
      ),
    ),
    auto_detect_source_language: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
    ),
    elements: v.optional(
      v.pipe(v.string(), v.description('Continuous project exclusive elements and rules')),
    ),
    follow_user: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specify whether we should follow the user around in your website and automatically translate pages.',
        ),
      ),
    ),
    force_cache_refresh_interval: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    language_mappings: v.optional(
      v.pipe(v.string(), v.description('Continuous project language mappings')),
    ),
    live: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
        ),
      ),
    ),
    modify_links: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
        ),
      ),
    ),
    name: v.optional(v.string()),
    optimize_per_page: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
        ),
      ),
    ),
    pages: v.optional(v.pipe(v.string(), v.description('Continuous project page rules'))),
    path_regex: v.optional(
      v.pipe(v.string(), v.description('Custom regex for path-type URL mode.')),
    ),
    position: v.optional(
      v.pipe(v.string(), v.description('Options are "bottom-left", "bottom-right", "in-place"')),
    ),
    query_name: v.pipe(
      v.optional(v.string(), 'locale'),
      v.description(
        "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
      ),
    ),
    reboot_on_url_change: v.optional(
      v.pipe(
        v.boolean(),
        v.description('When true, Active ecosystem reboots itself when url changes.'),
      ),
    ),
    restricted_domains: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "JSON string for a list of domains that this widget's API interactions are limited to.",
        ),
      ),
    ),
    sections: v.optional(v.pipe(v.string(), v.description('Continuous project section rules'))),
    test_mode: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
        ),
      ),
    ),
    theme: v.optional(v.pipe(v.string(), v.description('\\"light\\", \\"dark\\" OR custom JSON.'))),
    token: v.optional(
      v.pipe(
        v.string(),
        v.description('Token that you should use when you are using this widget on your website.'),
      ),
    ),
    url_change_mode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
        ),
      ),
    ),
    url_mode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
        ),
      ),
    ),
    use_cache: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
        ),
      ),
    ),
    use_dummy_translations: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
        ),
      ),
    ),
    variables: v.optional(
      v.pipe(v.string(), v.description('Continuous project variable definitions')),
    ),
  }),
  v.metadata({ ref: 'ActiveWidget' }),
)

export type ActiveWidget = v.InferOutput<typeof ActiveWidgetSchema>

export const HrefSchema = v.pipe(
  v.partial(v.object({ href: v.string() })),
  v.metadata({ ref: 'Href' }),
)

export type Href = v.InferOutput<typeof HrefSchema>

export const LinksMetaSchema = v.pipe(
  v.partial(v.object({ self: HrefSchema })),
  v.metadata({ ref: 'LinksMeta' }),
)

export type LinksMeta = v.InferOutput<typeof LinksMetaSchema>

export const PagingLinksMetaSchema = v.pipe(
  v.intersect([LinksMetaSchema, v.partial(v.object({ next: v.string(), previous: v.string() }))]),
  v.metadata({ ref: 'PagingLinksMeta' }),
)

export type PagingLinksMeta = v.InferOutput<typeof PagingLinksMetaSchema>

export const PagingMetaSchema = v.pipe(
  v.partial(
    v.object({
      paging: v.object({
        count: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        links: v.optional(PagingLinksMetaSchema),
        page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          1n,
        ),
        per_page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          10n,
        ),
        total_count: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    }),
  ),
  v.metadata({ ref: 'PagingMeta' }),
)

export type PagingMeta = v.InferOutput<typeof PagingMetaSchema>

export const ActiveWidgetListSchema = v.pipe(
  v.partial(v.object({ meta: PagingMetaSchema, widgets: v.array(ActiveWidgetSchema) })),
  v.metadata({ ref: 'ActiveWidgetList' }),
)

export type ActiveWidgetList = v.InferOutput<typeof ActiveWidgetListSchema>

export const ActivityLinksSchema = v.pipe(
  v.intersect([
    LinksMetaSchema,
    v.partial(v.object({ comments: HrefSchema, project: HrefSchema })),
  ]),
  v.metadata({ ref: 'ActivityLinks' }),
)

export type ActivityLinks = v.InferOutput<typeof ActivityLinksSchema>

export const ActivitySchema = v.pipe(
  v.partial(
    v.object({
      activity_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix epoch time'),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      links: ActivityLinksSchema,
      source_text: v.pipe(v.string(), v.description('Source text')),
      target_text: v.pipe(
        v.string(),
        v.description(
          'Target text of the activity, which is actually the translation of the source text.',
        ),
      ),
      translator: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unique identifier of the translator/proofreader of this activity.'),
      ),
      type: v.pipe(
        v.picklist(['translated', 'proofread']),
        v.description(
          "Currently there are two available activity types; 'translated', 'proofread'.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Activity' }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const ActivityListSchema = v.pipe(
  v.partial(v.object({ activities: v.array(ActivitySchema), meta: PagingMetaSchema })),
  v.metadata({ ref: 'ActivityList' }),
)

export type ActivityList = v.InferOutput<typeof ActivityListSchema>

export const FileAsDataSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.string(), v.description('Base64 encoded contents of your file.')),
      name: v.pipe(v.string(), v.description('Name of your file')),
    }),
  ),
  v.metadata({ ref: 'FileAsData' }),
)

export type FileAsData = v.InferOutput<typeof FileAsDataSchema>

export const AddOrUpdateDocumentRequestSchema = v.pipe(
  v.partial(v.object({ document: FileAsDataSchema })),
  v.metadata({ ref: 'AddOrUpdateDocumentRequest' }),
)

export type AddOrUpdateDocumentRequest = v.InferOutput<typeof AddOrUpdateDocumentRequestSchema>

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      city: v.string(),
      country: v.string(),
      phone: v.string(),
      state: v.string(),
      street: v.string(),
      zip: v.string(),
    }),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AnalyticsCollectionSchema = v.pipe(
  v.partial(
    v.object({
      anonymousId: v.string(),
      properties: v.record(v.string(), v.string()),
      sessionId: v.string(),
      type: v.string(),
      userId: v.string(),
    }),
  ),
  v.metadata({ ref: 'AnalyticsCollection' }),
)

export type AnalyticsCollection = v.InferOutput<typeof AnalyticsCollectionSchema>

export const AnalyticsTokenSchema = v.pipe(
  v.partial(v.object({ jwt: v.string() })),
  v.metadata({ ref: 'AnalyticsToken' }),
)

export type AnalyticsToken = v.InferOutput<typeof AnalyticsTokenSchema>

export const AsyncOperationStatusEnumSchema = v.pipe(
  v.optional(v.picklist(['sent', 'started', 'completed', 'failed']), 'sent'),
  v.metadata({ ref: 'AsyncOperationStatusEnum' }),
)

export type AsyncOperationStatusEnum = v.InferOutput<typeof AsyncOperationStatusEnumSchema>

export const AsyncOperationStatusSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('operation duration in milliseconds'),
      ),
      key: v.string(),
      message: v.object({}),
      status: AsyncOperationStatusEnumSchema,
    }),
  ),
  v.metadata({ ref: 'AsyncOperationStatus' }),
)

export type AsyncOperationStatus = v.InferOutput<typeof AsyncOperationStatusSchema>

export const AvailableVendorsFilterSchema = v.pipe(
  v.partial(
    v.object({
      corporateId: v.pipe(
        v.number(),
        v.description('Corporate account ID to filter for vendor authorization'),
      ),
      manualWorkPermission: v.pipe(
        v.boolean(),
        v.description('Filter vendors for manual work permission'),
      ),
      sourceLanguage: v.pipe(v.string(), v.description('Source language code')),
      targetLanguages: v.pipe(v.array(v.string()), v.description('List of target language codes.')),
      types: v.pipe(
        v.array(v.picklist(['translator', 'proofreader', 'both'])),
        v.description('List of vendor types'),
      ),
    }),
  ),
  v.metadata({ ref: 'AvailableVendorsFilter' }),
)

export type AvailableVendorsFilter = v.InferOutput<typeof AvailableVendorsFilterSchema>

export const BillingAddressSchema = v.pipe(
  v.intersect([
    AddressSchema,
    v.object({
      name: v.pipe(
        v.optional(v.string(), ''),
        v.description('addressing name, such as company name. used in billing address.'),
      ),
    }),
  ]),
  v.metadata({ ref: 'BillingAddress' }),
)

export type BillingAddress = v.InferOutput<typeof BillingAddressSchema>

export const BlogArticleLinksSchema = v.pipe(
  v.intersect([
    LinksMetaSchema,
    v.partial(
      v.object({ android: HrefSchema, header_image: HrefSchema, ios: HrefSchema, web: HrefSchema }),
    ),
  ]),
  v.metadata({ ref: 'BlogArticleLinks' }),
)

export type BlogArticleLinks = v.InferOutput<typeof BlogArticleLinksSchema>

export const BlogArticleSchema = v.pipe(
  v.partial(
    v.object({
      announcement_type: v.picklist(['article', 'case', 'famous-translators', 'sales']),
      author: v.string(),
      content: v.pipe(v.string(), v.description('Article content')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      excerpt: v.pipe(v.string(), v.description('Article excerpt')),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      language: v.pipe(v.string(), v.description('language code')),
      links: BlogArticleLinksSchema,
      slug: v.string(),
      title: v.string(),
      topic: v.string(),
    }),
  ),
  v.metadata({ ref: 'BlogArticle' }),
)

export type BlogArticle = v.InferOutput<typeof BlogArticleSchema>

export const BlogArticleListSchema = v.pipe(
  v.partial(v.object({ articles: v.array(BlogArticleSchema), meta: PagingMetaSchema })),
  v.metadata({ ref: 'BlogArticleList' }),
)

export type BlogArticleList = v.InferOutput<typeof BlogArticleListSchema>

export const CMSchema = v.pipe(
  v.partial(
    v.object({
      user_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'CM' }),
)

export type CM = v.InferOutput<typeof CMSchema>

export const LanguageScoreSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'LanguageScore' }),
)

export type LanguageScore = v.InferOutput<typeof LanguageScoreSchema>

export const LanguagePairSchema = v.pipe(
  v.partial(v.object({ source_language: v.string(), target_language: v.string() })),
  v.metadata({ ref: 'LanguagePair' }),
)

export type LanguagePair = v.InferOutput<typeof LanguagePairSchema>

export const UserLinksSchema = v.pipe(
  v.intersect([
    LinksMetaSchema,
    v.partial(
      v.object({
        login_as: v.pipe(HrefSchema, v.description('Exculusive users only')),
        projects: v.pipe(HrefSchema, v.description('client users only')),
        responsivity: v.pipe(HrefSchema, v.description('vendor users only')),
        stats: HrefSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'UserLinks' }),
)

export type UserLinks = v.InferOutput<typeof UserLinksSchema>

export const SocialMediaSchema = v.pipe(
  v.partial(
    v.object({ facebook_url: v.string(), linkedIn_url: v.string(), twitter_url: v.string() }),
  ),
  v.metadata({ ref: 'SocialMedia' }),
)

export type SocialMedia = v.InferOutput<typeof SocialMediaSchema>

export const UserGroupSchema = v.pipe(
  v.partial(
    v.object({
      corporate_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      permissions: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'UserGroup' }),
)

export type UserGroup = v.InferOutput<typeof UserGroupSchema>

export const ProfileSurveySchema = v.pipe(
  v.partial(
    v.object({
      current_services: v.string(),
      daily_proofreading_capacity: v.string(),
      daily_translation_capacity: v.string(),
      dtp_software: v.string(),
      experience: v.string(),
      is_certified_translator: v.string(),
      is_sworn_translator: v.string(),
      memoq: v.string(),
      memsource: v.string(),
      omegat: v.string(),
      proofreader_experience: v.string(),
      provides_creative_writing_service: v.string(),
      provides_postedit_service: v.string(),
      reference: v.string(),
      sdl_trados: v.string(),
      skype_id: v.string(),
      smartcat: v.string(),
      smartling: v.string(),
      software: v.string(),
      specialization: v.string(),
      subtitle_edit: v.string(),
      subtitle_workshop: v.string(),
      translator_association: v.string(),
      transsuite_2000: v.string(),
      vendor_profile_lsp: v.string(),
      wordbee: v.string(),
      wordfast: v.string(),
      work_type: v.string(),
      work_with: v.string(),
      working_as: v.string(),
      working_timezone: v.string(),
      xbench: v.string(),
      xtm: v.string(),
    }),
  ),
  v.metadata({ ref: 'ProfileSurvey' }),
)

export type ProfileSurvey = v.InferOutput<typeof ProfileSurveySchema>

export const TagSchema = v.pipe(v.string(), v.metadata({ ref: 'Tag' }))

export type Tag = v.InferOutput<typeof TagSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      billing: BillingAddressSchema,
      birthday: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      can_work_manual_files: v.pipe(
        v.boolean(),
        v.description('\\@deprecated. use `vendor` key'),
        v.metadata({ deprecated: true }),
      ),
      city: v.pipe(
        v.string(),
        v.description('\\@deprecated. use mailing or billing key.'),
        v.metadata({ deprecated: true }),
      ),
      client: v.partial(
        v.object({
          corporate: v.partial(
            v.object({
              email: v.string(),
              id: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              logo: v.string(),
              name: v.string(),
              phone_number: v.string(),
            }),
          ),
          nps: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          subjects: v.record(
            v.string(),
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        }),
      ),
      corporate_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      country: v.pipe(
        v.string(),
        v.description('\\@deprecated. use mailing or billing key.'),
        v.metadata({ deprecated: true }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix epoch time'),
      ),
      do_not_contact: v.boolean(),
      email: v.string(),
      first_name: v.string(),
      has_pwd: v.boolean(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      is_client: v.boolean(),
      is_developer: v.boolean(),
      is_proofreader: v.pipe(
        v.boolean(),
        v.description('\\@deprecated. use `vendor` key'),
        v.metadata({ deprecated: true }),
      ),
      is_prospect: v.boolean(),
      is_sales_person: v.boolean(),
      is_vendor: v.boolean(),
      language_pairs: v.pipe(
        v.array(LanguagePairSchema),
        v.description('\\@deprecated. use `vendor` key'),
        v.metadata({ deprecated: true }),
      ),
      last_name: v.string(),
      last_seen_online_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix epoch time'),
      ),
      links: UserLinksSchema,
      locale: v.pipe(v.string(), v.description('User Locale')),
      mailing: AddressSchema,
      name: v.string(),
      native_language: v.pipe(
        v.string(),
        v.description('\\@deprecated. Native language of user'),
        v.metadata({ deprecated: true }),
      ),
      nps: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('\\@deprecated. use /stats endpoint for the current nps value.'),
        v.metadata({ deprecated: true }),
      ),
      phone_number: v.string(),
      profile_picture_path: v.string(),
      social_media: SocialMediaSchema,
      state: v.pipe(
        v.string(),
        v.description('\\@deprecated. use mailing or billing key.'),
        v.metadata({ deprecated: true }),
      ),
      status: v.string(),
      street: v.pipe(
        v.string(),
        v.description('\\@deprecated. use mailing or billing key.'),
        v.metadata({ deprecated: true }),
      ),
      timezone: v.string(),
      tms_user_name: v.pipe(
        v.string(),
        v.description('\\@deprecated. use `vendor` key'),
        v.metadata({ deprecated: true }),
      ),
      user_groups: v.array(UserGroupSchema),
      vendor: v.partial(
        v.object({
          can_work_manual_files: v.boolean(),
          email_open_rate: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          is_frozen: v.boolean(),
          is_proofreader: v.boolean(),
          language_pairs: v.array(LanguagePairSchema),
          native_language: v.pipe(v.string(), v.description('Native language of user')),
          pam_tqs: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          paypal_email: v.string(),
          profile_survey: v.pipe(
            ProfileSurveySchema,
            v.description('Vendor Profile Survey answers'),
          ),
          require_1099: v.boolean(),
          tags: v.array(TagSchema),
          tms_user_name: v.string(),
          vendor_type: v.string(),
        }),
      ),
      zip_code: v.pipe(
        v.string(),
        v.description('\\@deprecated. use mailing or billing key. new key name is "zip".'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      help: v.string(),
      http_code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ProjectLinksSchema = v.pipe(
  v.intersect([
    LinksMetaSchema,
    v.partial(
      v.object({
        documents: HrefSchema,
        glossaries: HrefSchema,
        payment: HrefSchema,
        'quote-pdf': HrefSchema,
        styleguides: HrefSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'ProjectLinks' }),
)

export type ProjectLinks = v.InferOutput<typeof ProjectLinksSchema>

export const VendorProjectPairSchema = v.pipe(
  v.object({
    currency: v.optional(v.string(), 'usd'),
    is_proofreader: v.optional(
      v.pipe(v.boolean(), v.description('Indicates if the vendor be able to proofred this pair')),
    ),
    proofreader: v.optional(UserSchema),
    proofreading_rate: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    source_language: v.optional(v.pipe(v.string(), v.description('Source language code'))),
    target_language: v.optional(v.pipe(v.string(), v.description('Target language code'))),
    translation_rate: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
  }),
  v.metadata({ ref: 'VendorProjectPair' }),
)

export type VendorProjectPair = v.InferOutput<typeof VendorProjectPairSchema>

export const VendorProjectRoleSchema = v.pipe(
  v.pipe(
    v.picklist(['translator', 'proofreader', 'both']),
    v.description(
      "Currently authed vendor's role in this project. If vendor has already joined, this contains the role they joined the project with. If not joined yet, this is the role that they can join the project with.",
    ),
  ),
  v.metadata({ ref: 'VendorProjectRole' }),
)

export type VendorProjectRole = v.InferOutput<typeof VendorProjectRoleSchema>

export const ProjectSourceSchema = v.pipe(
  v.picklist(['api', 'web']),
  v.metadata({ ref: 'ProjectSource' }),
)

export type ProjectSource = v.InferOutput<typeof ProjectSourceSchema>

export const ProjectStatusSchema = v.pipe(
  v.picklist(['pending', 'started', 'completed', 'translated', 'proofread']),
  v.metadata({ ref: 'ProjectStatus' }),
)

export type ProjectStatus = v.InferOutput<typeof ProjectStatusSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.object({
      average_scores: v.record(v.string(), LanguageScoreSchema),
      budget_code: v.string(),
      callback_url: v.pipe(
        v.string(),
        v.description('Callback URL to notify when project status changed.'),
      ),
      can_pam_manage: v.boolean(),
      client: v.pipe(
        UserSchema,
        v.description(
          'User entity for Client. This is only given when project is requested with detailed=true',
        ),
      ),
      cm_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("Assigned admin's id"),
      ),
      completed_on: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      continuous_project_type: v.string(),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix epoch time'),
      ),
      custom: v.pipe(
        v.object({}),
        v.description('Custom data provided while creating a new project.'),
      ),
      delivery_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix epoch time'),
      ),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description(
          'A list of errors. Visible when creating a project and uploading your documents at the same time, in case of multiple errors.',
        ),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      is_api_project: v.boolean(),
      is_certified: v.boolean(),
      is_continuous: v.boolean(),
      is_manual: v.boolean(),
      links: ProjectLinksSchema,
      pairs: v.pipe(
        v.array(VendorProjectPairSchema),
        v.description(
          "Currently authed vendor's available working language pairs in this project. Includes rates per language pair. Includes complex pair logic such as bilingualism, project reverse pair enforcement etc.",
        ),
      ),
      pivoted_projects: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Quote IDs of pivots'),
      ),
      price: v.object({
        amount: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        base_amount: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        base_currency: v.optional(v.string(), 'usd'),
        currency: v.optional(v.string(), 'usd'),
        usd_amount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'USD is our base pricing currency. If `currency` is different, this will help.',
            ),
          ),
        ),
      }),
      price_without_discount: v.object({
        amount: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        base_amount: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        base_currency: v.optional(v.string(), 'usd'),
        currency: v.optional(v.string(), 'usd'),
        usd_amount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'USD is our base pricing currency. If `currency` is different, this will help.',
            ),
          ),
        ),
      }),
      role: VendorProjectRoleSchema,
      should_send_client_survey: v.boolean(),
      source: v.pipe(
        ProjectSourceSchema,
        v.description(
          'The source platform where this project was first created. Current options are "api", "web".',
        ),
      ),
      source_language: v.string(),
      status: ProjectStatusSchema,
      subjects: v.array(v.string()),
      target_languages: v.array(v.string()),
      tms_name: v.pipe(
        v.string(),
        v.description('TMS project name for this MW project. Requires privileged scope.'),
      ),
      valid_until: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix epoch time. Available only if status is `pending`.'),
      ),
      vendor_word_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      word_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      word_count_analysis: v.partial(
        v.object({
          base: v.number(),
          duplicate: v.number(),
          exclusion: v.number(),
          final: v.number(),
          tm: v.number(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Project' }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const CallbackResultSchema = v.pipe(
  v.partial(
    v.object({
      data: ProjectSchema,
      result: v.pipe(v.string(), v.description('Callback response returned from `url`.')),
      type: ProjectStatusSchema,
      url: v.pipe(v.string(), v.description('The URL that received the callback.')),
    }),
  ),
  v.metadata({ ref: 'CallbackResult' }),
)

export type CallbackResult = v.InferOutput<typeof CallbackResultSchema>

export const CancelProjectRequestSchema = v.pipe(
  v.partial(v.object({ reason: v.pipe(v.string(), v.description('Cancellation reason')) })),
  v.metadata({ ref: 'CancelProjectRequest' }),
)

export type CancelProjectRequest = v.InferOutput<typeof CancelProjectRequestSchema>

export const ProofreaderWithLanguageSchema = v.pipe(
  v.partial(
    v.object({
      full_name: v.pipe(v.string(), v.description('full name of the proofreader')),
      id: v.pipe(v.number(), v.description('proofreader id')),
      language: v.pipe(v.string(), v.description('language code (i.e en-US)')),
      vendor_link: v.pipe(
        v.string(),
        v.description('link to the vendor that can be only used in motaword admin application'),
      ),
    }),
  ),
  v.metadata({ ref: 'ProofreaderWithLanguage' }),
)

export type ProofreaderWithLanguage = v.InferOutput<typeof ProofreaderWithLanguageSchema>

export const ClientProfileSchema = v.pipe(
  v.partial(
    v.object({
      account_creation_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      client_project_count: v.pipe(
        v.number(),
        v.description('total project count that this client sent'),
      ),
      corporate: v.pipe(v.string(), v.description('corporate name')),
      corporate_id: v.pipe(v.number(), v.description('corporate id')),
      corporate_user_count: v.pipe(v.number(), v.description('total user count in a corporation')),
      frequent_file_extension: v.pipe(
        v.string(),
        v.description('the file extension for the files that usually this client sent'),
      ),
      frequent_language_pairs: v.pipe(
        v.array(v.string()),
        v.description('frequent language pairs'),
      ),
      full_name: v.pipe(v.string(), v.description('full name of the client')),
      growth: v.pipe(
        v.boolean(),
        v.description(
          'The answer for the question "Is there any growth for this corporate\'s spending". The values can be true, false or null if the corporate is oour client for less than 6 months',
        ),
      ),
      is_complex: v.pipe(
        v.boolean(),
        v.description(
          'the answer for the question "Is this client usually sent complex projects?"',
        ),
      ),
      last_12_months_spending: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description("corporate's spending in twelve months"),
      ),
      last_project: v.pipe(
        v.number(),
        v.description('the quote number for the last project of this client'),
      ),
      last_project_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('the creation date of the last project that is sent by this client'),
      ),
      last_proofreaders: v.pipe(
        v.array(ProofreaderWithLanguageSchema),
        v.description('list of prooofreaders for the target languages of last project'),
      ),
      notes: v.pipe(
        v.array(v.string()),
        v.description('notes that is submited for this client and/or with her projects'),
      ),
      nps: v.pipe(
        v.partial(
          v.object({
            average: v.pipe(
              v.partial(
                v.object({
                  completed_surveys_count: v.pipe(
                    v.number(),
                    v.description('total number of completed survey count by this client'),
                  ),
                  score: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description('average score for all coompleted surveys'),
                  ),
                }),
              ),
              v.description('information for all nps survey that this client completed'),
            ),
            last: v.pipe(
              v.partial(
                v.object({
                  completion_date: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('last surveys completion date'),
                  ),
                  score: v.pipe(v.number(), v.description('score that the client gave us')),
                }),
              ),
              v.description('last survey info'),
            ),
          }),
        ),
        v.description('net promoter score info for this client'),
      ),
      user_rank_in_project_count: v.pipe(
        v.number(),
        v.description(
          'rank of the user in all corporate users for project count. If the user is the most active user foor sending projects her rank is 1',
        ),
      ),
      user_rank_in_spending: v.pipe(
        v.number(),
        v.description(
          'rank of the user in all corporate users for total spending. If the user is the most active user for spending her rank is 1',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ClientProfile' }),
)

export type ClientProfile = v.InferOutput<typeof ClientProfileSchema>

export const ClientProjectStatSchema = v.pipe(
  v.partial(
    v.object({
      languages: v.array(v.string()),
      month: v.string(),
      number_of_projects: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      total_spending: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      week: v.string(),
    }),
  ),
  v.metadata({ ref: 'ClientProjectStat' }),
)

export type ClientProjectStat = v.InferOutput<typeof ClientProjectStatSchema>

export const ClientProjectStatsSchema = v.pipe(
  v.partial(v.object({ stats: v.array(ClientProjectStatSchema) })),
  v.metadata({ ref: 'ClientProjectStats' }),
)

export type ClientProjectStats = v.InferOutput<typeof ClientProjectStatsSchema>

export const MonetarySchema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    currency: v.optional(v.string(), 'usd'),
  }),
  v.metadata({ ref: 'Monetary' }),
)

export type Monetary = v.InferOutput<typeof MonetarySchema>

export const ClientStatsSchema = v.pipe(
  v.partial(
    v.object({
      document_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      nps: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      started_project_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      total_discounted: MonetarySchema,
      total_project_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      total_spending: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      translator_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ClientStats' }),
)

export type ClientStats = v.InferOutput<typeof ClientStatsSchema>

export const LanguageStringStatSchema = v.pipe(
  v.partial(
    v.object({
      project_string_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      source_language: v.string(),
      tm_string_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'LanguageStringStat' }),
)

export type LanguageStringStat = v.InferOutput<typeof LanguageStringStatSchema>

export const ClientStringStatsSchema = v.pipe(
  v.partial(
    v.object({
      language_counts: v.array(LanguageStringStatSchema),
      total_project_strings_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      total_tm_strings_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ClientStringStats' }),
)

export type ClientStringStats = v.InferOutput<typeof ClientStringStatsSchema>

export const ClientStringTranslationSchema = v.pipe(
  v.partial(
    v.object({
      content: v.string(),
      last_changed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      resource: v.string(),
      resource_id: v.string(),
      state: v.picklist(['Translated', 'Approved']),
      target_language: v.string(),
    }),
  ),
  v.metadata({ ref: 'ClientStringTranslation' }),
)

export type ClientStringTranslation = v.InferOutput<typeof ClientStringTranslationSchema>

export const ClientStringWithTranslationsSchema = v.pipe(
  v.partial(
    v.object({
      content: v.string(),
      language: v.string(),
      last_changed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      translations: v.array(ClientStringTranslationSchema),
    }),
  ),
  v.metadata({ ref: 'ClientStringWithTranslations' }),
)

export type ClientStringWithTranslations = v.InferOutput<typeof ClientStringWithTranslationsSchema>

export const ClientStringsSchema = v.pipe(
  v.partial(
    v.object({ meta: PagingMetaSchema, strings: v.array(ClientStringWithTranslationsSchema) }),
  ),
  v.metadata({ ref: 'ClientStrings' }),
)

export type ClientStrings = v.InferOutput<typeof ClientStringsSchema>

export const CommentLinksSchema = v.pipe(
  v.intersect([
    LinksMetaSchema,
    v.partial(
      v.object({
        activity: v.pipe(
          HrefSchema,
          v.description('Link to the activity to which this comment was submitted.'),
        ),
        project: HrefSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'CommentLinks' }),
)

export type CommentLinks = v.InferOutput<typeof CommentLinksSchema>

export const CommentSchema = v.pipe(
  v.object({
    comment: v.pipe(v.string(), v.description('Comment text.')),
    commented_at: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix epoch time'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    links: v.optional(CommentLinksSchema),
  }),
  v.metadata({ ref: 'Comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommentListSchema = v.pipe(
  v.partial(v.object({ activities: v.array(CommentSchema), meta: PagingMetaSchema })),
  v.metadata({ ref: 'CommentList' }),
)

export type CommentList = v.InferOutput<typeof CommentListSchema>

export const CommissionSchema = v.pipe(
  v.partial(
    v.object({
      amount: MonetarySchema,
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      project: ProjectSchema,
      status: v.picklist([
        'completed',
        'unclaimed',
        'failed',
        'sent',
        'waiting',
        'waiting_invoice',
      ]),
    }),
  ),
  v.metadata({ ref: 'Commission' }),
)

export type Commission = v.InferOutput<typeof CommissionSchema>

export const CommissionListSchema = v.pipe(
  v.partial(v.object({ commissions: v.array(CommissionSchema), meta: PagingMetaSchema })),
  v.metadata({ ref: 'CommissionList' }),
)

export type CommissionList = v.InferOutput<typeof CommissionListSchema>

export const CommissionStatsSchema = v.pipe(
  v.partial(
    v.object({
      balance: MonetarySchema,
      paid: MonetarySchema,
      quote_total: MonetarySchema,
      total: MonetarySchema,
    }),
  ),
  v.metadata({ ref: 'CommissionStats' }),
)

export type CommissionStats = v.InferOutput<typeof CommissionStatsSchema>

export const ContinuousProjectLinksSchema = v.pipe(
  v.intersect([
    LinksMetaSchema,
    v.partial(
      v.object({
        editors: v.record(
          v.string(),
          v.pipe(
            HrefSchema,
            v.description('MotaWord editor link for this file, in this language code.'),
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'ContinuousProjectLinks' }),
)

export type ContinuousProjectLinks = v.InferOutput<typeof ContinuousProjectLinksSchema>

export const SubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      downgrade: v.pipe(v.array(v.string()), v.description('Stripe downgradable plan')),
      payment_method: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Stripe subscription plan payment card internal id'),
      ),
      period_end: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Stripe plan period end'),
      ),
      plan_id: v.pipe(v.string(), v.description('Stripe subscription plan id')),
      plan_name: v.pipe(v.string(), v.description('Stripe subscription plan name')),
      price: v.pipe(v.string(), v.description('Stripe plan price')),
      products: v.array(v.any()),
      schedule_name: v.pipe(v.string(), v.description('Stripe Scheduled plan period end')),
      schedule_start: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Stripe Scheduled start date'),
      ),
      subscription_id: v.pipe(v.string(), v.description('Stripe subscription id for this project')),
      upgrade: v.pipe(v.array(v.string()), v.description('Stripe upgradable plan')),
      withTrial: v.pipe(v.any(), v.description('Stripe plan trial')),
    }),
  ),
  v.metadata({ ref: 'Subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const ContinuousProjectSchema = v.pipe(
  v.partial(
    v.object({
      analytics_enabled: v.pipe(
        v.boolean(),
        v.description('Should we collect analytics data from Active for this continuous project?'),
      ),
      auto_start_postedit: v.pipe(
        v.boolean(),
        v.description(
          'Immediately start post-editing project for translation requests that are applied MT.',
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      is_enabled: v.boolean(),
      last_activity_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      links: ContinuousProjectLinksSchema,
      mt_enabled: v.pipe(
        v.boolean(),
        v.description('Immediately apply MT on translation requests if they are missing from TM.'),
      ),
      mt_engine: v.pipe(
        v.string(),
        v.description('One of "MOTAWORD", "GOOGLE", "AMAZON", "MS". Default is "MOTAWORD".'),
      ),
      name: v.string(),
      postedit_enabled: v.pipe(
        v.boolean(),
        v.description('Get an instant quote for translation requests that are applied MT.'),
      ),
      source_language: v.string(),
      status: v.pipe(
        v.string(),
        v.description(
          'One of "a => ACTIVE", "i => INACTIVE", "d => DELETED", "c => SCHEDULED CANCELLATION", "p => SCHEDULED CHANGE"',
        ),
      ),
      subscription: SubscriptionSchema,
      target_languages: v.array(v.string()),
      type: v.pipe(
        v.string(),
        v.description(
          'Continuous project type. We currently have only 2 types, NULL and "active".',
        ),
      ),
      word_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ContinuousProject' }),
)

export type ContinuousProject = v.InferOutput<typeof ContinuousProjectSchema>

export const ContinuousProjectCachedStringsSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.string()),
    v.description('source > target map of strings for translations'),
  ),
  v.metadata({ ref: 'ContinuousProjectCachedStrings' }),
)

export type ContinuousProjectCachedStrings = v.InferOutput<
  typeof ContinuousProjectCachedStringsSchema
>

export const ContinuousProjectLanguageCacheSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mt: ContinuousProjectCachedStringsSchema,
        nonparsed: ContinuousProjectCachedStringsSchema,
        tm: ContinuousProjectCachedStringsSchema,
      }),
    ),
    v.description('TM, MT and Nonparsed cache list for translations'),
  ),
  v.metadata({ ref: 'ContinuousProjectLanguageCache' }),
)

export type ContinuousProjectLanguageCache = v.InferOutput<
  typeof ContinuousProjectLanguageCacheSchema
>

export const ContinuousProjectCacheSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        meta: PagingMetaSchema,
        translations: v.record(v.string(), ContinuousProjectLanguageCacheSchema),
      }),
    ),
    v.description('Continuous project cache for translations per target language.'),
  ),
  v.metadata({ ref: 'ContinuousProjectCache' }),
)

export type ContinuousProjectCache = v.InferOutput<typeof ContinuousProjectCacheSchema>

export const ContinuousProjectCostsSchema = v.pipe(
  v.partial(
    v.object({
      mt: MonetarySchema,
      post_edit: MonetarySchema,
      saved: MonetarySchema,
      total: MonetarySchema,
    }),
  ),
  v.metadata({ ref: 'ContinuousProjectCosts' }),
)

export type ContinuousProjectCosts = v.InferOutput<typeof ContinuousProjectCostsSchema>

export const DocumentLinksSchema = v.pipe(
  v.intersect([
    LinksMetaSchema,
    v.partial(
      v.object({
        admins: v.record(
          v.string(),
          v.pipe(
            HrefSchema,
            v.description('MotaWord admin link for this file, in this language code.'),
          ),
        ),
        download: HrefSchema,
        editors: v.record(
          v.string(),
          v.pipe(
            HrefSchema,
            v.description('MotaWord editor link for this file, in this language code.'),
          ),
        ),
        'preview-box': v.pipe(
          HrefSchema,
          v.description(
            'Box.com URL to preview this document. This URL is temporary. You need to re-fetch the file to refresh the Box.com preview URL. Available for documents and style guides.',
          ),
        ),
        'preview-pdf': v.pipe(
          HrefSchema,
          v.description(
            'This is our fallback preview URL, providing a PDF file. Use this file to embed in your PDF viewer. Available for documents and style guides.',
          ),
        ),
        'preview-pdf-viewer': v.pipe(
          HrefSchema,
          v.description(
            'This is another version of preview-pdf, this time pointing to a preview viewer page on front application. This page requires authentication and comes with its own PDF viewer.',
          ),
        ),
        progress: v.pipe(HrefSchema, v.description('Progress endpoint URL for this file')),
        project: HrefSchema,
        strings: v.pipe(HrefSchema, v.description('Strings endpoint URL for this file')),
        thumbnail: v.pipe(
          HrefSchema,
          v.description(
            'Thumbnail preview URL of the document. If doc has a page structure, this is probably only the first page.',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'DocumentLinks' }),
)

export type DocumentLinks = v.InferOutput<typeof DocumentLinksSchema>

export const ContinuousProjectDocumentSchema = v.pipe(
  v.partial(
    v.object({
      billed_word_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.string(),
      links: DocumentLinksSchema,
      name: v.string(),
      post_edit_enabled: v.boolean(),
      project_id: v.string(),
      source_language: v.string(),
      target_languages: v.array(v.string()),
      word_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ContinuousProjectDocument' }),
)

export type ContinuousProjectDocument = v.InferOutput<typeof ContinuousProjectDocumentSchema>

export const ContinuousProjectDocumentListSchema = v.pipe(
  v.partial(
    v.object({ documents: v.array(ContinuousProjectDocumentSchema), meta: PagingMetaSchema }),
  ),
  v.metadata({ ref: 'ContinuousProjectDocumentList' }),
)

export type ContinuousProjectDocumentList = v.InferOutput<
  typeof ContinuousProjectDocumentListSchema
>

export const ContinuousProjectDocumentProgressBodySchema = v.pipe(
  v.partial(v.object({ documentName: v.string(), filterByLanguage: v.string() })),
  v.metadata({ ref: 'ContinuousProjectDocumentProgressBody' }),
)

export type ContinuousProjectDocumentProgressBody = v.InferOutput<
  typeof ContinuousProjectDocumentProgressBodySchema
>

export const ContinuousProjectDocumentStringsBodySchema = v.pipe(
  v.partial(v.object({ documentName: v.string() })),
  v.metadata({ ref: 'ContinuousProjectDocumentStringsBody' }),
)

export type ContinuousProjectDocumentStringsBody = v.InferOutput<
  typeof ContinuousProjectDocumentStringsBodySchema
>

export const InvoiceLinksSchema = v.pipe(
  v.intersect([
    LinksMetaSchema,
    v.partial(
      v.object({
        corporate: HrefSchema,
        html: HrefSchema,
        json: HrefSchema,
        pdf: HrefSchema,
        project: HrefSchema,
        view: HrefSchema,
      }),
    ),
  ]),
  v.metadata({ ref: 'InvoiceLinks' }),
)

export type InvoiceLinks = v.InferOutput<typeof InvoiceLinksSchema>

export const InvoiceSchema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Monetary amount'),
      ),
    ),
    base_amount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Monetary amount'),
      ),
    ),
    base_currency: v.optional(v.string(), 'usd'),
    billing: v.optional(BillingAddressSchema),
    currency: v.optional(v.string(), 'usd'),
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    invoice_no: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    invoiced_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
    ),
    links: v.optional(InvoiceLinksSchema),
    status: v.optional(v.string()),
  }),
  v.metadata({ ref: 'Invoice' }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const ContinuousProjectInvoicesSchema = v.pipe(
  v.partial(v.object({ invoices: v.array(InvoiceSchema) })),
  v.metadata({ ref: 'ContinuousProjectInvoices' }),
)

export type ContinuousProjectInvoices = v.InferOutput<typeof ContinuousProjectInvoicesSchema>

export const ContinuousProjectLanguageSchema = v.pipe(
  v.partial(v.object({ code: v.string(), is_enabled: v.boolean() })),
  v.metadata({ ref: 'ContinuousProjectLanguage' }),
)

export type ContinuousProjectLanguage = v.InferOutput<typeof ContinuousProjectLanguageSchema>

export const ProgressSubSchema = v.pipe(
  v.partial(
    v.object({
      proofreading: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      total: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      translation: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      word_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ProgressSub' }),
)

export type ProgressSub = v.InferOutput<typeof ProgressSubSchema>

export const ProgressLinkSchema = v.pipe(
  v.intersect([LinksMetaSchema, v.partial(v.object({ project: HrefSchema }))]),
  v.metadata({ ref: 'ProgressLink' }),
)

export type ProgressLink = v.InferOutput<typeof ProgressLinkSchema>

export const ProgressSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        languages: v.record(v.string(), ProgressSubSchema),
        links: ProgressLinkSchema,
        project_status: ProjectStatusSchema,
      }),
    ),
    ProgressSubSchema,
  ]),
  v.metadata({ ref: 'Progress' }),
)

export type Progress = v.InferOutput<typeof ProgressSchema>

export const ContinuousProjectWordCountsSchema = v.pipe(
  v.partial(
    v.object({
      mt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      post_edit: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ContinuousProjectWordCounts' }),
)

export type ContinuousProjectWordCounts = v.InferOutput<typeof ContinuousProjectWordCountsSchema>

export const ContinuousProjectProgressSchema = v.pipe(
  v.partial(
    v.object({
      costs: ContinuousProjectCostsSchema,
      progress: ProgressSchema,
      word_counts: ContinuousProjectWordCountsSchema,
    }),
  ),
  v.metadata({ ref: 'ContinuousProjectProgress' }),
)

export type ContinuousProjectProgress = v.InferOutput<typeof ContinuousProjectProgressSchema>

export const ContinuousProjectUpdateContentSchema = v.pipe(
  v.partial(
    v.object({
      analytics_enabled: v.boolean(),
      auto_start_postedit: v.boolean(),
      is_enabled: v.boolean(),
      languages: v.array(ContinuousProjectLanguageSchema),
      mt_enabled: v.boolean(),
      name: v.string(),
      postedit_enabled: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ContinuousProjectUpdateContent' }),
)

export type ContinuousProjectUpdateContent = v.InferOutput<
  typeof ContinuousProjectUpdateContentSchema
>

export const ContinuousProjectsListSchema = v.pipe(
  v.partial(v.object({ meta: PagingMetaSchema, projects: v.array(ContinuousProjectSchema) })),
  v.metadata({ ref: 'ContinuousProjectsList' }),
)

export type ContinuousProjectsList = v.InferOutput<typeof ContinuousProjectsListSchema>

export const CorporateAccountSchema = v.pipe(
  v.partial(
    v.object({
      billing: BillingAddressSchema,
      domain: v.string(),
      email: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      logo: v.string(),
      name: v.string(),
      web_site: v.pipe(
        v.string(),
        v.description('Deprecated, use `domain`.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'CorporateAccount' }),
)

export type CorporateAccount = v.InferOutput<typeof CorporateAccountSchema>

export const CreditCardSchema = v.pipe(
  v.partial(
    v.object({
      bin: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      is_default: v.boolean(),
      payment_code: v.string(),
    }),
  ),
  v.metadata({ ref: 'CreditCard' }),
)

export type CreditCard = v.InferOutput<typeof CreditCardSchema>

export const DeliveryPredictionInLanguageSchema = v.pipe(
  v.partial(
    v.object({
      language: v.string(),
      late: v.pipe(v.boolean(), v.description('true for late, false for on-time delivery')),
      probability: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  v.metadata({ ref: 'DeliveryPredictionInLanguage' }),
)

export type DeliveryPredictionInLanguage = v.InferOutput<typeof DeliveryPredictionInLanguageSchema>

export const DeliveryPredictionPayloadSchema = v.pipe(
  v.partial(
    v.object({
      projectId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'DeliveryPredictionPayload' }),
)

export type DeliveryPredictionPayload = v.InferOutput<typeof DeliveryPredictionPayloadSchema>

export const DeliveryPredictionResponseSchema = v.pipe(
  v.partial(v.object({ result: v.array(DeliveryPredictionInLanguageSchema) })),
  v.metadata({ ref: 'DeliveryPredictionResponse' }),
)

export type DeliveryPredictionResponse = v.InferOutput<typeof DeliveryPredictionResponseSchema>

export const DeprecatedStringTranslationContentSchema = v.pipe(
  v.partial(
    v.object({
      contents: v.array(v.string()),
      source_language: v.string(),
      target_languages: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'DeprecatedStringTranslationContent' }),
)

export type DeprecatedStringTranslationContent = v.InferOutput<
  typeof DeprecatedStringTranslationContentSchema
>

export const ManualFileSchema = v.pipe(
  v.partial(
    v.object({
      driveFileId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      isProofread: v.boolean(),
      isTranslated: v.boolean(),
      language: v.string(),
      proofreadingFileId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      translationFileId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ManualFile' }),
)

export type ManualFile = v.InferOutput<typeof ManualFileSchema>

export const DocumentSchema = v.pipe(
  v.partial(
    v.object({
      file_type: v.pipe(v.string(), v.description('Extension of the file')),
      has_custom_package: v.boolean(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      links: DocumentLinksSchema,
      manual_files: v.array(ManualFileSchema),
      name: v.string(),
      project_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      review_in_manual_editor: v.boolean(),
      scheme: v.object({}),
      search_score: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      source_language: v.string(),
      subject: v.string(),
      target_languages: v.array(v.string()),
      uploaded_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix epoch time'),
      ),
      word_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Document' }),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentInSearchSchema = v.pipe(
  v.intersect([DocumentSchema, v.partial(v.object({ search_result_reason: v.string() }))]),
  v.metadata({ ref: 'DocumentInSearch' }),
)

export type DocumentInSearch = v.InferOutput<typeof DocumentInSearchSchema>

export const DocumentListSchema = v.pipe(
  v.partial(v.object({ documents: v.array(DocumentSchema), meta: PagingMetaSchema })),
  v.metadata({ ref: 'DocumentList' }),
)

export type DocumentList = v.InferOutput<typeof DocumentListSchema>

export const DocumentSubjectsSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.metadata({ ref: 'DocumentSubjects' }),
)

export type DocumentSubjects = v.InferOutput<typeof DocumentSubjectsSchema>

export const LinkedSourceDocumentSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('file size in bytes. optional.'),
      ),
      source: v.pipe(
        v.picklist(['dropbox', 'googledrive', 'icloud']),
        v.description(
          'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
        ),
      ),
      url: v.pipe(v.string(), v.url()),
    }),
  ),
  v.metadata({ ref: 'LinkedSourceDocument' }),
)

export type LinkedSourceDocument = v.InferOutput<typeof LinkedSourceDocumentSchema>

export const DocumentUpdatesSchema = v.pipe(
  v.partial(
    v.object({
      'documents[]': v.pipe(
        v.array(v.file()),
        v.description('You can add as many files as you want in documents[] parameter.'),
      ),
      'schemes[]': v.pipe(
        v.string(),
        v.description(
          'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
        ),
      ),
      'source-links[]': v.pipe(
        v.array(LinkedSourceDocumentSchema),
        v.description(
          'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DocumentUpdates' }),
)

export type DocumentUpdates = v.InferOutput<typeof DocumentUpdatesSchema>

export const DocumentUploadRequestSchema = v.pipe(
  v.partial(
    v.object({
      documents: v.pipe(
        v.file(),
        v.description(
          'Single file data. The name is plural to provide a consistent naming convention.',
        ),
      ),
      schemes: v.pipe(
        v.string(),
        v.description(
          'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
        ),
      ),
      'source-link': LinkedSourceDocumentSchema,
    }),
  ),
  v.metadata({ ref: 'DocumentUploadRequest' }),
)

export type DocumentUploadRequest = v.InferOutput<typeof DocumentUploadRequestSchema>

export const EarningSchema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    currency: v.optional(v.string(), 'usd'),
    due_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
    ),
    status: v.optional(v.picklist(['paid', 'pending', 'failed'])),
    words: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    words_approved: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    words_translated: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  v.metadata({ ref: 'Earning' }),
)

export type Earning = v.InferOutput<typeof EarningSchema>

export const ProjectTQSSchema = v.pipe(
  v.partial(
    v.object({
      is_above_average: v.pipe(
        v.boolean(),
        v.description(
          'Is this score above or below the average among other vendors in the same project?',
        ),
      ),
      score: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      strings_edited: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of translated strings by this translator which was edited by a proofreader.',
        ),
      ),
      strings_translated: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of translated strings by this translator.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ProjectTQS' }),
)

export type ProjectTQS = v.InferOutput<typeof ProjectTQSSchema>

export const EarningWithTQSSchema = v.pipe(
  v.intersect([
    EarningSchema,
    ProjectTQSSchema,
    v.partial(
      v.object({
        project_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'EarningWithTQS' }),
)

export type EarningWithTQS = v.InferOutput<typeof EarningWithTQSSchema>

export const EarningsSchema = v.pipe(
  v.partial(
    v.object({
      completed: v.array(EarningWithTQSSchema),
      ongoing: v.array(EarningWithTQSSchema),
      total: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    }),
  ),
  v.metadata({ ref: 'Earnings' }),
)

export type Earnings = v.InferOutput<typeof EarningsSchema>

export const EmailSchema = v.pipe(
  v.partial(v.object({ email: v.string() })),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const FileNeedsVendorSchema = v.pipe(
  v.partial(
    v.object({
      fileId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      guid: v.string(),
      projectId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      reason: v.string(),
      targetLanguage: v.array(v.string()),
      taskType: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'FileNeedsVendor' }),
)

export type FileNeedsVendor = v.InferOutput<typeof FileNeedsVendorSchema>

export const SimpleModelSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'SimpleModel' }),
)

export type SimpleModel = v.InferOutput<typeof SimpleModelSchema>

export const FilterContentsSchema = v.pipe(
  v.partial(
    v.object({
      budget_codes: v.array(v.string()),
      categories: v.array(v.string()),
      clients: v.array(SimpleModelSchema),
      documents: v.array(SimpleModelSchema),
      projects: v.array(SimpleModelSchema),
      severities: v.array(v.string()),
      source_languages: v.array(v.string()),
      subjects: v.array(v.string()),
      target_languages: v.array(v.string()),
      vendors: v.array(SimpleModelSchema),
    }),
  ),
  v.metadata({ ref: 'FilterContents' }),
)

export type FilterContents = v.InferOutput<typeof FilterContentsSchema>

export const FilterDatesSchema = v.pipe(
  v.partial(
    v.object({
      date_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      date_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FilterDates' }),
)

export type FilterDates = v.InferOutput<typeof FilterDatesSchema>

export const FilterVendorRequestSchema = v.pipe(
  v.partial(
    v.object({
      clients: v.array(v.pipe(v.number(), v.integer())),
      communication_channel: v.array(v.string()),
      corporate_ids_for_auth: v.array(v.pipe(v.number(), v.integer())),
      corporates: v.array(v.pipe(v.number(), v.integer())),
      country: v.array(v.string()),
      created_at: v.string(),
      current_services: v.array(v.string()),
      daily_proofreading_capacity: v.pipe(v.number(), v.integer()),
      daily_translation_capacity: v.pipe(v.number(), v.integer()),
      destination_languages: v.array(v.pipe(v.number(), v.integer())),
      dtp_software: v.array(v.string()),
      email_address: v.string(),
      experience: v.array(v.string()),
      first_name: v.string(),
      id: v.array(v.pipe(v.number(), v.integer())),
      is_certified_translator: v.boolean(),
      is_sworn_translator: v.boolean(),
      language_pairs: v.array(v.array(v.pipe(v.number(), v.integer()))),
      last_name: v.string(),
      last_online: v.string(),
      last_worked: v.string(),
      memoq: v.pipe(v.number(), v.integer()),
      memsource: v.pipe(v.number(), v.integer()),
      min_tqs: v.number(),
      omegat: v.pipe(v.number(), v.integer()),
      project_count: v.pipe(v.number(), v.integer()),
      proofreader_experience: v.pipe(v.number(), v.integer()),
      provides_creative_writing_service: v.boolean(),
      provides_postedit_service: v.boolean(),
      quote_file_subjects: v.array(v.string()),
      reference: v.string(),
      sdl_trados: v.pipe(v.number(), v.integer()),
      search: v.string(),
      skype_id: v.string(),
      smartcat: v.pipe(v.number(), v.integer()),
      smartling: v.pipe(v.number(), v.integer()),
      source_languages: v.array(v.pipe(v.number(), v.integer())),
      specialization: v.array(v.string()),
      status: v.array(v.string()),
      subtitle_edit: v.pipe(v.number(), v.integer()),
      subtitle_workshop: v.pipe(v.number(), v.integer()),
      translator_association: v.string(),
      transsuite_2000: v.pipe(v.number(), v.integer()),
      user_working_timezone: v.array(v.string()),
      vendor_profile_lsp: v.string(),
      vendor_tags: v.array(v.string()),
      vendor_type: v.array(v.string()),
      vendor_working_timezone: v.array(v.string()),
      word_count: v.pipe(v.number(), v.integer()),
      wordbee: v.pipe(v.number(), v.integer()),
      wordfast: v.pipe(v.number(), v.integer()),
      work_type: v.string(),
      work_with: v.string(),
      working_as: v.array(v.string()),
      xbench: v.pipe(v.number(), v.integer()),
      xtm: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'FilterVendorRequest' }),
)

export type FilterVendorRequest = v.InferOutput<typeof FilterVendorRequestSchema>

export const FormatsSchema = v.pipe(
  v.partial(
    v.object({
      documents: v.partial(
        v.object({ extensions: v.array(v.string()), mimes: v.array(v.string()) }),
      ),
      glossaries: v.partial(v.object({ extensions: v.array(v.string()) })),
      styleguides: v.partial(v.object({ extensions: v.array(v.string()) })),
    }),
  ),
  v.metadata({ ref: 'Formats' }),
)

export type Formats = v.InferOutput<typeof FormatsSchema>

export const GetQuotesForDocumentsBodySchema = v.pipe(
  v.partial(
    v.object({
      files: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GetQuotesForDocumentsBody' }),
)

export type GetQuotesForDocumentsBody = v.InferOutput<typeof GetQuotesForDocumentsBodySchema>

export const GetQuotesForLanguagesBodySchema = v.pipe(
  v.partial(v.object({ languages: v.array(v.string()) })),
  v.metadata({ ref: 'GetQuotesForLanguagesBody' }),
)

export type GetQuotesForLanguagesBody = v.InferOutput<typeof GetQuotesForLanguagesBodySchema>

export const GlossarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      links: DocumentLinksSchema,
      name: v.string(),
      uploaded_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix epoch time'),
      ),
    }),
  ),
  v.metadata({ ref: 'Glossary' }),
)

export type Glossary = v.InferOutput<typeof GlossarySchema>

export const GlossaryListSchema = v.pipe(
  v.partial(v.object({ glossaries: v.array(GlossarySchema), meta: PagingMetaSchema })),
  v.metadata({ ref: 'GlossaryList' }),
)

export type GlossaryList = v.InferOutput<typeof GlossaryListSchema>

export const GlossaryUploadRequestSchema = v.pipe(
  v.object({
    glossaries: v.pipe(
      v.file(),
      v.description(
        'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
      ),
    ),
  }),
  v.metadata({ ref: 'GlossaryUploadRequest' }),
)

export type GlossaryUploadRequest = v.InferOutput<typeof GlossaryUploadRequestSchema>

export const InstantContentsTranslationResultSchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(
        v.record(v.string(), v.string()),
        v.description('a map of source string > translated string.'),
      ),
    }),
  ),
  v.metadata({ ref: 'InstantContentsTranslationResult' }),
)

export type InstantContentsTranslationResult = v.InferOutput<
  typeof InstantContentsTranslationResultSchema
>

export const InstantFilesTranslationResultSchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(
        v.record(v.string(), v.string()),
        v.description('a map of source file name > base64-encoded translated file.'),
      ),
    }),
  ),
  v.metadata({ ref: 'InstantFilesTranslationResult' }),
)

export type InstantFilesTranslationResult = v.InferOutput<
  typeof InstantFilesTranslationResultSchema
>

export const InstantTranslationFilterSchema = v.pipe(
  v.partial(v.object({ skipMt: v.array(v.string()), skipPostEdit: v.array(v.string()) })),
  v.metadata({ ref: 'InstantTranslationFilter' }),
)

export type InstantTranslationFilter = v.InferOutput<typeof InstantTranslationFilterSchema>

export const InstantTranslationRequestSchema = v.pipe(
  v.partial(
    v.object({
      contents: v.pipe(
        v.array(v.string()),
        v.description(
          'Simple list of strings to be translated. You can also choose to upload files instead of strings.',
        ),
      ),
      documents: v.pipe(
        v.array(FileAsDataSchema),
        v.description('You can add as many files as you want in documents parameter.'),
      ),
      filters: InstantTranslationFilterSchema,
      meta: v.pipe(
        v.object({}),
        v.description(
          'Free-form meta data to attach to your instant translation request. This can be used in statistics and analytical dashboards.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'InstantTranslationRequest' }),
)

export type InstantTranslationRequest = v.InferOutput<typeof InstantTranslationRequestSchema>

export const InstantTranslationResultSchema = v.pipe(
  v.union([InstantContentsTranslationResultSchema, InstantFilesTranslationResultSchema]),
  v.metadata({ ref: 'InstantTranslationResult' }),
)

export type InstantTranslationResult = v.InferOutput<typeof InstantTranslationResultSchema>

export const IntegrationsTokenSchema = v.pipe(
  v.partial(v.object({ token: v.string() })),
  v.metadata({ ref: 'IntegrationsToken' }),
)

export type IntegrationsToken = v.InferOutput<typeof IntegrationsTokenSchema>

export const InvitedVendorSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(v.string(), v.description('Action to be taken')),
      email_open_rate: v.pipe(v.number(), v.description('Email opening rate of the vendor')),
      is_entered: v.pipe(v.boolean(), v.description('Did the vendor enter the given project')),
      is_get_paid: v.pipe(v.boolean(), v.description('Is vendor get ever paid?')),
      is_worked: v.pipe(v.boolean(), v.description('Did the vendor work on the given project')),
      is_worked_in_any_project: v.pipe(
        v.boolean(),
        v.description('Vendors working status in any project'),
      ),
      last_project_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Last project date'),
      ),
      project_status_when_interacted: v.pipe(
        v.number(),
        v.description('Project translation percentage when interacted with the vendor'),
      ),
      registration_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Registration date'),
      ),
      responsiveness: v.pipe(v.number(), v.description('Responsiveness of the vendor')),
      user_id: v.pipe(v.number(), v.description('Id in the Users')),
      vendor_id: v.pipe(v.number(), v.description('Id in the Vendors')),
      vendor_name: v.pipe(v.string(), v.description('The name of the vendor')),
      vendor_type: v.pipe(
        v.string(),
        v.description('Type of the vendor in the given project namely translator or proofreader'),
      ),
    }),
  ),
  v.metadata({ ref: 'InvitedVendor' }),
)

export type InvitedVendor = v.InferOutput<typeof InvitedVendorSchema>

export const InvitedVendorsByLanguageSchema = v.pipe(
  v.partial(
    v.object({
      invited_vendors: v.pipe(
        v.array(InvitedVendorSchema),
        v.description('Invited vendors for this target language'),
      ),
      target_language: v.pipe(
        v.string(),
        v.description('Target Language that the vendors invited for'),
      ),
    }),
  ),
  v.metadata({ ref: 'InvitedVendorsByLanguage' }),
)

export type InvitedVendorsByLanguage = v.InferOutput<typeof InvitedVendorsByLanguageSchema>

export const LanguageSchema = v.pipe(
  v.partial(v.object({ code: v.string(), name: v.string() })),
  v.metadata({ ref: 'Language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const LanguagePairsReportSchema = v.pipe(
  v.partial(
    v.object({
      meta: PagingMetaSchema,
      report: v.array(
        v.partial(
          v.object({
            language_pair: v.partial(
              v.object({ source_language: v.string(), target_language: v.string() }),
            ),
            spending: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            word_count: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'LanguagePairsReport' }),
)

export type LanguagePairsReport = v.InferOutput<typeof LanguagePairsReportSchema>

export const ListOrderTypeSchema = v.pipe(
  v.picklist(['asc', 'desc']),
  v.metadata({ ref: 'ListOrderType' }),
)

export type ListOrderType = v.InferOutput<typeof ListOrderTypeSchema>

export const LocationUpdateContentSchema = v.pipe(
  v.object({
    lat: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Latitude of location'),
    ),
    lon: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Longitude of location'),
    ),
    timestamp: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'LocationUpdateContent' }),
)

export type LocationUpdateContent = v.InferOutput<typeof LocationUpdateContentSchema>

export const MachineTranslatedStringsSchema = v.pipe(
  v.partial(
    v.object({ cost: MonetarySchema, strings: v.array(ClientStringWithTranslationsSchema) }),
  ),
  v.metadata({ ref: 'MachineTranslatedStrings' }),
)

export type MachineTranslatedStrings = v.InferOutput<typeof MachineTranslatedStringsSchema>

export const NewProjectSchema = v.pipe(
  v.partial(
    v.object({
      callback_url: v.pipe(
        v.string(),
        v.description(
          "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
        ),
      ),
      coupon_code: v.pipe(v.string(), v.description('Coupon code to redeem')),
      custom: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value.',
        ),
      ),
      'documents[]': v.pipe(
        v.file(),
        v.description(
          'Optional. You can add as many files as you want in documents[] parameter. Or you add your documents later in separate calls.',
        ),
      ),
      'glossaries[]': v.pipe(
        v.file(),
        v.description('Optional. Only one glossary is supported at the moment.'),
      ),
      source_language: v.string(),
      'styleguides[]': v.pipe(
        v.file(),
        v.description(
          'Optional. You can add as many files as you want in styleguides[] parameter. Or you add your style guides later in separate calls.',
        ),
      ),
      'target_languages[]': v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'NewProject' }),
)

export type NewProject = v.InferOutput<typeof NewProjectSchema>

export const NewSalesActivitySchema = v.pipe(
  v.partial(
    v.object({
      subject: v.string(),
      timestamp: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      type: v.pipe(v.string(), v.description('Activity Type')),
    }),
  ),
  v.metadata({ ref: 'NewSalesActivity' }),
)

export type NewSalesActivity = v.InferOutput<typeof NewSalesActivitySchema>

export const NotificationSubscriptionSchema = v.pipe(
  v.object({
    device: v.optional(
      v.picklist([
        'iOS',
        'Android',
        'Chrome',
        'Firefox',
        'Safari',
        'Edge',
        'Amazon',
        'WindowsPhone',
        'Windows',
        'MacOS',
      ]),
    ),
    endpoint: v.optional(v.pipe(v.string(), v.description('OneSignal calls this "player ID".'))),
    type: v.optional(v.literal('OneSignal'), 'OneSignal'),
  }),
  v.metadata({ ref: 'NotificationSubscription' }),
)

export type NotificationSubscription = v.InferOutput<typeof NotificationSubscriptionSchema>

export const OperationStatusEnumSchema = v.pipe(
  v.optional(v.picklist(['success', 'error']), 'success'),
  v.metadata({ ref: 'OperationStatusEnum' }),
)

export type OperationStatusEnum = v.InferOutput<typeof OperationStatusEnumSchema>

export const OperationStatusSchema = v.pipe(
  v.partial(v.object({ status: OperationStatusEnumSchema })),
  v.metadata({ ref: 'OperationStatus' }),
)

export type OperationStatus = v.InferOutput<typeof OperationStatusSchema>

export const PackageStatusEnumSchema = v.pipe(
  v.pipe(
    v.picklist(['started', 'packaging', 'completed']),
    v.description(
      "The status of translation packaging. Possible values are 'started', 'packaging', 'completed'. When completed, you can make a /download call to download the last translation package.",
    ),
  ),
  v.metadata({ ref: 'PackageStatusEnum' }),
)

export type PackageStatusEnum = v.InferOutput<typeof PackageStatusEnumSchema>

export const PackageStatusSchema = v.pipe(
  v.partial(v.object({ status: PackageStatusEnumSchema })),
  v.metadata({ ref: 'PackageStatus' }),
)

export type PackageStatus = v.InferOutput<typeof PackageStatusSchema>

export const PackageSchema = v.pipe(
  v.intersect([
    PackageStatusSchema,
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description(
            'This is the unique package tracking key. You can use this key to track the current progress of the translation packaging with /package/check call.',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'Package' }),
)

export type Package = v.InferOutput<typeof PackageSchema>

export const PamMessageSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('the message to be sent')),
      recipients: v.pipe(
        v.array(v.string()),
        v.description('name of the recipients in the channel'),
      ),
      slots: v.pipe(v.array(v.string()), v.description('contexts for next message')),
      thread_id: v.pipe(v.string(), v.description('id of the thread')),
      thread_key: v.pipe(v.string(), v.description('the key for thread_id default is project')),
    }),
  ),
  v.metadata({ ref: 'PamMessage' }),
)

export type PamMessage = v.InferOutput<typeof PamMessageSchema>

export const PasswordUpdateContentSchema = v.pipe(
  v.partial(v.object({ password: v.pipe(v.string(), v.description('New Password')) })),
  v.metadata({ ref: 'PasswordUpdateContent' }),
)

export type PasswordUpdateContent = v.InferOutput<typeof PasswordUpdateContentSchema>

export const PaymentInfoSchema = v.pipe(
  v.partial(
    v.object({
      billing: BillingAddressSchema,
      card: CreditCardSchema,
      cards: v.array(CreditCardSchema),
      corporate: v.partial(
        v.object({
          allow_api_invoicing: v.boolean(),
          allow_payment_code: v.boolean(),
          auto_charge: v.boolean(),
          billing: BillingAddressSchema,
          card: CreditCardSchema,
          contact_email_address: v.string(),
          payment_code: v.string(),
        }),
      ),
      shared_card: CreditCardSchema,
    }),
  ),
  v.metadata({ ref: 'PaymentInfo' }),
)

export type PaymentInfo = v.InferOutput<typeof PaymentInfoSchema>

export const PermissionSchema = v.pipe(v.string(), v.metadata({ ref: 'Permission' }))

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PermissionListSchema = v.pipe(
  v.partial(v.object({ meta: PagingMetaSchema, permissions: v.array(PermissionSchema) })),
  v.metadata({ ref: 'PermissionList' }),
)

export type PermissionList = v.InferOutput<typeof PermissionListSchema>

export const PopularLanguagePairsSchema = v.pipe(
  v.partial(v.object({ pairs: v.array(LanguagePairSchema) })),
  v.metadata({ ref: 'PopularLanguagePairs' }),
)

export type PopularLanguagePairs = v.InferOutput<typeof PopularLanguagePairsSchema>

export const ProfilePictureUploadSchema = v.pipe(
  v.object({
    profile_picture: v.pipe(
      v.file(),
      v.description('Profile picture file contents. Accepted extensions are png, jpg.'),
    ),
  }),
  v.metadata({ ref: 'ProfilePictureUpload' }),
)

export type ProfilePictureUpload = v.InferOutput<typeof ProfilePictureUploadSchema>

export const ProjectCompletionReportSchema = v.pipe(
  v.partial(
    v.object({
      admin_user_id: v.pipe(v.number(), v.description("Assigned admin's user id")),
      completion_report_data: v.array(InvitedVendorsByLanguageSchema),
      id: v.pipe(v.number(), v.description('internal id of the project')),
      quote_id: v.pipe(v.number(), v.description('quote id of the project')),
    }),
  ),
  v.metadata({ ref: 'ProjectCompletionReport' }),
)

export type ProjectCompletionReport = v.InferOutput<typeof ProjectCompletionReportSchema>

export const ProjectIdSchema = v.pipe(
  v.partial(
    v.object({
      'internal-id': v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      'public-id': v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'ProjectId' }),
)

export type ProjectId = v.InferOutput<typeof ProjectIdSchema>

export const ProjectInSearchSchema = v.pipe(
  v.intersect([ProjectSchema, v.partial(v.object({ search_result_reason: v.string() }))]),
  v.metadata({ ref: 'ProjectInSearch' }),
)

export type ProjectInSearch = v.InferOutput<typeof ProjectInSearchSchema>

export const ProjectLaunchResponseEnumSchema = v.pipe(
  v.literal('started'),
  v.metadata({ ref: 'ProjectLaunchResponseEnum' }),
)

export type ProjectLaunchResponseEnum = v.InferOutput<typeof ProjectLaunchResponseEnumSchema>

export const ProjectLaunchResponseSchema = v.pipe(
  v.partial(v.object({ status: ProjectLaunchResponseEnumSchema })),
  v.metadata({ ref: 'ProjectLaunchResponse' }),
)

export type ProjectLaunchResponse = v.InferOutput<typeof ProjectLaunchResponseSchema>

export const ProjectListSchema = v.pipe(
  v.partial(v.object({ meta: PagingMetaSchema, projects: v.array(ProjectSchema) })),
  v.metadata({ ref: 'ProjectList' }),
)

export type ProjectList = v.InferOutput<typeof ProjectListSchema>

export const ProjectPaymentSchema = v.pipe(
  v.partial(
    v.object({
      bin: v.pipe(
        v.string(),
        v.description(
          'Last 4 digits of the credit card you are using one-time. This parameter is only required when stripe_token is provided.',
        ),
      ),
      budget_code: v.pipe(
        v.string(),
        v.description('Optional with corporate accounts. Not available for others.'),
      ),
      card_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Optional. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin.',
        ),
      ),
      payment_code: v.pipe(
        v.string(),
        v.description('Optional. `corporate` payment method requires this.s'),
      ),
      payment_method: v.pipe(
        v.picklist(['corporate', 'client', 'app', 'credit', 'corporate_card']),
        v.description(
          "Optional. Determines which method to use for payment. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin. `corporate` method follows corporate account policy automatically, either follows invoicing flow or automatically charges corporate's primary card.",
        ),
      ),
      stripe_token: v.pipe(
        v.string(),
        v.description(
          'This is required if you are using a one-time credit card. This is the token generted from frontend via Stripe SDK. If you are using a one-time card with `stripe_token`, you must also provide `bin`, last 4 digits of the card.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ProjectPayment' }),
)

export type ProjectPayment = v.InferOutput<typeof ProjectPaymentSchema>

export const ProjectUpdateSchema = v.pipe(
  v.partial(
    v.object({
      callback_url: v.pipe(
        v.string(),
        v.description(
          "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
        ),
      ),
      coupon_code: v.pipe(v.string(), v.description('Coupon code to redeem')),
      custom: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
        ),
      ),
      source_language: v.string(),
      'target_languages[]': v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'ProjectUpdate' }),
)

export type ProjectUpdate = v.InferOutput<typeof ProjectUpdateSchema>

export const QaEntrySchema = v.pipe(
  v.partial(
    v.object({
      category: v.string(),
      comment: v.string(),
      docId: v.string(),
      editorLink: v.string(),
      end: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      inSource: v.boolean(),
      isCurrent: v.boolean(),
      module: v.string(),
      projectId: SimpleModelSchema,
      severity: v.string(),
      source: v.string(),
      sourceLanguage: SimpleModelSchema,
      start: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      state: v.string(),
      targetLanguage: SimpleModelSchema,
      translation: v.string(),
      uniqueKey: v.string(),
      vendor: SimpleModelSchema,
    }),
  ),
  v.metadata({ ref: 'QaEntry' }),
)

export type QaEntry = v.InferOutput<typeof QaEntrySchema>

export const QaFilterSchema = v.pipe(
  v.partial(
    v.object({
      budget_codes: v.array(v.string()),
      categories: v.array(v.string()),
      clients: v.array(v.number()),
      date_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      date_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      documents: v.array(v.number()),
      projects: v.array(v.number()),
      severities: v.array(v.string()),
      source_languages: v.array(v.string()),
      subjects: v.array(v.string()),
      target_languages: v.array(v.string()),
      vendors: v.array(v.number()),
    }),
  ),
  v.metadata({ ref: 'QaFilter' }),
)

export type QaFilter = v.InferOutput<typeof QaFilterSchema>

export const QaWarningsSchema = v.pipe(
  v.partial(v.object({ report: v.array(QaEntrySchema) })),
  v.metadata({ ref: 'QaWarnings' }),
)

export type QaWarnings = v.InferOutput<typeof QaWarningsSchema>

export const RegeneratePreviewResponseSchema = v.pipe(
  v.partial(v.object({ link: HrefSchema, source: v.string() })),
  v.metadata({ ref: 'RegeneratePreviewResponse' }),
)

export type RegeneratePreviewResponse = v.InferOutput<typeof RegeneratePreviewResponseSchema>

export const ReportContentSchema = v.pipe(
  v.partial(
    v.object({
      activity_type: v.pipe(v.string(), v.description('Activity Type')),
      message: v.pipe(v.string(), v.description('Report Message')),
    }),
  ),
  v.metadata({ ref: 'ReportContent' }),
)

export type ReportContent = v.InferOutput<typeof ReportContentSchema>

export const ReportFilterSchema = v.pipe(
  v.partial(
    v.object({
      budget_code: v.pipe(
        v.string(),
        v.description('budget code filter. valid for corporate accounts only.'),
      ),
      date_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      date_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      source_languages: v.pipe(
        v.array(v.string()),
        v.description('List of source language codes.'),
      ),
      target_languages: v.pipe(
        v.array(v.string()),
        v.description('List of target language codes.'),
      ),
      users: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('List of corporate user IDs. Valid for corporate accounts only.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ReportFilter' }),
)

export type ReportFilter = v.InferOutput<typeof ReportFilterSchema>

export const ResponsivitySchema = v.pipe(
  v.partial(
    v.object({
      invited: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      month: v.string(),
      notEntered: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      onlyEntered: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      score: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      week: v.string(),
      worked: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Responsivity' }),
)

export type Responsivity = v.InferOutput<typeof ResponsivitySchema>

export const ResponsivityListSchema = v.pipe(
  v.partial(v.object({ links: LinksMetaSchema, responsivity: v.array(ResponsivitySchema) })),
  v.metadata({ ref: 'ResponsivityList' }),
)

export type ResponsivityList = v.InferOutput<typeof ResponsivityListSchema>

export const SalesActivitySchema = v.pipe(
  v.partial(
    v.object({
      body: v.string(),
      created_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('timestamp'),
      ),
      created_by: v.string(),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'SalesActivity' }),
)

export type SalesActivity = v.InferOutput<typeof SalesActivitySchema>

export const SalesActivitiesSchema = v.pipe(
  v.partial(v.object({ activities: v.array(SalesActivitySchema) })),
  v.metadata({ ref: 'SalesActivities' }),
)

export type SalesActivities = v.InferOutput<typeof SalesActivitiesSchema>

export const SalesActivityTypeSchema = v.pipe(
  v.picklist(['EMAIL', 'NOTE', 'INCOMING_EMAIL', 'TASK']),
  v.metadata({ ref: 'SalesActivityType' }),
)

export type SalesActivityType = v.InferOutput<typeof SalesActivityTypeSchema>

export const StringTranslationStateSchema = v.pipe(
  v.picklist(['Approved', 'Translated']),
  v.metadata({ ref: 'StringTranslationState' }),
)

export type StringTranslationState = v.InferOutput<typeof StringTranslationStateSchema>

export const StringInSearchSchema = v.pipe(
  v.partial(
    v.object({
      file_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      internal_project_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      last_updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
        ),
      ),
      project_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      search_score: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      source: v.string(),
      status: StringTranslationStateSchema,
      string_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      target: v.string(),
      targets: v.array(v.string()),
      tm_name: v.string(),
      type: v.pipe(
        v.picklist(['LOCAL_PROJECT', 'IMPORTED_TM']),
        v.description(
          'String search result typ from ZNT. Options are LOCAL_PROJECT, IMPORTED_TM. Imported TM results should probably not be visible to end users.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'StringInSearch' }),
)

export type StringInSearch = v.InferOutput<typeof StringInSearchSchema>

export const SearchEverywhereResultSchema = v.pipe(
  v.partial(
    v.object({
      meta: PagingMetaSchema,
      result: v.partial(
        v.object({
          documents: v.array(DocumentInSearchSchema),
          projects: v.array(ProjectInSearchSchema),
          strings: v.array(StringInSearchSchema),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchEverywhereResult' }),
)

export type SearchEverywhereResult = v.InferOutput<typeof SearchEverywhereResultSchema>

export const SingleStringSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.string(), v.description('source string content')),
      file_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.string(),
    }),
  ),
  v.metadata({ ref: 'SingleString' }),
)

export type SingleString = v.InferOutput<typeof SingleStringSchema>

export const VendorEarningStatsSchema = v.pipe(
  v.partial(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('total amount of USD that this user has earned in the platform so far.'),
      ),
    }),
  ),
  v.metadata({ ref: 'VendorEarningStats' }),
)

export type VendorEarningStats = v.InferOutput<typeof VendorEarningStatsSchema>

export const VendorProjectStatsSchema = v.pipe(
  v.partial(
    v.object({
      invited: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'total number of projects that this user was invited to. TODO this key is to replace "total" key due to naming ambiguity.',
        ),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('total number of projects that this user was invited to.'),
      ),
      worked: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('total number of projects that this user actually worked on.'),
      ),
    }),
  ),
  v.metadata({ ref: 'VendorProjectStats' }),
)

export type VendorProjectStats = v.InferOutput<typeof VendorProjectStatsSchema>

export const VendorWordStatsSchema = v.pipe(
  v.partial(
    v.object({
      approved: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('total number of words that this user has approved so far.'),
      ),
      translated: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('total number of words that this user has translated so far.'),
      ),
    }),
  ),
  v.metadata({ ref: 'VendorWordStats' }),
)

export type VendorWordStats = v.InferOutput<typeof VendorWordStatsSchema>

export const VendorStatsSchema = v.pipe(
  v.partial(
    v.object({
      earnings: VendorEarningStatsSchema,
      projects: VendorProjectStatsSchema,
      words: VendorWordStatsSchema,
    }),
  ),
  v.metadata({ ref: 'VendorStats' }),
)

export type VendorStats = v.InferOutput<typeof VendorStatsSchema>

export const StatsSchema = v.pipe(
  v.partial(v.object({ client: ClientStatsSchema, vendor: VendorStatsSchema })),
  v.metadata({ ref: 'Stats' }),
)

export type Stats = v.InferOutput<typeof StatsSchema>

export const StringTranslationSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.string(), v.description('source string content')),
      id: v.string(),
      state: StringTranslationStateSchema,
    }),
  ),
  v.metadata({ ref: 'StringTranslation' }),
)

export type StringTranslation = v.InferOutput<typeof StringTranslationSchema>

export const StringWithTranslationsSchema = v.pipe(
  v.intersect([
    SingleStringSchema,
    v.partial(v.object({ translations: v.record(v.string(), StringTranslationSchema) })),
  ]),
  v.metadata({ ref: 'StringWithTranslations' }),
)

export type StringWithTranslations = v.InferOutput<typeof StringWithTranslationsSchema>

export const StringListSchema = v.pipe(
  v.partial(
    v.object({ meta: PagingMetaSchema, translations: v.array(StringWithTranslationsSchema) }),
  ),
  v.metadata({ ref: 'StringList' }),
)

export type StringList = v.InferOutput<typeof StringListSchema>

export const StyleGuideSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      links: DocumentLinksSchema,
      name: v.string(),
      uploaded_at: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix epoch time'),
      ),
    }),
  ),
  v.metadata({ ref: 'StyleGuide' }),
)

export type StyleGuide = v.InferOutput<typeof StyleGuideSchema>

export const StyleGuideListSchema = v.pipe(
  v.partial(v.object({ meta: PagingMetaSchema, styleguides: v.array(StyleGuideSchema) })),
  v.metadata({ ref: 'StyleGuideList' }),
)

export type StyleGuideList = v.InferOutput<typeof StyleGuideListSchema>

export const StyleGuideUploadRequestSchema = v.pipe(
  v.object({
    styleguides: v.pipe(
      v.file(),
      v.description(
        'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
      ),
    ),
  }),
  v.metadata({ ref: 'StyleGuideUploadRequest' }),
)

export type StyleGuideUploadRequest = v.InferOutput<typeof StyleGuideUploadRequestSchema>

export const SurveyAnswerSchema = v.pipe(
  v.partial(
    v.object({
      answer: v.string(),
      project_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      question_answer_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      question_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'SurveyAnswer' }),
)

export type SurveyAnswer = v.InferOutput<typeof SurveyAnswerSchema>

export const SurveyAnswersSchema = v.pipe(
  v.partial(v.object({ answers: v.array(SurveyAnswerSchema) })),
  v.metadata({ ref: 'SurveyAnswers' }),
)

export type SurveyAnswers = v.InferOutput<typeof SurveyAnswersSchema>

export const SurveyQuestionSchema = v.pipe(
  v.partial(
    v.object({
      answers: v.array(SimpleModelSchema),
      question: v.partial(
        v.object({
          enabled: v.boolean(),
          format: v.string(),
          id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          question: v.string(),
          text: v.string(),
        }),
      ),
      question_answers: v.array(SimpleModelSchema),
    }),
  ),
  v.metadata({ ref: 'SurveyQuestion' }),
)

export type SurveyQuestion = v.InferOutput<typeof SurveyQuestionSchema>

export const SurveyQuestionsSchema = v.pipe(
  v.array(SurveyQuestionSchema),
  v.metadata({ ref: 'SurveyQuestions' }),
)

export type SurveyQuestions = v.InferOutput<typeof SurveyQuestionsSchema>

export const SuspendUserRequestSchema = v.pipe(
  v.partial(
    v.object({ reason: v.pipe(v.string(), v.description('Suspension reason for vendor')) }),
  ),
  v.metadata({ ref: 'SuspendUserRequest' }),
)

export type SuspendUserRequest = v.InferOutput<typeof SuspendUserRequestSchema>

export const TokenSchema = v.pipe(
  v.partial(
    v.object({
      access_token: v.string(),
      expires_in: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      refresh_token: v.string(),
      scope: v.string(),
      token_type: v.string(),
      user_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const TokenErrorSchema = v.pipe(
  v.intersect([
    ErrorSchema,
    v.partial(
      v.object({
        account_status: v.picklist([
          'registered',
          'email_confirmed',
          'deleted',
          'suspended',
          'rejected',
          'approved',
          'resume',
          'webinar',
          'course',
        ]),
      }),
    ),
  ]),
  v.metadata({ ref: 'TokenError' }),
)

export type TokenError = v.InferOutput<typeof TokenErrorSchema>

export const TokenRequestSchema = v.pipe(
  v.object({
    grant_type: v.pipe(
      v.string(),
      v.description(
        "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
      ),
    ),
    password: v.optional(
      v.pipe(v.string(), v.description('MW Account password (to be used in password grant type)')),
    ),
    refresh_token: v.optional(
      v.pipe(v.string(), v.description('Refresh token value for refresh token flow.')),
    ),
    scope: v.pipe(
      v.string(),
      v.description("Authorization scope. Use 'privileged' for private endpoints."),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Value for user_id grant type flow.'),
      ),
    ),
    username: v.optional(
      v.pipe(v.string(), v.description('MW Account email (to be used in password grant type)')),
    ),
  }),
  v.metadata({ ref: 'TokenRequest' }),
)

export type TokenRequest = v.InferOutput<typeof TokenRequestSchema>

export const TranslationMemoryUnitSchema = v.pipe(
  v.partial(
    v.object({
      sourceLanguage: v.string(),
      sourceText: v.string(),
      targetLanguage: v.string(),
      targetText: v.string(),
    }),
  ),
  v.metadata({ ref: 'TranslationMemoryUnit' }),
)

export type TranslationMemoryUnit = v.InferOutput<typeof TranslationMemoryUnitSchema>

export const UpdatePaymentInfoSchema = v.pipe(
  v.intersect([
    AddressSchema,
    v.partial(
      v.object({
        bin: v.string(),
        save_as_corporate_primary: v.boolean(),
        share_with_corporate_users: v.boolean(),
        stripeToken: v.string(),
      }),
    ),
  ]),
  v.metadata({ ref: 'UpdatePaymentInfo' }),
)

export type UpdatePaymentInfo = v.InferOutput<typeof UpdatePaymentInfoSchema>

export const UseAsDraftPayloadSchema = v.pipe(
  v.partial(
    v.object({
      fromFileId: v.number(),
      fromManualTranslationFileId: v.number(),
      toManualTranslationFileId: v.number(),
    }),
  ),
  v.metadata({ ref: 'UseAsDraftPayload' }),
)

export type UseAsDraftPayload = v.InferOutput<typeof UseAsDraftPayloadSchema>

export const UseAsRegularPayloadSchema = v.pipe(
  v.partial(
    v.object({
      allowOriginalFilePreview: v.boolean(),
      allowReviewInManualEditor: v.boolean(),
      disableInvitations: v.boolean(),
      fromManualTranslationFileId: v.number(),
      hideNumbers: v.boolean(),
      recreate: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'UseAsRegularPayload' }),
)

export type UseAsRegularPayload = v.InferOutput<typeof UseAsRegularPayloadSchema>

export const UserGroupListSchema = v.pipe(
  v.partial(v.object({ meta: PagingMetaSchema, user_groups: v.array(UserGroupSchema) })),
  v.metadata({ ref: 'UserGroupList' }),
)

export type UserGroupList = v.InferOutput<typeof UserGroupListSchema>

export const UserListSchema = v.pipe(
  v.partial(v.object({ meta: PagingMetaSchema, users: v.array(UserSchema) })),
  v.metadata({ ref: 'UserList' }),
)

export type UserList = v.InferOutput<typeof UserListSchema>

export const UserUpdateContentSchema = v.pipe(
  v.intersect([
    AddressSchema,
    v.partial(
      v.object({
        birthday: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        email: v.pipe(v.string(), v.description('Optional. User e-mail.')),
        first_name: v.pipe(v.string(), v.description('Optional. User first name.')),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Optional. ID of the user being updated.'),
        ),
        last_name: v.pipe(v.string(), v.description('Optional. User last name.')),
        notifications: v.pipe(
          v.partial(
            v.object({
              phone_number: v.pipe(v.string(), v.description('User phone number')),
              sms_enabled: v.pipe(v.boolean(), v.description('User sms notification setting')),
            }),
          ),
          v.description('Notification settings'),
        ),
        notify: v.pipe(
          v.boolean(),
          v.description(
            'Notify new user account creation with login information and MotaWord introduction.',
          ),
        ),
        paypal_email: v.pipe(v.string(), v.description('Optional. Vendor paypal e-mail')),
        require_1099: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Whether this vendor requires 1099 form in US for their earnings.',
          ),
        ),
        user_groups: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('A list of user group IDs'),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'UserUpdateContent' }),
)

export type UserUpdateContent = v.InferOutput<typeof UserUpdateContentSchema>

export const UsersReportSchema = v.pipe(
  v.partial(
    v.object({
      meta: PagingMetaSchema,
      report: v.array(
        v.partial(
          v.object({
            currency: v.string(),
            spending: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            user: UserSchema,
            word_count: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'UsersReport' }),
)

export type UsersReport = v.InferOutput<typeof UsersReportSchema>

export const VendorWithNeedsSchema = v.pipe(
  v.partial(
    v.object({
      matchedNeeds: v.array(FileNeedsVendorSchema),
      userId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'VendorWithNeeds' }),
)

export type VendorWithNeeds = v.InferOutput<typeof VendorWithNeedsSchema>

export const VendorInvitationListSchema = v.pipe(
  v.partial(v.object({ vendors: v.array(VendorWithNeedsSchema) })),
  v.metadata({ ref: 'VendorInvitationList' }),
)

export type VendorInvitationList = v.InferOutput<typeof VendorInvitationListSchema>

export const VendorTagSchema = v.pipe(
  v.partial(v.object({ color: v.string(), name: v.string() })),
  v.metadata({ ref: 'VendorTag' }),
)

export type VendorTag = v.InferOutput<typeof VendorTagSchema>

export const WebhookSchema = v.pipe(
  v.partial(
    v.object({
      callback_url: v.pipe(
        v.string(),
        v.description(
          "Webhook URL. We will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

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
