import { t } from 'elysia'

export const AccountGlossaryUploadRequestSchema = t.Object({
  glossary: t.File({ description: 'Glossary file. Currently supported formats: .xlsx, .tbx' }),
})

export const AccountStyleGuideUploadRequestSchema = t.Object({
  styleguide: t.File({
    description: 'Style guide file. Currently supported formats: .pdf, .docx, .txt',
  }),
})

export const ActiveWidgetSchema = t.Object({
  allow_hash_in_url: t.Optional(
    t.Boolean({
      description:
        'When true, hash params are included in filenames. When false, params are ignored.',
    }),
  ),
  allow_query_in_url: t.Optional(
    t.Boolean({
      description:
        'When true, query params are included in filenames. When false, params are ignored.',
    }),
  ),
  auto_detect_source_language: t.Optional(
    t.Boolean({
      description:
        'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
    }),
  ),
  created_at: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  elements: t.Optional(
    t.String({ description: 'Continuous project exclusive elements and rules' }),
  ),
  follow_user: t.Optional(
    t.Boolean({
      description:
        'Specify whether we should follow the user around in your website and automatically translate pages.',
    }),
  ),
  force_cache_refresh_interval: t.Optional(
    t.Boolean({
      description:
        'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
    }),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  language_mappings: t.Optional(t.String({ description: 'Continuous project language mappings' })),
  live: t.Optional(
    t.Boolean({
      description:
        'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
    }),
  ),
  modify_links: t.Optional(
    t.Boolean({
      description:
        'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
    }),
  ),
  name: t.Optional(t.String()),
  optimize_per_page: t.Optional(
    t.Boolean({
      description:
        'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
    }),
  ),
  pages: t.Optional(t.String({ description: 'Continuous project page rules' })),
  path_regex: t.Optional(t.String({ description: 'Custom regex for path-type URL mode.' })),
  position: t.Optional(
    t.String({ description: 'Options are "bottom-left", "bottom-right", "in-place"' }),
  ),
  query_name: t.Optional(
    t.String({
      description: "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
      default: 'locale',
    }),
  ),
  reboot_on_url_change: t.Optional(
    t.Boolean({ description: 'When true, Active ecosystem reboots itself when url changes.' }),
  ),
  restricted_domains: t.Optional(
    t.String({
      description:
        "JSON string for a list of domains that this widget's API interactions are limited to.",
    }),
  ),
  sections: t.Optional(t.String({ description: 'Continuous project section rules' })),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
    }),
  ),
  theme: t.Optional(t.String({ description: '\\"light\\", \\"dark\\" OR custom JSON.' })),
  token: t.Optional(
    t.String({
      description: 'Token that you should use when you are using this widget on your website.',
    }),
  ),
  url_change_mode: t.Optional(
    t.String({
      description:
        "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
    }),
  ),
  url_mode: t.Optional(
    t.String({
      description:
        "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
    }),
  ),
  use_cache: t.Optional(
    t.Boolean({
      description:
        'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
    }),
  ),
  use_dummy_translations: t.Optional(
    t.Boolean({
      description:
        'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
    }),
  ),
  variables: t.Optional(t.String({ description: 'Continuous project variable definitions' })),
})

export const HrefSchema = t.Object({ href: t.Optional(t.String()) })

export const LinksMetaSchema = t.Object({ self: t.Optional(HrefSchema) })

export const PagingLinksMetaSchema = t.Intersect([
  LinksMetaSchema,
  t.Object({ next: t.Optional(t.String()), previous: t.Optional(t.String()) }),
])

export const PagingMetaSchema = t.Object({
  paging: t.Optional(
    t.Object({
      count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      links: t.Optional(PagingLinksMetaSchema),
      page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
      per_page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
      total_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
  ),
})

export const ActiveWidgetListSchema = t.Object({
  meta: t.Optional(PagingMetaSchema),
  widgets: t.Optional(t.Array(ActiveWidgetSchema)),
})

export const ActivityLinksSchema = t.Intersect([
  LinksMetaSchema,
  t.Object({ comments: t.Optional(HrefSchema), project: t.Optional(HrefSchema) }),
])

export const ActivitySchema = t.Object({
  activity_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Unix epoch time' }),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  links: t.Optional(ActivityLinksSchema),
  source_text: t.Optional(t.String({ description: 'Source text' })),
  target_text: t.Optional(
    t.String({
      description:
        'Target text of the activity, which is actually the translation of the source text.',
    }),
  ),
  translator: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unique identifier of the translator/proofreader of this activity.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['translated', 'proofread'], {
      description: "Currently there are two available activity types; 'translated', 'proofread'.",
      default: undefined,
    }),
  ),
})

export const ActivityListSchema = t.Object({
  activities: t.Optional(t.Array(ActivitySchema)),
  meta: t.Optional(PagingMetaSchema),
})

export const FileAsDataSchema = t.Object({
  data: t.Optional(
    t.String({ format: 'byte', description: 'Base64 encoded contents of your file.' }),
  ),
  name: t.Optional(t.String({ description: 'Name of your file' })),
})

export const AddOrUpdateDocumentRequestSchema = t.Object({ document: t.Optional(FileAsDataSchema) })

export const AddressSchema = t.Object({
  city: t.Optional(t.String()),
  country: t.Optional(t.String()),
  phone: t.Optional(t.String()),
  state: t.Optional(t.String()),
  street: t.Optional(t.String()),
  zip: t.Optional(t.String()),
})

export const AnalyticsCollectionSchema = t.Object({
  anonymousId: t.Optional(t.String()),
  properties: t.Optional(t.Record(t.String(), t.String())),
  sessionId: t.Optional(t.String()),
  type: t.Optional(t.String()),
  userId: t.Optional(t.String()),
})

export const AnalyticsTokenSchema = t.Object({ jwt: t.Optional(t.String()) })

export const AsyncOperationStatusEnumSchema = t.UnionEnum(
  ['sent', 'started', 'completed', 'failed'],
  { default: 'sent' },
)

export const AsyncOperationStatusSchema = t.Object({
  duration: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'operation duration in milliseconds',
    }),
  ),
  key: t.Optional(t.String()),
  message: t.Optional(t.Object({})),
  status: t.Optional(AsyncOperationStatusEnumSchema),
})

export const AvailableVendorsFilterSchema = t.Object({
  corporateId: t.Optional(
    t.Number({ description: 'Corporate account ID to filter for vendor authorization' }),
  ),
  manualWorkPermission: t.Optional(
    t.Boolean({ description: 'Filter vendors for manual work permission', default: 0 }),
  ),
  sourceLanguage: t.Optional(t.String({ description: 'Source language code' })),
  targetLanguages: t.Optional(
    t.Array(t.String(), { description: 'List of target language codes.' }),
  ),
  types: t.Optional(
    t.Array(t.UnionEnum(['translator', 'proofreader', 'both'], { default: undefined }), {
      description: 'List of vendor types',
    }),
  ),
})

export const BillingAddressSchema = t.Intersect([
  AddressSchema,
  t.Object({
    name: t.Optional(
      t.String({
        description: 'addressing name, such as company name. used in billing address.',
        default: '',
      }),
    ),
  }),
])

export const BlogArticleLinksSchema = t.Intersect([
  LinksMetaSchema,
  t.Object({
    android: t.Optional(HrefSchema),
    header_image: t.Optional(HrefSchema),
    ios: t.Optional(HrefSchema),
    web: t.Optional(HrefSchema),
  }),
])

export const BlogArticleSchema = t.Object({
  announcement_type: t.Optional(
    t.UnionEnum(['article', 'case', 'famous-translators', 'sales'], { default: undefined }),
  ),
  author: t.Optional(t.String()),
  content: t.Optional(t.String({ description: 'Article content' })),
  created_at: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  excerpt: t.Optional(t.String({ description: 'Article excerpt' })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  language: t.Optional(t.String({ description: 'language code' })),
  links: t.Optional(BlogArticleLinksSchema),
  slug: t.Optional(t.String()),
  title: t.Optional(t.String()),
  topic: t.Optional(t.String()),
})

export const BlogArticleListSchema = t.Object({
  articles: t.Optional(t.Array(BlogArticleSchema)),
  meta: t.Optional(PagingMetaSchema),
})

export const CMSchema = t.Object({
  user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const LanguageScoreSchema = t.Number({ format: 'float' })

export const LanguagePairSchema = t.Object({
  source_language: t.Optional(t.String()),
  target_language: t.Optional(t.String()),
})

export const UserLinksSchema = t.Intersect([
  LinksMetaSchema,
  t.Object({
    login_as: t.Optional(HrefSchema),
    projects: t.Optional(HrefSchema),
    responsivity: t.Optional(HrefSchema),
    stats: t.Optional(HrefSchema),
  }),
])

export const SocialMediaSchema = t.Object({
  facebook_url: t.Optional(t.String()),
  linkedIn_url: t.Optional(t.String()),
  twitter_url: t.Optional(t.String()),
})

export const UserGroupSchema = t.Object({
  corporate_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  permissions: t.Optional(t.Array(t.String())),
})

export const ProfileSurveySchema = t.Object({
  current_services: t.Optional(t.String()),
  daily_proofreading_capacity: t.Optional(t.String()),
  daily_translation_capacity: t.Optional(t.String()),
  dtp_software: t.Optional(t.String()),
  experience: t.Optional(t.String()),
  is_certified_translator: t.Optional(t.String()),
  is_sworn_translator: t.Optional(t.String()),
  memoq: t.Optional(t.String()),
  memsource: t.Optional(t.String()),
  omegat: t.Optional(t.String()),
  proofreader_experience: t.Optional(t.String()),
  provides_creative_writing_service: t.Optional(t.String()),
  provides_postedit_service: t.Optional(t.String()),
  reference: t.Optional(t.String()),
  sdl_trados: t.Optional(t.String()),
  skype_id: t.Optional(t.String()),
  smartcat: t.Optional(t.String()),
  smartling: t.Optional(t.String()),
  software: t.Optional(t.String()),
  specialization: t.Optional(t.String()),
  subtitle_edit: t.Optional(t.String()),
  subtitle_workshop: t.Optional(t.String()),
  translator_association: t.Optional(t.String()),
  transsuite_2000: t.Optional(t.String()),
  vendor_profile_lsp: t.Optional(t.String()),
  wordbee: t.Optional(t.String()),
  wordfast: t.Optional(t.String()),
  work_type: t.Optional(t.String()),
  work_with: t.Optional(t.String()),
  working_as: t.Optional(t.String()),
  working_timezone: t.Optional(t.String()),
  xbench: t.Optional(t.String()),
  xtm: t.Optional(t.String()),
})

export const TagSchema = t.String()

export const UserSchema = t.Object({
  billing: t.Optional(BillingAddressSchema),
  birthday: t.Optional(t.Date()),
  can_work_manual_files: t.Optional(
    t.Boolean({ description: '\\@deprecated. use `vendor` key', deprecated: true }),
  ),
  city: t.Optional(
    t.String({ description: '\\@deprecated. use mailing or billing key.', deprecated: true }),
  ),
  client: t.Optional(
    t.Object({
      corporate: t.Optional(
        t.Object({
          email: t.Optional(t.String()),
          id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
          logo: t.Optional(t.String()),
          name: t.Optional(t.String()),
          phone_number: t.Optional(t.String()),
        }),
      ),
      nps: t.Optional(t.Number({ format: 'float' })),
      subjects: t.Optional(
        t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      ),
    }),
  ),
  corporate_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  country: t.Optional(
    t.String({ description: '\\@deprecated. use mailing or billing key.', deprecated: true }),
  ),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Unix epoch time' }),
  ),
  do_not_contact: t.Optional(t.Boolean()),
  email: t.Optional(t.String()),
  first_name: t.Optional(t.String()),
  has_pwd: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  is_client: t.Optional(t.Boolean()),
  is_developer: t.Optional(t.Boolean()),
  is_proofreader: t.Optional(
    t.Boolean({ description: '\\@deprecated. use `vendor` key', deprecated: true }),
  ),
  is_prospect: t.Optional(t.Boolean()),
  is_sales_person: t.Optional(t.Boolean()),
  is_vendor: t.Optional(t.Boolean()),
  language_pairs: t.Optional(
    t.Array(LanguagePairSchema, {
      description: '\\@deprecated. use `vendor` key',
      deprecated: true,
    }),
  ),
  last_name: t.Optional(t.String()),
  last_seen_online_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Unix epoch time' }),
  ),
  links: t.Optional(UserLinksSchema),
  locale: t.Optional(t.String({ description: 'User Locale' })),
  mailing: t.Optional(AddressSchema),
  name: t.Optional(t.String()),
  native_language: t.Optional(
    t.String({ description: '\\@deprecated. Native language of user', deprecated: true }),
  ),
  nps: t.Optional(
    t.Number({
      format: 'float',
      description: '\\@deprecated. use /stats endpoint for the current nps value.',
      deprecated: true,
    }),
  ),
  phone_number: t.Optional(t.String()),
  profile_picture_path: t.Optional(t.String()),
  social_media: t.Optional(SocialMediaSchema),
  state: t.Optional(
    t.String({ description: '\\@deprecated. use mailing or billing key.', deprecated: true }),
  ),
  status: t.Optional(t.String()),
  street: t.Optional(
    t.String({ description: '\\@deprecated. use mailing or billing key.', deprecated: true }),
  ),
  timezone: t.Optional(t.String()),
  tms_user_name: t.Optional(
    t.String({ description: '\\@deprecated. use `vendor` key', deprecated: true }),
  ),
  user_groups: t.Optional(t.Array(UserGroupSchema)),
  vendor: t.Optional(
    t.Object({
      can_work_manual_files: t.Optional(t.Boolean()),
      email_open_rate: t.Optional(t.Number({ format: 'float' })),
      is_frozen: t.Optional(t.Boolean()),
      is_proofreader: t.Optional(t.Boolean()),
      language_pairs: t.Optional(t.Array(LanguagePairSchema)),
      native_language: t.Optional(t.String({ description: 'Native language of user' })),
      pam_tqs: t.Optional(t.Number({ format: 'float' })),
      paypal_email: t.Optional(t.String()),
      profile_survey: t.Optional(ProfileSurveySchema),
      require_1099: t.Optional(t.Boolean()),
      tags: t.Optional(t.Array(TagSchema)),
      tms_user_name: t.Optional(t.String()),
      vendor_type: t.Optional(t.String()),
    }),
  ),
  zip_code: t.Optional(
    t.String({
      description: '\\@deprecated. use mailing or billing key. new key name is "zip".',
      deprecated: true,
    }),
  ),
})

export const ErrorSchema = t.Object({
  code: t.Optional(t.String()),
  help: t.Optional(t.String()),
  http_code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  message: t.Optional(t.String()),
})

export const ProjectLinksSchema = t.Intersect([
  LinksMetaSchema,
  t.Object({
    documents: t.Optional(HrefSchema),
    glossaries: t.Optional(HrefSchema),
    payment: t.Optional(HrefSchema),
    'quote-pdf': t.Optional(HrefSchema),
    styleguides: t.Optional(HrefSchema),
  }),
])

export const VendorProjectPairSchema = t.Object({
  currency: t.Optional(t.String({ default: 'usd' })),
  is_proofreader: t.Optional(
    t.Boolean({ description: 'Indicates if the vendor be able to proofred this pair' }),
  ),
  proofreader: t.Optional(UserSchema),
  proofreading_rate: t.Optional(t.Number({ format: 'float' })),
  source_language: t.Optional(t.String({ description: 'Source language code' })),
  target_language: t.Optional(t.String({ description: 'Target language code' })),
  translation_rate: t.Optional(t.Number({ format: 'float' })),
})

export const VendorProjectRoleSchema = t.UnionEnum(['translator', 'proofreader', 'both'], {
  description:
    "Currently authed vendor's role in this project. If vendor has already joined, this contains the role they joined the project with. If not joined yet, this is the role that they can join the project with.",
  default: undefined,
})

export const ProjectSourceSchema = t.UnionEnum(['api', 'web'], { default: undefined })

export const ProjectStatusSchema = t.UnionEnum(
  ['pending', 'started', 'completed', 'translated', 'proofread'],
  { default: undefined },
)

export const ProjectSchema = t.Object({
  average_scores: t.Optional(t.Record(t.String(), LanguageScoreSchema)),
  budget_code: t.Optional(t.String()),
  callback_url: t.Optional(
    t.String({ description: 'Callback URL to notify when project status changed.' }),
  ),
  can_pam_manage: t.Optional(t.Boolean()),
  client: t.Optional(UserSchema),
  cm_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: "Assigned admin's id" }),
  ),
  completed_on: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  continuous_project_type: t.Optional(t.String()),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Unix epoch time' }),
  ),
  custom: t.Optional(
    t.Object({}, { description: 'Custom data provided while creating a new project.' }),
  ),
  delivery_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Unix epoch time' }),
  ),
  errors: t.Optional(
    t.Array(ErrorSchema, {
      description:
        'A list of errors. Visible when creating a project and uploading your documents at the same time, in case of multiple errors.',
    }),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  is_api_project: t.Optional(t.Boolean()),
  is_certified: t.Optional(t.Boolean()),
  is_continuous: t.Optional(t.Boolean()),
  is_manual: t.Optional(t.Boolean()),
  links: t.Optional(ProjectLinksSchema),
  pairs: t.Optional(
    t.Array(VendorProjectPairSchema, {
      description:
        "Currently authed vendor's available working language pairs in this project. Includes rates per language pair. Includes complex pair logic such as bilingualism, project reverse pair enforcement etc.",
    }),
  ),
  pivoted_projects: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'Quote IDs of pivots',
    }),
  ),
  price: t.Optional(
    t.Object({
      amount: t.Optional(t.Number({ format: 'float' })),
      base_amount: t.Optional(t.Number({ format: 'float' })),
      base_currency: t.Optional(t.String({ default: 'usd' })),
      currency: t.Optional(t.String({ default: 'usd' })),
      usd_amount: t.Optional(
        t.Number({
          format: 'float',
          description:
            'USD is our base pricing currency. If `currency` is different, this will help.',
        }),
      ),
    }),
  ),
  price_without_discount: t.Optional(
    t.Object({
      amount: t.Optional(t.Number({ format: 'float' })),
      base_amount: t.Optional(t.Number({ format: 'float' })),
      base_currency: t.Optional(t.String({ default: 'usd' })),
      currency: t.Optional(t.String({ default: 'usd' })),
      usd_amount: t.Optional(
        t.Number({
          format: 'float',
          description:
            'USD is our base pricing currency. If `currency` is different, this will help.',
        }),
      ),
    }),
  ),
  role: t.Optional(VendorProjectRoleSchema),
  should_send_client_survey: t.Optional(t.Boolean()),
  source: t.Optional(ProjectSourceSchema),
  source_language: t.Optional(t.String()),
  status: t.Optional(ProjectStatusSchema),
  subjects: t.Optional(t.Array(t.String())),
  target_languages: t.Optional(t.Array(t.String())),
  tms_name: t.Optional(
    t.String({ description: 'TMS project name for this MW project. Requires privileged scope.' }),
  ),
  valid_until: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix epoch time. Available only if status is `pending`.',
    }),
  ),
  vendor_word_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  word_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  word_count_analysis: t.Optional(
    t.Object({
      base: t.Optional(t.Number({ format: 'int64' })),
      duplicate: t.Optional(t.Number({ format: 'int64' })),
      exclusion: t.Optional(t.Number({ format: 'int64' })),
      final: t.Optional(t.Number({ format: 'int64' })),
      tm: t.Optional(t.Number({ format: 'int64' })),
    }),
  ),
})

export const CallbackResultSchema = t.Object({
  data: t.Optional(ProjectSchema),
  result: t.Optional(t.String({ description: 'Callback response returned from `url`.' })),
  type: t.Optional(ProjectStatusSchema),
  url: t.Optional(t.String({ description: 'The URL that received the callback.' })),
})

export const CancelProjectRequestSchema = t.Object({
  reason: t.Optional(t.String({ description: 'Cancellation reason' })),
})

export const ProofreaderWithLanguageSchema = t.Object({
  full_name: t.Optional(t.String({ description: 'full name of the proofreader' })),
  id: t.Optional(t.Number({ format: 'int64', description: 'proofreader id' })),
  language: t.Optional(t.String({ description: 'language code (i.e en-US)' })),
  vendor_link: t.Optional(
    t.String({
      description: 'link to the vendor that can be only used in motaword admin application',
    }),
  ),
})

export const ClientProfileSchema = t.Object({
  account_creation_date: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  client_project_count: t.Optional(
    t.Number({ description: 'total project count that this client sent' }),
  ),
  corporate: t.Optional(t.String({ description: 'corporate name' })),
  corporate_id: t.Optional(t.Number({ description: 'corporate id' })),
  corporate_user_count: t.Optional(t.Number({ description: 'total user count in a corporation' })),
  frequent_file_extension: t.Optional(
    t.String({ description: 'the file extension for the files that usually this client sent' }),
  ),
  frequent_language_pairs: t.Optional(
    t.Array(t.String(), { description: 'frequent language pairs' }),
  ),
  full_name: t.Optional(t.String({ description: 'full name of the client' })),
  growth: t.Optional(
    t.Boolean({
      description:
        'The answer for the question "Is there any growth for this corporate\'s spending". The values can be true, false or null if the corporate is oour client for less than 6 months',
    }),
  ),
  is_complex: t.Optional(
    t.Boolean({
      description: 'the answer for the question "Is this client usually sent complex projects?"',
    }),
  ),
  last_12_months_spending: t.Optional(
    t.Number({ format: 'float', description: "corporate's spending in twelve months" }),
  ),
  last_project: t.Optional(
    t.Number({ description: 'the quote number for the last project of this client' }),
  ),
  last_project_time: t.Optional(
    t.Date({ description: 'the creation date of the last project that is sent by this client' }),
  ),
  last_proofreaders: t.Optional(
    t.Array(ProofreaderWithLanguageSchema, {
      description: 'list of prooofreaders for the target languages of last project',
    }),
  ),
  notes: t.Optional(
    t.Array(t.String(), {
      description: 'notes that is submited for this client and/or with her projects',
    }),
  ),
  nps: t.Optional(
    t.Object(
      {
        average: t.Optional(
          t.Object(
            {
              completed_surveys_count: t.Optional(
                t.Number({ description: 'total number of completed survey count by this client' }),
              ),
              score: t.Optional(
                t.Number({
                  format: 'float',
                  description: 'average score for all coompleted surveys',
                }),
              ),
            },
            { description: 'information for all nps survey that this client completed' },
          ),
        ),
        last: t.Optional(
          t.Object(
            {
              completion_date: t.Optional(t.Date({ description: 'last surveys completion date' })),
              score: t.Optional(t.Number({ description: 'score that the client gave us' })),
            },
            { description: 'last survey info' },
          ),
        ),
      },
      { description: 'net promoter score info for this client' },
    ),
  ),
  user_rank_in_project_count: t.Optional(
    t.Number({
      description:
        'rank of the user in all corporate users for project count. If the user is the most active user foor sending projects her rank is 1',
    }),
  ),
  user_rank_in_spending: t.Optional(
    t.Number({
      description:
        'rank of the user in all corporate users for total spending. If the user is the most active user for spending her rank is 1',
    }),
  ),
})

export const ClientProjectStatSchema = t.Object({
  languages: t.Optional(t.Array(t.String())),
  month: t.Optional(t.String()),
  number_of_projects: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_spending: t.Optional(t.Number({ format: 'float' })),
  week: t.Optional(t.String()),
})

export const ClientProjectStatsSchema = t.Object({
  stats: t.Optional(t.Array(ClientProjectStatSchema)),
})

export const MonetarySchema = t.Object({
  amount: t.Optional(t.Number({ format: 'float' })),
  currency: t.Optional(t.String({ default: 'usd' })),
})

export const ClientStatsSchema = t.Object({
  document_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  nps: t.Optional(t.Number({ format: 'float' })),
  started_project_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_discounted: t.Optional(MonetarySchema),
  total_project_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_spending: t.Optional(t.Number({ format: 'float' })),
  translator_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const LanguageStringStatSchema = t.Object({
  project_string_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  source_language: t.Optional(t.String()),
  tm_string_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ClientStringStatsSchema = t.Object({
  language_counts: t.Optional(t.Array(LanguageStringStatSchema)),
  total_project_strings_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  total_tm_strings_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ClientStringTranslationSchema = t.Object({
  content: t.Optional(t.String()),
  last_changed: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  resource: t.Optional(t.String()),
  resource_id: t.Optional(t.String()),
  state: t.Optional(t.UnionEnum(['Translated', 'Approved'], { default: undefined })),
  target_language: t.Optional(t.String()),
})

export const ClientStringWithTranslationsSchema = t.Object({
  content: t.Optional(t.String()),
  language: t.Optional(t.String()),
  last_changed: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  translations: t.Optional(t.Array(ClientStringTranslationSchema)),
})

export const ClientStringsSchema = t.Object({
  meta: t.Optional(PagingMetaSchema),
  strings: t.Optional(t.Array(ClientStringWithTranslationsSchema)),
})

export const CommentLinksSchema = t.Intersect([
  LinksMetaSchema,
  t.Object({ activity: t.Optional(HrefSchema), project: t.Optional(HrefSchema) }),
])

export const CommentSchema = t.Object({
  comment: t.String({ description: 'Comment text.' }),
  commented_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Unix epoch time' }),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  links: t.Optional(CommentLinksSchema),
})

export const CommentListSchema = t.Object({
  activities: t.Optional(t.Array(CommentSchema)),
  meta: t.Optional(PagingMetaSchema),
})

export const CommissionSchema = t.Object({
  amount: t.Optional(MonetarySchema),
  date: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  project: t.Optional(ProjectSchema),
  status: t.Optional(
    t.UnionEnum(['completed', 'unclaimed', 'failed', 'sent', 'waiting', 'waiting_invoice'], {
      default: undefined,
    }),
  ),
})

export const CommissionListSchema = t.Object({
  commissions: t.Optional(t.Array(CommissionSchema)),
  meta: t.Optional(PagingMetaSchema),
})

export const CommissionStatsSchema = t.Object({
  balance: t.Optional(MonetarySchema),
  paid: t.Optional(MonetarySchema),
  quote_total: t.Optional(MonetarySchema),
  total: t.Optional(MonetarySchema),
})

export const ContinuousProjectLinksSchema = t.Intersect([
  LinksMetaSchema,
  t.Object({ editors: t.Optional(t.Record(t.String(), HrefSchema)) }),
])

export const SubscriptionSchema = t.Object({
  downgrade: t.Optional(t.Array(t.String(), { description: 'Stripe downgradable plan' })),
  payment_method: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Stripe subscription plan payment card internal id',
    }),
  ),
  period_end: t.Optional(t.Date({ description: 'Stripe plan period end' })),
  plan_id: t.Optional(t.String({ description: 'Stripe subscription plan id' })),
  plan_name: t.Optional(t.String({ description: 'Stripe subscription plan name' })),
  price: t.Optional(t.String({ description: 'Stripe plan price' })),
  products: t.Optional(t.Array(t.Unknown())),
  schedule_name: t.Optional(t.String({ description: 'Stripe Scheduled plan period end' })),
  schedule_start: t.Optional(t.Date({ description: 'Stripe Scheduled start date' })),
  subscription_id: t.Optional(t.String({ description: 'Stripe subscription id for this project' })),
  upgrade: t.Optional(t.Array(t.String(), { description: 'Stripe upgradable plan' })),
  withTrial: t.Optional(t.Unknown()),
})

export const ContinuousProjectSchema = t.Object({
  analytics_enabled: t.Optional(
    t.Boolean({
      description: 'Should we collect analytics data from Active for this continuous project?',
    }),
  ),
  auto_start_postedit: t.Optional(
    t.Boolean({
      description:
        'Immediately start post-editing project for translation requests that are applied MT.',
    }),
  ),
  created_at: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  is_enabled: t.Optional(t.Boolean()),
  last_activity_at: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  links: t.Optional(ContinuousProjectLinksSchema),
  mt_enabled: t.Optional(
    t.Boolean({
      description: 'Immediately apply MT on translation requests if they are missing from TM.',
    }),
  ),
  mt_engine: t.Optional(
    t.String({
      description: 'One of "MOTAWORD", "GOOGLE", "AMAZON", "MS". Default is "MOTAWORD".',
    }),
  ),
  name: t.Optional(t.String()),
  postedit_enabled: t.Optional(
    t.Boolean({
      description: 'Get an instant quote for translation requests that are applied MT.',
    }),
  ),
  source_language: t.Optional(t.String()),
  status: t.Optional(
    t.String({
      description:
        'One of "a => ACTIVE", "i => INACTIVE", "d => DELETED", "c => SCHEDULED CANCELLATION", "p => SCHEDULED CHANGE"',
    }),
  ),
  subscription: t.Optional(SubscriptionSchema),
  target_languages: t.Optional(t.Array(t.String())),
  type: t.Optional(
    t.String({
      description: 'Continuous project type. We currently have only 2 types, NULL and "active".',
    }),
  ),
  word_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ContinuousProjectCachedStringsSchema = t.Record(t.String(), t.String(), {
  description: 'source > target map of strings for translations',
})

export const ContinuousProjectLanguageCacheSchema = t.Object(
  {
    mt: t.Optional(ContinuousProjectCachedStringsSchema),
    nonparsed: t.Optional(ContinuousProjectCachedStringsSchema),
    tm: t.Optional(ContinuousProjectCachedStringsSchema),
  },
  { description: 'TM, MT and Nonparsed cache list for translations' },
)

export const ContinuousProjectCacheSchema = t.Object(
  {
    meta: t.Optional(PagingMetaSchema),
    translations: t.Optional(t.Record(t.String(), ContinuousProjectLanguageCacheSchema)),
  },
  { description: 'Continuous project cache for translations per target language.' },
)

export const ContinuousProjectCostsSchema = t.Object({
  mt: t.Optional(MonetarySchema),
  post_edit: t.Optional(MonetarySchema),
  saved: t.Optional(MonetarySchema),
  total: t.Optional(MonetarySchema),
})

export const DocumentLinksSchema = t.Intersect([
  LinksMetaSchema,
  t.Object({
    admins: t.Optional(t.Record(t.String(), HrefSchema)),
    download: t.Optional(HrefSchema),
    editors: t.Optional(t.Record(t.String(), HrefSchema)),
    'preview-box': t.Optional(HrefSchema),
    'preview-pdf': t.Optional(HrefSchema),
    'preview-pdf-viewer': t.Optional(HrefSchema),
    progress: t.Optional(HrefSchema),
    project: t.Optional(HrefSchema),
    strings: t.Optional(HrefSchema),
    thumbnail: t.Optional(HrefSchema),
  }),
])

export const ContinuousProjectDocumentSchema = t.Object({
  billed_word_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
  links: t.Optional(DocumentLinksSchema),
  name: t.Optional(t.String()),
  post_edit_enabled: t.Optional(t.Boolean()),
  project_id: t.Optional(t.String()),
  source_language: t.Optional(t.String()),
  target_languages: t.Optional(t.Array(t.String())),
  word_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ContinuousProjectDocumentListSchema = t.Object({
  documents: t.Optional(t.Array(ContinuousProjectDocumentSchema)),
  meta: t.Optional(PagingMetaSchema),
})

export const ContinuousProjectDocumentProgressBodySchema = t.Object({
  documentName: t.Optional(t.String()),
  filterByLanguage: t.Optional(t.String()),
})

export const ContinuousProjectDocumentStringsBodySchema = t.Object({
  documentName: t.Optional(t.String()),
})

export const InvoiceLinksSchema = t.Intersect([
  LinksMetaSchema,
  t.Object({
    corporate: t.Optional(HrefSchema),
    html: t.Optional(HrefSchema),
    json: t.Optional(HrefSchema),
    pdf: t.Optional(HrefSchema),
    project: t.Optional(HrefSchema),
    view: t.Optional(HrefSchema),
  }),
])

export const InvoiceSchema = t.Object({
  amount: t.Optional(t.Number({ format: 'float', description: 'Monetary amount' })),
  base_amount: t.Optional(t.Number({ format: 'float', description: 'Monetary amount' })),
  base_currency: t.Optional(t.String({ default: 'usd' })),
  billing: t.Optional(BillingAddressSchema),
  currency: t.Optional(t.String({ default: 'usd' })),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  invoice_no: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  invoiced_at: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  links: t.Optional(InvoiceLinksSchema),
  status: t.Optional(t.String()),
})

export const ContinuousProjectInvoicesSchema = t.Object({
  invoices: t.Optional(t.Array(InvoiceSchema)),
})

export const ContinuousProjectLanguageSchema = t.Object({
  code: t.Optional(t.String()),
  is_enabled: t.Optional(t.Boolean()),
})

export const ProgressSubSchema = t.Object({
  proofreading: t.Optional(t.Number({ format: 'float' })),
  total: t.Optional(t.Number({ format: 'float' })),
  translation: t.Optional(t.Number({ format: 'float' })),
  word_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ProgressLinkSchema = t.Intersect([
  LinksMetaSchema,
  t.Object({ project: t.Optional(HrefSchema) }),
])

export const ProgressSchema = t.Intersect([
  t.Object({
    languages: t.Optional(t.Record(t.String(), ProgressSubSchema)),
    links: t.Optional(ProgressLinkSchema),
    project_status: t.Optional(ProjectStatusSchema),
  }),
  ProgressSubSchema,
])

export const ContinuousProjectWordCountsSchema = t.Object({
  mt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  post_edit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ContinuousProjectProgressSchema = t.Object({
  costs: t.Optional(ContinuousProjectCostsSchema),
  progress: t.Optional(ProgressSchema),
  word_counts: t.Optional(ContinuousProjectWordCountsSchema),
})

export const ContinuousProjectUpdateContentSchema = t.Object({
  analytics_enabled: t.Optional(t.Boolean()),
  auto_start_postedit: t.Optional(t.Boolean()),
  is_enabled: t.Optional(t.Boolean()),
  languages: t.Optional(t.Array(ContinuousProjectLanguageSchema)),
  mt_enabled: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  postedit_enabled: t.Optional(t.Boolean()),
})

export const ContinuousProjectsListSchema = t.Object({
  meta: t.Optional(PagingMetaSchema),
  projects: t.Optional(t.Array(ContinuousProjectSchema)),
})

export const CorporateAccountSchema = t.Object({
  billing: t.Optional(BillingAddressSchema),
  domain: t.Optional(t.String()),
  email: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  logo: t.Optional(t.String()),
  name: t.Optional(t.String()),
  web_site: t.Optional(t.String({ description: 'Deprecated, use `domain`.', deprecated: true })),
})

export const CreditCardSchema = t.Object({
  bin: t.Optional(t.String()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  is_default: t.Optional(t.Boolean()),
  payment_code: t.Optional(t.String()),
})

export const DeliveryPredictionInLanguageSchema = t.Object({
  language: t.Optional(t.String()),
  late: t.Optional(t.Boolean({ description: 'true for late, false for on-time delivery' })),
  probability: t.Optional(t.Number({ format: 'float' })),
})

export const DeliveryPredictionPayloadSchema = t.Object({
  projectId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const DeliveryPredictionResponseSchema = t.Object({
  result: t.Optional(t.Array(DeliveryPredictionInLanguageSchema)),
})

export const DeprecatedStringTranslationContentSchema = t.Object({
  contents: t.Optional(t.Array(t.String())),
  source_language: t.Optional(t.String()),
  target_languages: t.Optional(t.Array(t.String())),
})

export const ManualFileSchema = t.Object({
  driveFileId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  isProofread: t.Optional(t.Boolean()),
  isTranslated: t.Optional(t.Boolean()),
  language: t.Optional(t.String()),
  proofreadingFileId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  translationFileId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const DocumentSchema = t.Object({
  file_type: t.Optional(t.String({ description: 'Extension of the file' })),
  has_custom_package: t.Optional(t.Boolean()),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  links: t.Optional(DocumentLinksSchema),
  manual_files: t.Optional(t.Array(ManualFileSchema)),
  name: t.Optional(t.String()),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  review_in_manual_editor: t.Optional(t.Boolean()),
  scheme: t.Optional(t.Object({})),
  search_score: t.Optional(t.Number({ format: 'float' })),
  source_language: t.Optional(t.String()),
  subject: t.Optional(t.String()),
  target_languages: t.Optional(t.Array(t.String())),
  uploaded_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Unix epoch time' }),
  ),
  word_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const DocumentInSearchSchema = t.Intersect([
  DocumentSchema,
  t.Object({ search_result_reason: t.Optional(t.String()) }),
])

export const DocumentListSchema = t.Object({
  documents: t.Optional(t.Array(DocumentSchema)),
  meta: t.Optional(PagingMetaSchema),
})

export const DocumentSubjectsSchema = t.Object({ name: t.Optional(t.String()) })

export const LinkedSourceDocumentSchema = t.Object({
  name: t.Optional(t.String()),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'file size in bytes. optional.',
    }),
  ),
  source: t.Optional(
    t.UnionEnum(['dropbox', 'googledrive', 'icloud'], {
      description:
        'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
      default: undefined,
    }),
  ),
  url: t.Optional(t.String({ format: 'uri' })),
})

export const DocumentUpdatesSchema = t.Object({
  'documents[]': t.Optional(
    t.Array(t.File(), {
      description: 'You can add as many files as you want in documents[] parameter.',
    }),
  ),
  'schemes[]': t.Optional(
    t.String({
      description:
        'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
    }),
  ),
  'source-links[]': t.Optional(
    t.Array(LinkedSourceDocumentSchema, {
      description:
        'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
    }),
  ),
})

export const DocumentUploadRequestSchema = t.Object({
  documents: t.Optional(
    t.File({
      description:
        'Single file data. The name is plural to provide a consistent naming convention.',
    }),
  ),
  schemes: t.Optional(
    t.String({
      description:
        'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
    }),
  ),
  'source-link': t.Optional(LinkedSourceDocumentSchema),
})

export const EarningSchema = t.Object({
  amount: t.Optional(t.Number({ format: 'float' })),
  currency: t.Optional(t.String({ default: 'usd' })),
  due_date: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  status: t.Optional(t.UnionEnum(['paid', 'pending', 'failed'], { default: undefined })),
  words: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  words_approved: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  words_translated: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ProjectTQSSchema = t.Object({
  is_above_average: t.Optional(
    t.Boolean({
      description:
        'Is this score above or below the average among other vendors in the same project?',
    }),
  ),
  score: t.Optional(t.Number({ format: 'float' })),
  strings_edited: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The number of translated strings by this translator which was edited by a proofreader.',
    }),
  ),
  strings_translated: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of translated strings by this translator.',
    }),
  ),
})

export const EarningWithTQSSchema = t.Intersect([
  EarningSchema,
  ProjectTQSSchema,
  t.Object({ project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })) }),
])

export const EarningsSchema = t.Object({
  completed: t.Optional(t.Array(EarningWithTQSSchema)),
  ongoing: t.Optional(t.Array(EarningWithTQSSchema)),
  total: t.Optional(t.Number({ format: 'float' })),
})

export const EmailSchema = t.Object({ email: t.Optional(t.String()) })

export const FileNeedsVendorSchema = t.Object({
  fileId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  guid: t.Optional(t.String()),
  projectId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  reason: t.Optional(t.String()),
  targetLanguage: t.Optional(t.Array(t.String())),
  taskType: t.Optional(t.Array(t.String())),
})

export const SimpleModelSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const FilterContentsSchema = t.Object({
  budget_codes: t.Optional(t.Array(t.String())),
  categories: t.Optional(t.Array(t.String())),
  clients: t.Optional(t.Array(SimpleModelSchema)),
  documents: t.Optional(t.Array(SimpleModelSchema)),
  projects: t.Optional(t.Array(SimpleModelSchema)),
  severities: t.Optional(t.Array(t.String())),
  source_languages: t.Optional(t.Array(t.String())),
  subjects: t.Optional(t.Array(t.String())),
  target_languages: t.Optional(t.Array(t.String())),
  vendors: t.Optional(t.Array(SimpleModelSchema)),
})

export const FilterDatesSchema = t.Object({
  date_from: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  date_to: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
})

export const FilterVendorRequestSchema = t.Object({
  clients: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  communication_channel: t.Optional(t.Array(t.String())),
  corporate_ids_for_auth: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  corporates: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  country: t.Optional(t.Array(t.String())),
  created_at: t.Optional(t.String()),
  current_services: t.Optional(t.Array(t.String())),
  daily_proofreading_capacity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  daily_translation_capacity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  destination_languages: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  dtp_software: t.Optional(t.Array(t.String())),
  email_address: t.Optional(t.String()),
  experience: t.Optional(t.Array(t.String())),
  first_name: t.Optional(t.String()),
  id: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  is_certified_translator: t.Optional(t.Boolean()),
  is_sworn_translator: t.Optional(t.Boolean()),
  language_pairs: t.Optional(t.Array(t.Array(t.Integer({ maximum: 9007199254740991 })))),
  last_name: t.Optional(t.String()),
  last_online: t.Optional(t.String()),
  last_worked: t.Optional(t.String()),
  memoq: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  memsource: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  min_tqs: t.Optional(t.Number()),
  omegat: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  project_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  proofreader_experience: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  provides_creative_writing_service: t.Optional(t.Boolean()),
  provides_postedit_service: t.Optional(t.Boolean()),
  quote_file_subjects: t.Optional(t.Array(t.String())),
  reference: t.Optional(t.String()),
  sdl_trados: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  search: t.Optional(t.String()),
  skype_id: t.Optional(t.String()),
  smartcat: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  smartling: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  source_languages: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  specialization: t.Optional(t.Array(t.String())),
  status: t.Optional(t.Array(t.String())),
  subtitle_edit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  subtitle_workshop: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  translator_association: t.Optional(t.String()),
  transsuite_2000: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  user_working_timezone: t.Optional(t.Array(t.String())),
  vendor_profile_lsp: t.Optional(t.String()),
  vendor_tags: t.Optional(t.Array(t.String())),
  vendor_type: t.Optional(t.Array(t.String())),
  vendor_working_timezone: t.Optional(t.Array(t.String())),
  word_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  wordbee: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  wordfast: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  work_type: t.Optional(t.String()),
  work_with: t.Optional(t.String()),
  working_as: t.Optional(t.Array(t.String())),
  xbench: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  xtm: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const FormatsSchema = t.Object({
  documents: t.Optional(
    t.Object({
      extensions: t.Optional(t.Array(t.String())),
      mimes: t.Optional(t.Array(t.String())),
    }),
  ),
  glossaries: t.Optional(t.Object({ extensions: t.Optional(t.Array(t.String())) })),
  styleguides: t.Optional(t.Object({ extensions: t.Optional(t.Array(t.String())) })),
})

export const GetQuotesForDocumentsBodySchema = t.Object({
  files: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
})

export const GetQuotesForLanguagesBodySchema = t.Object({
  languages: t.Optional(t.Array(t.String())),
})

export const GlossarySchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  links: t.Optional(DocumentLinksSchema),
  name: t.Optional(t.String()),
  uploaded_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Unix epoch time' }),
  ),
})

export const GlossaryListSchema = t.Object({
  glossaries: t.Optional(t.Array(GlossarySchema)),
  meta: t.Optional(PagingMetaSchema),
})

export const GlossaryUploadRequestSchema = t.Object({
  glossaries: t.File({
    description:
      'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
  }),
})

export const InstantContentsTranslationResultSchema = t.Object({
  results: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'a map of source string > translated string.',
    }),
  ),
})

export const InstantFilesTranslationResultSchema = t.Object({
  results: t.Optional(
    t.Record(t.String(), t.String({ format: 'byte' }), {
      description: 'a map of source file name > base64-encoded translated file.',
    }),
  ),
})

export const InstantTranslationFilterSchema = t.Object({
  skipMt: t.Optional(t.Array(t.String())),
  skipPostEdit: t.Optional(t.Array(t.String())),
})

export const InstantTranslationRequestSchema = t.Object({
  contents: t.Optional(
    t.Array(t.String(), {
      description:
        'Simple list of strings to be translated. You can also choose to upload files instead of strings.',
    }),
  ),
  documents: t.Optional(
    t.Array(FileAsDataSchema, {
      description: 'You can add as many files as you want in documents parameter.',
    }),
  ),
  filters: t.Optional(InstantTranslationFilterSchema),
  meta: t.Optional(
    t.Object(
      {},
      {
        description:
          'Free-form meta data to attach to your instant translation request. This can be used in statistics and analytical dashboards.',
      },
    ),
  ),
})

export const InstantTranslationResultSchema = t.Union([
  InstantContentsTranslationResultSchema,
  InstantFilesTranslationResultSchema,
])

export const IntegrationsTokenSchema = t.Object({ token: t.Optional(t.String()) })

export const InvitedVendorSchema = t.Object({
  action: t.Optional(t.String({ description: 'Action to be taken' })),
  email_open_rate: t.Optional(t.Number({ description: 'Email opening rate of the vendor' })),
  is_entered: t.Optional(t.Boolean({ description: 'Did the vendor enter the given project' })),
  is_get_paid: t.Optional(t.Boolean({ description: 'Is vendor get ever paid?' })),
  is_worked: t.Optional(t.Boolean({ description: 'Did the vendor work on the given project' })),
  is_worked_in_any_project: t.Optional(
    t.Boolean({ description: 'Vendors working status in any project' }),
  ),
  last_project_date: t.Optional(t.Date({ description: 'Last project date' })),
  project_status_when_interacted: t.Optional(
    t.Number({ description: 'Project translation percentage when interacted with the vendor' }),
  ),
  registration_date: t.Optional(t.Date({ description: 'Registration date' })),
  responsiveness: t.Optional(t.Number({ description: 'Responsiveness of the vendor' })),
  user_id: t.Optional(t.Number({ format: 'int64', description: 'Id in the Users' })),
  vendor_id: t.Optional(t.Number({ format: 'int64', description: 'Id in the Vendors' })),
  vendor_name: t.Optional(t.String({ description: 'The name of the vendor' })),
  vendor_type: t.Optional(
    t.String({
      description: 'Type of the vendor in the given project namely translator or proofreader',
    }),
  ),
})

export const InvitedVendorsByLanguageSchema = t.Object({
  invited_vendors: t.Optional(
    t.Array(InvitedVendorSchema, { description: 'Invited vendors for this target language' }),
  ),
  target_language: t.Optional(
    t.String({ description: 'Target Language that the vendors invited for' }),
  ),
})

export const LanguageSchema = t.Object({
  code: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const LanguagePairsReportSchema = t.Object({
  meta: t.Optional(PagingMetaSchema),
  report: t.Optional(
    t.Array(
      t.Object({
        language_pair: t.Optional(
          t.Object({
            source_language: t.Optional(t.String()),
            target_language: t.Optional(t.String()),
          }),
        ),
        spending: t.Optional(t.Number({ format: 'float' })),
        word_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      }),
    ),
  ),
})

export const ListOrderTypeSchema = t.UnionEnum(['asc', 'desc'], { default: undefined })

export const LocationUpdateContentSchema = t.Object({
  lat: t.Number({ format: 'float', description: 'Latitude of location' }),
  lon: t.Number({ format: 'float', description: 'Longitude of location' }),
  timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MachineTranslatedStringsSchema = t.Object({
  cost: t.Optional(MonetarySchema),
  strings: t.Optional(t.Array(ClientStringWithTranslationsSchema)),
})

export const NewProjectSchema = t.Object({
  callback_url: t.Optional(
    t.String({
      description:
        "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
    }),
  ),
  coupon_code: t.Optional(t.String({ description: 'Coupon code to redeem' })),
  custom: t.Optional(
    t.Array(t.String(), {
      description:
        'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value.',
    }),
  ),
  'documents[]': t.Optional(
    t.File({
      description:
        'Optional. You can add as many files as you want in documents[] parameter. Or you add your documents later in separate calls.',
    }),
  ),
  'glossaries[]': t.Optional(
    t.File({ description: 'Optional. Only one glossary is supported at the moment.' }),
  ),
  source_language: t.Optional(t.String()),
  'styleguides[]': t.Optional(
    t.File({
      description:
        'Optional. You can add as many files as you want in styleguides[] parameter. Or you add your style guides later in separate calls.',
    }),
  ),
  'target_languages[]': t.Optional(t.Array(t.String())),
})

export const NewSalesActivitySchema = t.Object({
  subject: t.Optional(t.String()),
  timestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  type: t.Optional(t.String({ description: 'Activity Type' })),
})

export const NotificationSubscriptionSchema = t.Object({
  device: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  endpoint: t.Optional(t.String({ description: 'OneSignal calls this "player ID".' })),
  type: t.Optional(t.Literal('OneSignal', { default: 'OneSignal' })),
})

export const OperationStatusEnumSchema = t.UnionEnum(['success', 'error'], { default: 'success' })

export const OperationStatusSchema = t.Object({ status: t.Optional(OperationStatusEnumSchema) })

export const PackageStatusEnumSchema = t.UnionEnum(['started', 'packaging', 'completed'], {
  description:
    "The status of translation packaging. Possible values are 'started', 'packaging', 'completed'. When completed, you can make a /download call to download the last translation package.",
  default: undefined,
})

export const PackageStatusSchema = t.Object({ status: t.Optional(PackageStatusEnumSchema) })

export const PackageSchema = t.Intersect([
  PackageStatusSchema,
  t.Object({
    key: t.Optional(
      t.String({
        description:
          'This is the unique package tracking key. You can use this key to track the current progress of the translation packaging with /package/check call.',
      }),
    ),
  }),
])

export const PamMessageSchema = t.Object({
  message: t.Optional(t.String({ description: 'the message to be sent' })),
  recipients: t.Optional(
    t.Array(t.String(), { description: 'name of the recipients in the channel' }),
  ),
  slots: t.Optional(t.Array(t.String(), { description: 'contexts for next message' })),
  thread_id: t.Optional(t.String({ description: 'id of the thread' })),
  thread_key: t.Optional(t.String({ description: 'the key for thread_id default is project' })),
})

export const PasswordUpdateContentSchema = t.Object({
  password: t.Optional(t.String({ description: 'New Password' })),
})

export const PaymentInfoSchema = t.Object({
  billing: t.Optional(BillingAddressSchema),
  card: t.Optional(CreditCardSchema),
  cards: t.Optional(t.Array(CreditCardSchema)),
  corporate: t.Optional(
    t.Object({
      allow_api_invoicing: t.Optional(t.Boolean()),
      allow_payment_code: t.Optional(t.Boolean()),
      auto_charge: t.Optional(t.Boolean()),
      billing: t.Optional(BillingAddressSchema),
      card: t.Optional(CreditCardSchema),
      contact_email_address: t.Optional(t.String()),
      payment_code: t.Optional(t.String()),
    }),
  ),
  shared_card: t.Optional(CreditCardSchema),
})

export const PermissionSchema = t.String()

export const PermissionListSchema = t.Object({
  meta: t.Optional(PagingMetaSchema),
  permissions: t.Optional(t.Array(PermissionSchema)),
})

export const PopularLanguagePairsSchema = t.Object({
  pairs: t.Optional(t.Array(LanguagePairSchema)),
})

export const ProfilePictureUploadSchema = t.Object({
  profile_picture: t.File({
    description: 'Profile picture file contents. Accepted extensions are png, jpg.',
  }),
})

export const ProjectCompletionReportSchema = t.Object({
  admin_user_id: t.Optional(t.Number({ format: 'int64', description: "Assigned admin's user id" })),
  completion_report_data: t.Optional(t.Array(InvitedVendorsByLanguageSchema)),
  id: t.Optional(t.Number({ format: 'int64', description: 'internal id of the project' })),
  quote_id: t.Optional(t.Number({ format: 'int64', description: 'quote id of the project' })),
})

export const ProjectIdSchema = t.Object({
  'internal-id': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  'public-id': t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ProjectInSearchSchema = t.Intersect([
  ProjectSchema,
  t.Object({ search_result_reason: t.Optional(t.String()) }),
])

export const ProjectLaunchResponseEnumSchema = t.Literal('started')

export const ProjectLaunchResponseSchema = t.Object({
  status: t.Optional(ProjectLaunchResponseEnumSchema),
})

export const ProjectListSchema = t.Object({
  meta: t.Optional(PagingMetaSchema),
  projects: t.Optional(t.Array(ProjectSchema)),
})

export const ProjectPaymentSchema = t.Object({
  bin: t.Optional(
    t.String({
      description:
        'Last 4 digits of the credit card you are using one-time. This parameter is only required when stripe_token is provided.',
    }),
  ),
  budget_code: t.Optional(
    t.String({ description: 'Optional with corporate accounts. Not available for others.' }),
  ),
  card_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Optional. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin.',
    }),
  ),
  payment_code: t.Optional(
    t.String({ description: 'Optional. `corporate` payment method requires this.s' }),
  ),
  payment_method: t.Optional(
    t.UnionEnum(['corporate', 'client', 'app', 'credit', 'corporate_card'], {
      description:
        "Optional. Determines which method to use for payment. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin. `corporate` method follows corporate account policy automatically, either follows invoicing flow or automatically charges corporate's primary card.",
      default: undefined,
    }),
  ),
  stripe_token: t.Optional(
    t.String({
      description:
        'This is required if you are using a one-time credit card. This is the token generted from frontend via Stripe SDK. If you are using a one-time card with `stripe_token`, you must also provide `bin`, last 4 digits of the card.',
    }),
  ),
})

export const ProjectUpdateSchema = t.Object({
  callback_url: t.Optional(
    t.String({
      description:
        "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
    }),
  ),
  coupon_code: t.Optional(t.String({ description: 'Coupon code to redeem' })),
  custom: t.Optional(
    t.Array(t.String(), {
      description:
        'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
    }),
  ),
  source_language: t.Optional(t.String()),
  'target_languages[]': t.Optional(t.Array(t.String())),
})

export const QaEntrySchema = t.Object({
  category: t.Optional(t.String()),
  comment: t.Optional(t.String()),
  docId: t.Optional(t.String()),
  editorLink: t.Optional(t.String()),
  end: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  inSource: t.Optional(t.Boolean()),
  isCurrent: t.Optional(t.Boolean()),
  module: t.Optional(t.String()),
  projectId: t.Optional(SimpleModelSchema),
  severity: t.Optional(t.String()),
  source: t.Optional(t.String()),
  sourceLanguage: t.Optional(SimpleModelSchema),
  start: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  state: t.Optional(t.String()),
  targetLanguage: t.Optional(SimpleModelSchema),
  translation: t.Optional(t.String()),
  uniqueKey: t.Optional(t.String()),
  vendor: t.Optional(SimpleModelSchema),
})

export const QaFilterSchema = t.Object({
  budget_codes: t.Optional(t.Array(t.String())),
  categories: t.Optional(t.Array(t.String())),
  clients: t.Optional(t.Array(t.Number({ format: 'int64' }))),
  date_from: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  date_to: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  documents: t.Optional(t.Array(t.Number({ format: 'int64' }))),
  projects: t.Optional(t.Array(t.Number({ format: 'int64' }))),
  severities: t.Optional(t.Array(t.String())),
  source_languages: t.Optional(t.Array(t.String())),
  subjects: t.Optional(t.Array(t.String())),
  target_languages: t.Optional(t.Array(t.String())),
  vendors: t.Optional(t.Array(t.Number({ format: 'int64' }))),
})

export const QaWarningsSchema = t.Object({ report: t.Optional(t.Array(QaEntrySchema)) })

export const RegeneratePreviewResponseSchema = t.Object({
  link: t.Optional(HrefSchema),
  source: t.Optional(t.String()),
})

export const ReportContentSchema = t.Object({
  activity_type: t.Optional(t.String({ description: 'Activity Type' })),
  message: t.Optional(t.String({ description: 'Report Message' })),
})

export const ReportFilterSchema = t.Object({
  budget_code: t.Optional(
    t.String({ description: 'budget code filter. valid for corporate accounts only.' }),
  ),
  date_from: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  date_to: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  source_languages: t.Optional(
    t.Array(t.String(), { description: 'List of source language codes.' }),
  ),
  target_languages: t.Optional(
    t.Array(t.String(), { description: 'List of target language codes.' }),
  ),
  users: t.Optional(
    t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'List of corporate user IDs. Valid for corporate accounts only.',
    }),
  ),
})

export const ResponsivitySchema = t.Object({
  invited: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  month: t.Optional(t.String()),
  notEntered: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  onlyEntered: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  score: t.Optional(t.Number({ format: 'float' })),
  week: t.Optional(t.String()),
  worked: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ResponsivityListSchema = t.Object({
  links: t.Optional(LinksMetaSchema),
  responsivity: t.Optional(t.Array(ResponsivitySchema)),
})

export const SalesActivitySchema = t.Object({
  body: t.Optional(t.String()),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'timestamp' }),
  ),
  created_by: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const SalesActivitiesSchema = t.Object({
  activities: t.Optional(t.Array(SalesActivitySchema)),
})

export const SalesActivityTypeSchema = t.UnionEnum(['EMAIL', 'NOTE', 'INCOMING_EMAIL', 'TASK'], {
  default: undefined,
})

export const StringTranslationStateSchema = t.UnionEnum(['Approved', 'Translated'], {
  default: undefined,
})

export const StringInSearchSchema = t.Object({
  file_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  internal_project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  last_updated: t.Optional(
    t.Date({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    }),
  ),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  search_score: t.Optional(t.Number({ format: 'float' })),
  source: t.Optional(t.String()),
  status: t.Optional(StringTranslationStateSchema),
  string_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  target: t.Optional(t.String()),
  targets: t.Optional(t.Array(t.String())),
  tm_name: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(['LOCAL_PROJECT', 'IMPORTED_TM'], {
      description:
        'String search result typ from ZNT. Options are LOCAL_PROJECT, IMPORTED_TM. Imported TM results should probably not be visible to end users.',
      default: undefined,
    }),
  ),
})

export const SearchEverywhereResultSchema = t.Object({
  meta: t.Optional(PagingMetaSchema),
  result: t.Optional(
    t.Object({
      documents: t.Optional(t.Array(DocumentInSearchSchema)),
      projects: t.Optional(t.Array(ProjectInSearchSchema)),
      strings: t.Optional(t.Array(StringInSearchSchema)),
    }),
  ),
})

export const SingleStringSchema = t.Object({
  content: t.Optional(t.String({ description: 'source string content' })),
  file_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  id: t.Optional(t.String()),
})

export const VendorEarningStatsSchema = t.Object({
  total: t.Optional(
    t.Number({
      format: 'float',
      description: 'total amount of USD that this user has earned in the platform so far.',
    }),
  ),
})

export const VendorProjectStatsSchema = t.Object({
  invited: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'total number of projects that this user was invited to. TODO this key is to replace "total" key due to naming ambiguity.',
    }),
  ),
  total: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'total number of projects that this user was invited to.',
    }),
  ),
  worked: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'total number of projects that this user actually worked on.',
    }),
  ),
})

export const VendorWordStatsSchema = t.Object({
  approved: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'total number of words that this user has approved so far.',
    }),
  ),
  translated: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'total number of words that this user has translated so far.',
    }),
  ),
})

export const VendorStatsSchema = t.Object({
  earnings: t.Optional(VendorEarningStatsSchema),
  projects: t.Optional(VendorProjectStatsSchema),
  words: t.Optional(VendorWordStatsSchema),
})

export const StatsSchema = t.Object({
  client: t.Optional(ClientStatsSchema),
  vendor: t.Optional(VendorStatsSchema),
})

export const StringTranslationSchema = t.Object({
  content: t.Optional(t.String({ description: 'source string content' })),
  id: t.Optional(t.String()),
  state: t.Optional(StringTranslationStateSchema),
})

export const StringWithTranslationsSchema = t.Intersect([
  SingleStringSchema,
  t.Object({ translations: t.Optional(t.Record(t.String(), StringTranslationSchema)) }),
])

export const StringListSchema = t.Object({
  meta: t.Optional(PagingMetaSchema),
  translations: t.Optional(t.Array(StringWithTranslationsSchema)),
})

export const StyleGuideSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  links: t.Optional(DocumentLinksSchema),
  name: t.Optional(t.String()),
  uploaded_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Unix epoch time' }),
  ),
})

export const StyleGuideListSchema = t.Object({
  meta: t.Optional(PagingMetaSchema),
  styleguides: t.Optional(t.Array(StyleGuideSchema)),
})

export const StyleGuideUploadRequestSchema = t.Object({
  styleguides: t.File({
    description:
      'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
  }),
})

export const SurveyAnswerSchema = t.Object({
  answer: t.Optional(t.String()),
  project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  question_answer_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  question_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SurveyAnswersSchema = t.Object({ answers: t.Optional(t.Array(SurveyAnswerSchema)) })

export const SurveyQuestionSchema = t.Object({
  answers: t.Optional(t.Array(SimpleModelSchema)),
  question: t.Optional(
    t.Object({
      enabled: t.Optional(t.Boolean()),
      format: t.Optional(t.String()),
      id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      question: t.Optional(t.String()),
      text: t.Optional(t.String()),
    }),
  ),
  question_answers: t.Optional(t.Array(SimpleModelSchema)),
})

export const SurveyQuestionsSchema = t.Array(SurveyQuestionSchema)

export const SuspendUserRequestSchema = t.Object({
  reason: t.Optional(t.String({ description: 'Suspension reason for vendor' })),
})

export const TokenSchema = t.Object({
  access_token: t.Optional(t.String()),
  expires_in: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  refresh_token: t.Optional(t.String()),
  scope: t.Optional(t.String()),
  token_type: t.Optional(t.String()),
  user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const TokenErrorSchema = t.Intersect([
  ErrorSchema,
  t.Object({
    account_status: t.Optional(
      t.UnionEnum(
        [
          'registered',
          'email_confirmed',
          'deleted',
          'suspended',
          'rejected',
          'approved',
          'resume',
          'webinar',
          'course',
        ],
        { default: undefined },
      ),
    ),
  }),
])

export const TokenRequestSchema = t.Object({
  grant_type: t.String({
    description:
      "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
  }),
  password: t.Optional(
    t.String({ description: 'MW Account password (to be used in password grant type)' }),
  ),
  refresh_token: t.Optional(
    t.String({ description: 'Refresh token value for refresh token flow.' }),
  ),
  scope: t.String({ description: "Authorization scope. Use 'privileged' for private endpoints." }),
  user_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Value for user_id grant type flow.',
    }),
  ),
  username: t.Optional(
    t.String({ description: 'MW Account email (to be used in password grant type)' }),
  ),
})

export const TranslationMemoryUnitSchema = t.Object({
  sourceLanguage: t.Optional(t.String()),
  sourceText: t.Optional(t.String()),
  targetLanguage: t.Optional(t.String()),
  targetText: t.Optional(t.String()),
})

export const UpdatePaymentInfoSchema = t.Intersect([
  AddressSchema,
  t.Object({
    bin: t.Optional(t.String()),
    save_as_corporate_primary: t.Optional(t.Boolean()),
    share_with_corporate_users: t.Optional(t.Boolean()),
    stripeToken: t.Optional(t.String()),
  }),
])

export const UseAsDraftPayloadSchema = t.Object({
  fromFileId: t.Optional(t.Number()),
  fromManualTranslationFileId: t.Optional(t.Number()),
  toManualTranslationFileId: t.Optional(t.Number()),
})

export const UseAsRegularPayloadSchema = t.Object({
  allowOriginalFilePreview: t.Optional(t.Boolean()),
  allowReviewInManualEditor: t.Optional(t.Boolean()),
  disableInvitations: t.Optional(t.Boolean()),
  fromManualTranslationFileId: t.Optional(t.Number()),
  hideNumbers: t.Optional(t.Boolean()),
  recreate: t.Optional(t.Boolean()),
})

export const UserGroupListSchema = t.Object({
  meta: t.Optional(PagingMetaSchema),
  user_groups: t.Optional(t.Array(UserGroupSchema)),
})

export const UserListSchema = t.Object({
  meta: t.Optional(PagingMetaSchema),
  users: t.Optional(t.Array(UserSchema)),
})

export const UserUpdateContentSchema = t.Intersect([
  AddressSchema,
  t.Object({
    birthday: t.Optional(t.Date()),
    email: t.Optional(t.String({ description: 'Optional. User e-mail.' })),
    first_name: t.Optional(t.String({ description: 'Optional. User first name.' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Optional. ID of the user being updated.',
      }),
    ),
    last_name: t.Optional(t.String({ description: 'Optional. User last name.' })),
    notifications: t.Optional(
      t.Object(
        {
          phone_number: t.Optional(t.String({ description: 'User phone number' })),
          sms_enabled: t.Optional(t.Boolean({ description: 'User sms notification setting' })),
        },
        { description: 'Notification settings' },
      ),
    ),
    notify: t.Optional(
      t.Boolean({
        description:
          'Notify new user account creation with login information and MotaWord introduction.',
      }),
    ),
    paypal_email: t.Optional(t.String({ description: 'Optional. Vendor paypal e-mail' })),
    require_1099: t.Optional(
      t.Boolean({
        description: 'Optional. Whether this vendor requires 1099 form in US for their earnings.',
      }),
    ),
    user_groups: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'A list of user group IDs',
      }),
    ),
  }),
])

export const UsersReportSchema = t.Object({
  meta: t.Optional(PagingMetaSchema),
  report: t.Optional(
    t.Array(
      t.Object({
        currency: t.Optional(t.String()),
        spending: t.Optional(t.Number({ format: 'float' })),
        user: t.Optional(UserSchema),
        word_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      }),
    ),
  ),
})

export const VendorWithNeedsSchema = t.Object({
  matchedNeeds: t.Optional(t.Array(FileNeedsVendorSchema)),
  userId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const VendorInvitationListSchema = t.Object({
  vendors: t.Optional(t.Array(VendorWithNeedsSchema)),
})

export const VendorTagSchema = t.Object({
  color: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const WebhookSchema = t.Object({
  callback_url: t.Optional(
    t.String({
      description:
        "Webhook URL. We will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
    }),
  ),
})
