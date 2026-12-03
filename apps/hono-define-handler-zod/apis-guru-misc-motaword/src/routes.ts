import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountGlossaryUploadRequestSchema = z.object({
  glossary: z
    .file()
    .meta({ description: 'Glossary file. Currently supported formats: .xlsx, .tbx' }),
})

export type AccountGlossaryUploadRequest = z.infer<typeof AccountGlossaryUploadRequestSchema>

export const AccountStyleGuideUploadRequestSchema = z.object({
  styleguide: z
    .file()
    .meta({ description: 'Style guide file. Currently supported formats: .pdf, .docx, .txt' }),
})

export type AccountStyleGuideUploadRequest = z.infer<typeof AccountStyleGuideUploadRequestSchema>

export const ActiveWidgetSchema = z.object({
  allow_hash_in_url: z
    .boolean()
    .meta({
      description:
        'When true, hash params are included in filenames. When false, params are ignored.',
    })
    .exactOptional(),
  allow_query_in_url: z
    .boolean()
    .meta({
      description:
        'When true, query params are included in filenames. When false, params are ignored.',
    })
    .exactOptional(),
  auto_detect_source_language: z
    .boolean()
    .meta({
      description:
        'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  elements: z
    .string()
    .meta({ description: 'Continuous project exclusive elements and rules' })
    .exactOptional(),
  follow_user: z
    .boolean()
    .meta({
      description:
        'Specify whether we should follow the user around in your website and automatically translate pages.',
    })
    .exactOptional(),
  force_cache_refresh_interval: z
    .boolean()
    .meta({
      description:
        'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
    })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  language_mappings: z
    .string()
    .meta({ description: 'Continuous project language mappings' })
    .exactOptional(),
  live: z
    .boolean()
    .meta({
      description:
        'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
    })
    .exactOptional(),
  modify_links: z
    .boolean()
    .meta({
      description:
        'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
    })
    .exactOptional(),
  name: z.string().exactOptional(),
  optimize_per_page: z
    .boolean()
    .meta({
      description:
        'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
    })
    .exactOptional(),
  pages: z.string().meta({ description: 'Continuous project page rules' }).exactOptional(),
  path_regex: z
    .string()
    .meta({ description: 'Custom regex for path-type URL mode.' })
    .exactOptional(),
  position: z
    .string()
    .meta({ description: 'Options are "bottom-left", "bottom-right", "in-place"' })
    .exactOptional(),
  query_name: z
    .string()
    .default('locale')
    .meta({
      description: "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
    })
    .exactOptional(),
  reboot_on_url_change: z
    .boolean()
    .meta({ description: 'When true, Active ecosystem reboots itself when url changes.' })
    .exactOptional(),
  restricted_domains: z
    .string()
    .meta({
      description:
        "JSON string for a list of domains that this widget's API interactions are limited to.",
    })
    .exactOptional(),
  sections: z.string().meta({ description: 'Continuous project section rules' }).exactOptional(),
  test_mode: z
    .boolean()
    .meta({
      description:
        'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
    })
    .exactOptional(),
  theme: z
    .string()
    .meta({ description: '\\"light\\", \\"dark\\" OR custom JSON.' })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description: 'Token that you should use when you are using this widget on your website.',
    })
    .exactOptional(),
  url_change_mode: z
    .string()
    .meta({
      description:
        "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
    })
    .exactOptional(),
  url_mode: z
    .string()
    .meta({
      description:
        "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
    })
    .exactOptional(),
  use_cache: z
    .boolean()
    .meta({
      description:
        'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
    })
    .exactOptional(),
  use_dummy_translations: z
    .boolean()
    .meta({
      description:
        'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
    })
    .exactOptional(),
  variables: z
    .string()
    .meta({ description: 'Continuous project variable definitions' })
    .exactOptional(),
})

export type ActiveWidget = z.infer<typeof ActiveWidgetSchema>

export const HrefSchema = z.object({ href: z.string().exactOptional() })

export type Href = z.infer<typeof HrefSchema>

export const LinksMetaSchema = z.object({ self: HrefSchema.exactOptional() })

export type LinksMeta = z.infer<typeof LinksMetaSchema>

export const PagingLinksMetaSchema = z.intersection(
  LinksMetaSchema,
  z.object({ next: z.string().exactOptional(), previous: z.string().exactOptional() }),
)

export type PagingLinksMeta = z.infer<typeof PagingLinksMetaSchema>

export const PagingMetaSchema = z.object({
  paging: z
    .object({
      count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      links: PagingLinksMetaSchema.exactOptional(),
      page: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(1n)
        .exactOptional(),
      per_page: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(10n)
        .exactOptional(),
      total_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
})

export type PagingMeta = z.infer<typeof PagingMetaSchema>

export const ActiveWidgetListSchema = z.object({
  meta: PagingMetaSchema.exactOptional(),
  widgets: z.array(ActiveWidgetSchema).exactOptional(),
})

export type ActiveWidgetList = z.infer<typeof ActiveWidgetListSchema>

export const ActivityLinksSchema = z.intersection(
  LinksMetaSchema,
  z.object({ comments: HrefSchema.exactOptional(), project: HrefSchema.exactOptional() }),
)

export type ActivityLinks = z.infer<typeof ActivityLinksSchema>

export const ActivitySchema = z.object({
  activity_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix epoch time' })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  links: ActivityLinksSchema.exactOptional(),
  source_text: z.string().meta({ description: 'Source text' }).exactOptional(),
  target_text: z
    .string()
    .meta({
      description:
        'Target text of the activity, which is actually the translation of the source text.',
    })
    .exactOptional(),
  translator: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unique identifier of the translator/proofreader of this activity.' })
    .exactOptional(),
  type: z
    .enum(['translated', 'proofread'])
    .meta({
      description: "Currently there are two available activity types; 'translated', 'proofread'.",
    })
    .exactOptional(),
})

export type Activity = z.infer<typeof ActivitySchema>

export const ActivityListSchema = z.object({
  activities: z.array(ActivitySchema).exactOptional(),
  meta: PagingMetaSchema.exactOptional(),
})

export type ActivityList = z.infer<typeof ActivityListSchema>

export const FileAsDataSchema = z.object({
  data: z.string().meta({ description: 'Base64 encoded contents of your file.' }).exactOptional(),
  name: z.string().meta({ description: 'Name of your file' }).exactOptional(),
})

export type FileAsData = z.infer<typeof FileAsDataSchema>

export const AddOrUpdateDocumentRequestSchema = z.object({
  document: FileAsDataSchema.exactOptional(),
})

export type AddOrUpdateDocumentRequest = z.infer<typeof AddOrUpdateDocumentRequestSchema>

export const AddressSchema = z.object({
  city: z.string().exactOptional(),
  country: z.string().exactOptional(),
  phone: z.string().exactOptional(),
  state: z.string().exactOptional(),
  street: z.string().exactOptional(),
  zip: z.string().exactOptional(),
})

export type Address = z.infer<typeof AddressSchema>

export const AnalyticsCollectionSchema = z.object({
  anonymousId: z.string().exactOptional(),
  properties: z.record(z.string(), z.string()).exactOptional(),
  sessionId: z.string().exactOptional(),
  type: z.string().exactOptional(),
  userId: z.string().exactOptional(),
})

export type AnalyticsCollection = z.infer<typeof AnalyticsCollectionSchema>

export const AnalyticsTokenSchema = z.object({ jwt: z.string().exactOptional() })

export type AnalyticsToken = z.infer<typeof AnalyticsTokenSchema>

export const AsyncOperationStatusEnumSchema = z
  .enum(['sent', 'started', 'completed', 'failed'])
  .default('sent')

export type AsyncOperationStatusEnum = z.infer<typeof AsyncOperationStatusEnumSchema>

export const AsyncOperationStatusSchema = z.object({
  duration: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'operation duration in milliseconds' })
    .exactOptional(),
  key: z.string().exactOptional(),
  message: z.object({}).exactOptional(),
  status: AsyncOperationStatusEnumSchema.exactOptional(),
})

export type AsyncOperationStatus = z.infer<typeof AsyncOperationStatusSchema>

export const AvailableVendorsFilterSchema = z.object({
  corporateId: z
    .number()
    .meta({ description: 'Corporate account ID to filter for vendor authorization' })
    .exactOptional(),
  manualWorkPermission: z
    .boolean()
    .meta({ description: 'Filter vendors for manual work permission' })
    .exactOptional(),
  sourceLanguage: z.string().meta({ description: 'Source language code' }).exactOptional(),
  targetLanguages: z
    .array(z.string())
    .meta({ description: 'List of target language codes.' })
    .exactOptional(),
  types: z
    .array(z.enum(['translator', 'proofreader', 'both']))
    .meta({ description: 'List of vendor types' })
    .exactOptional(),
})

export type AvailableVendorsFilter = z.infer<typeof AvailableVendorsFilterSchema>

export const BillingAddressSchema = z.intersection(
  AddressSchema,
  z.object({
    name: z
      .string()
      .default('')
      .meta({ description: 'addressing name, such as company name. used in billing address.' })
      .exactOptional(),
  }),
)

export type BillingAddress = z.infer<typeof BillingAddressSchema>

export const BlogArticleLinksSchema = z.intersection(
  LinksMetaSchema,
  z.object({
    android: HrefSchema.exactOptional(),
    header_image: HrefSchema.exactOptional(),
    ios: HrefSchema.exactOptional(),
    web: HrefSchema.exactOptional(),
  }),
)

export type BlogArticleLinks = z.infer<typeof BlogArticleLinksSchema>

export const BlogArticleSchema = z.object({
  announcement_type: z.enum(['article', 'case', 'famous-translators', 'sales']).exactOptional(),
  author: z.string().exactOptional(),
  content: z.string().meta({ description: 'Article content' }).exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  excerpt: z.string().meta({ description: 'Article excerpt' }).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  language: z.string().meta({ description: 'language code' }).exactOptional(),
  links: BlogArticleLinksSchema.exactOptional(),
  slug: z.string().exactOptional(),
  title: z.string().exactOptional(),
  topic: z.string().exactOptional(),
})

export type BlogArticle = z.infer<typeof BlogArticleSchema>

export const BlogArticleListSchema = z.object({
  articles: z.array(BlogArticleSchema).exactOptional(),
  meta: PagingMetaSchema.exactOptional(),
})

export type BlogArticleList = z.infer<typeof BlogArticleListSchema>

export const CMSchema = z.object({
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type CM = z.infer<typeof CMSchema>

export const LanguageScoreSchema = z.float32()

export type LanguageScore = z.infer<typeof LanguageScoreSchema>

export const LanguagePairSchema = z.object({
  source_language: z.string().exactOptional(),
  target_language: z.string().exactOptional(),
})

export type LanguagePair = z.infer<typeof LanguagePairSchema>

export const UserLinksSchema = z.intersection(
  LinksMetaSchema,
  z.object({
    login_as: HrefSchema.meta({ description: 'Exculusive users only' }).exactOptional(),
    projects: HrefSchema.meta({ description: 'client users only' }).exactOptional(),
    responsivity: HrefSchema.meta({ description: 'vendor users only' }).exactOptional(),
    stats: HrefSchema.exactOptional(),
  }),
)

export type UserLinks = z.infer<typeof UserLinksSchema>

export const SocialMediaSchema = z.object({
  facebook_url: z.string().exactOptional(),
  linkedIn_url: z.string().exactOptional(),
  twitter_url: z.string().exactOptional(),
})

export type SocialMedia = z.infer<typeof SocialMediaSchema>

export const UserGroupSchema = z.object({
  corporate_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  permissions: z.array(z.string()).exactOptional(),
})

export type UserGroup = z.infer<typeof UserGroupSchema>

export const ProfileSurveySchema = z.object({
  current_services: z.string().exactOptional(),
  daily_proofreading_capacity: z.string().exactOptional(),
  daily_translation_capacity: z.string().exactOptional(),
  dtp_software: z.string().exactOptional(),
  experience: z.string().exactOptional(),
  is_certified_translator: z.string().exactOptional(),
  is_sworn_translator: z.string().exactOptional(),
  memoq: z.string().exactOptional(),
  memsource: z.string().exactOptional(),
  omegat: z.string().exactOptional(),
  proofreader_experience: z.string().exactOptional(),
  provides_creative_writing_service: z.string().exactOptional(),
  provides_postedit_service: z.string().exactOptional(),
  reference: z.string().exactOptional(),
  sdl_trados: z.string().exactOptional(),
  skype_id: z.string().exactOptional(),
  smartcat: z.string().exactOptional(),
  smartling: z.string().exactOptional(),
  software: z.string().exactOptional(),
  specialization: z.string().exactOptional(),
  subtitle_edit: z.string().exactOptional(),
  subtitle_workshop: z.string().exactOptional(),
  translator_association: z.string().exactOptional(),
  transsuite_2000: z.string().exactOptional(),
  vendor_profile_lsp: z.string().exactOptional(),
  wordbee: z.string().exactOptional(),
  wordfast: z.string().exactOptional(),
  work_type: z.string().exactOptional(),
  work_with: z.string().exactOptional(),
  working_as: z.string().exactOptional(),
  working_timezone: z.string().exactOptional(),
  xbench: z.string().exactOptional(),
  xtm: z.string().exactOptional(),
})

export type ProfileSurvey = z.infer<typeof ProfileSurveySchema>

export const TagSchema = z.string()

export type Tag = z.infer<typeof TagSchema>

export const UserSchema = z.object({
  billing: BillingAddressSchema.exactOptional(),
  birthday: z.iso.date().exactOptional(),
  can_work_manual_files: z
    .boolean()
    .meta({ description: '\\@deprecated. use `vendor` key', deprecated: true })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: '\\@deprecated. use mailing or billing key.', deprecated: true })
    .exactOptional(),
  client: z
    .object({
      corporate: z
        .object({
          email: z.string().exactOptional(),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          logo: z.string().exactOptional(),
          name: z.string().exactOptional(),
          phone_number: z.string().exactOptional(),
        })
        .exactOptional(),
      nps: z.float32().exactOptional(),
      subjects: z
        .record(
          z.string(),
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .exactOptional(),
    })
    .exactOptional(),
  corporate_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  country: z
    .string()
    .meta({ description: '\\@deprecated. use mailing or billing key.', deprecated: true })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix epoch time' })
    .exactOptional(),
  do_not_contact: z.boolean().exactOptional(),
  email: z.string().exactOptional(),
  first_name: z.string().exactOptional(),
  has_pwd: z.boolean().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  is_client: z.boolean().exactOptional(),
  is_developer: z.boolean().exactOptional(),
  is_proofreader: z
    .boolean()
    .meta({ description: '\\@deprecated. use `vendor` key', deprecated: true })
    .exactOptional(),
  is_prospect: z.boolean().exactOptional(),
  is_sales_person: z.boolean().exactOptional(),
  is_vendor: z.boolean().exactOptional(),
  language_pairs: z
    .array(LanguagePairSchema)
    .meta({ description: '\\@deprecated. use `vendor` key', deprecated: true })
    .exactOptional(),
  last_name: z.string().exactOptional(),
  last_seen_online_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix epoch time' })
    .exactOptional(),
  links: UserLinksSchema.exactOptional(),
  locale: z.string().meta({ description: 'User Locale' }).exactOptional(),
  mailing: AddressSchema.exactOptional(),
  name: z.string().exactOptional(),
  native_language: z
    .string()
    .meta({ description: '\\@deprecated. Native language of user', deprecated: true })
    .exactOptional(),
  nps: z
    .float32()
    .meta({
      description: '\\@deprecated. use /stats endpoint for the current nps value.',
      deprecated: true,
    })
    .exactOptional(),
  phone_number: z.string().exactOptional(),
  profile_picture_path: z.string().exactOptional(),
  social_media: SocialMediaSchema.exactOptional(),
  state: z
    .string()
    .meta({ description: '\\@deprecated. use mailing or billing key.', deprecated: true })
    .exactOptional(),
  status: z.string().exactOptional(),
  street: z
    .string()
    .meta({ description: '\\@deprecated. use mailing or billing key.', deprecated: true })
    .exactOptional(),
  timezone: z.string().exactOptional(),
  tms_user_name: z
    .string()
    .meta({ description: '\\@deprecated. use `vendor` key', deprecated: true })
    .exactOptional(),
  user_groups: z.array(UserGroupSchema).exactOptional(),
  vendor: z
    .object({
      can_work_manual_files: z.boolean().exactOptional(),
      email_open_rate: z.float32().exactOptional(),
      is_frozen: z.boolean().exactOptional(),
      is_proofreader: z.boolean().exactOptional(),
      language_pairs: z.array(LanguagePairSchema).exactOptional(),
      native_language: z.string().meta({ description: 'Native language of user' }).exactOptional(),
      pam_tqs: z.float32().exactOptional(),
      paypal_email: z.string().exactOptional(),
      profile_survey: ProfileSurveySchema.meta({
        description: 'Vendor Profile Survey answers',
      }).exactOptional(),
      require_1099: z.boolean().exactOptional(),
      tags: z.array(TagSchema).exactOptional(),
      tms_user_name: z.string().exactOptional(),
      vendor_type: z.string().exactOptional(),
    })
    .exactOptional(),
  zip_code: z
    .string()
    .meta({
      description: '\\@deprecated. use mailing or billing key. new key name is "zip".',
      deprecated: true,
    })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const ErrorSchema = z.object({
  code: z.string().exactOptional(),
  help: z.string().exactOptional(),
  http_code: z.int32().exactOptional(),
  message: z.string().exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ProjectLinksSchema = z.intersection(
  LinksMetaSchema,
  z.object({
    documents: HrefSchema.exactOptional(),
    glossaries: HrefSchema.exactOptional(),
    payment: HrefSchema.exactOptional(),
    'quote-pdf': HrefSchema.exactOptional(),
    styleguides: HrefSchema.exactOptional(),
  }),
)

export type ProjectLinks = z.infer<typeof ProjectLinksSchema>

export const VendorProjectPairSchema = z.object({
  currency: z.string().default('usd').exactOptional(),
  is_proofreader: z
    .boolean()
    .meta({ description: 'Indicates if the vendor be able to proofred this pair' })
    .exactOptional(),
  proofreader: UserSchema.exactOptional(),
  proofreading_rate: z.float32().exactOptional(),
  source_language: z.string().meta({ description: 'Source language code' }).exactOptional(),
  target_language: z.string().meta({ description: 'Target language code' }).exactOptional(),
  translation_rate: z.float32().exactOptional(),
})

export type VendorProjectPair = z.infer<typeof VendorProjectPairSchema>

export const VendorProjectRoleSchema = z
  .enum(['translator', 'proofreader', 'both'])
  .meta({
    description:
      "Currently authed vendor's role in this project. If vendor has already joined, this contains the role they joined the project with. If not joined yet, this is the role that they can join the project with.",
  })

export type VendorProjectRole = z.infer<typeof VendorProjectRoleSchema>

export const ProjectSourceSchema = z.enum(['api', 'web'])

export type ProjectSource = z.infer<typeof ProjectSourceSchema>

export const ProjectStatusSchema = z.enum([
  'pending',
  'started',
  'completed',
  'translated',
  'proofread',
])

export type ProjectStatus = z.infer<typeof ProjectStatusSchema>

export const ProjectSchema = z.object({
  average_scores: z.record(z.string(), LanguageScoreSchema).exactOptional(),
  budget_code: z.string().exactOptional(),
  callback_url: z
    .string()
    .meta({ description: 'Callback URL to notify when project status changed.' })
    .exactOptional(),
  can_pam_manage: z.boolean().exactOptional(),
  client: UserSchema.meta({
    description:
      'User entity for Client. This is only given when project is requested with detailed=true',
  }).exactOptional(),
  cm_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: "Assigned admin's id" })
    .exactOptional(),
  completed_on: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  continuous_project_type: z.string().exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix epoch time' })
    .exactOptional(),
  custom: z
    .object({})
    .meta({ description: 'Custom data provided while creating a new project.' })
    .exactOptional(),
  delivery_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix epoch time' })
    .exactOptional(),
  errors: z
    .array(ErrorSchema)
    .meta({
      description:
        'A list of errors. Visible when creating a project and uploading your documents at the same time, in case of multiple errors.',
    })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  is_api_project: z.boolean().exactOptional(),
  is_certified: z.boolean().exactOptional(),
  is_continuous: z.boolean().exactOptional(),
  is_manual: z.boolean().exactOptional(),
  links: ProjectLinksSchema.exactOptional(),
  pairs: z
    .array(VendorProjectPairSchema)
    .meta({
      description:
        "Currently authed vendor's available working language pairs in this project. Includes rates per language pair. Includes complex pair logic such as bilingualism, project reverse pair enforcement etc.",
    })
    .exactOptional(),
  pivoted_projects: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({ description: 'Quote IDs of pivots' })
    .exactOptional(),
  price: z
    .object({
      amount: z.float32().exactOptional(),
      base_amount: z.float32().exactOptional(),
      base_currency: z.string().default('usd').exactOptional(),
      currency: z.string().default('usd').exactOptional(),
      usd_amount: z
        .float32()
        .meta({
          description:
            'USD is our base pricing currency. If `currency` is different, this will help.',
        })
        .exactOptional(),
    })
    .exactOptional(),
  price_without_discount: z
    .object({
      amount: z.float32().exactOptional(),
      base_amount: z.float32().exactOptional(),
      base_currency: z.string().default('usd').exactOptional(),
      currency: z.string().default('usd').exactOptional(),
      usd_amount: z
        .float32()
        .meta({
          description:
            'USD is our base pricing currency. If `currency` is different, this will help.',
        })
        .exactOptional(),
    })
    .exactOptional(),
  role: VendorProjectRoleSchema.exactOptional(),
  should_send_client_survey: z.boolean().exactOptional(),
  source: ProjectSourceSchema.meta({
    description:
      'The source platform where this project was first created. Current options are "api", "web".',
  }).exactOptional(),
  source_language: z.string().exactOptional(),
  status: ProjectStatusSchema.exactOptional(),
  subjects: z.array(z.string()).exactOptional(),
  target_languages: z.array(z.string()).exactOptional(),
  tms_name: z
    .string()
    .meta({ description: 'TMS project name for this MW project. Requires privileged scope.' })
    .exactOptional(),
  valid_until: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix epoch time. Available only if status is `pending`.' })
    .exactOptional(),
  vendor_word_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  word_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  word_count_analysis: z
    .object({
      base: z.number().exactOptional(),
      duplicate: z.number().exactOptional(),
      exclusion: z.number().exactOptional(),
      final: z.number().exactOptional(),
      tm: z.number().exactOptional(),
    })
    .exactOptional(),
})

export type Project = z.infer<typeof ProjectSchema>

export const CallbackResultSchema = z.object({
  data: ProjectSchema.exactOptional(),
  result: z
    .string()
    .meta({ description: 'Callback response returned from `url`.' })
    .exactOptional(),
  type: ProjectStatusSchema.exactOptional(),
  url: z.string().meta({ description: 'The URL that received the callback.' }).exactOptional(),
})

export type CallbackResult = z.infer<typeof CallbackResultSchema>

export const CancelProjectRequestSchema = z.object({
  reason: z.string().meta({ description: 'Cancellation reason' }).exactOptional(),
})

export type CancelProjectRequest = z.infer<typeof CancelProjectRequestSchema>

export const ProofreaderWithLanguageSchema = z.object({
  full_name: z.string().meta({ description: 'full name of the proofreader' }).exactOptional(),
  id: z.number().meta({ description: 'proofreader id' }).exactOptional(),
  language: z.string().meta({ description: 'language code (i.e en-US)' }).exactOptional(),
  vendor_link: z
    .string()
    .meta({ description: 'link to the vendor that can be only used in motaword admin application' })
    .exactOptional(),
})

export type ProofreaderWithLanguage = z.infer<typeof ProofreaderWithLanguageSchema>

export const ClientProfileSchema = z.object({
  account_creation_date: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  client_project_count: z
    .number()
    .meta({ description: 'total project count that this client sent' })
    .exactOptional(),
  corporate: z.string().meta({ description: 'corporate name' }).exactOptional(),
  corporate_id: z.number().meta({ description: 'corporate id' }).exactOptional(),
  corporate_user_count: z
    .number()
    .meta({ description: 'total user count in a corporation' })
    .exactOptional(),
  frequent_file_extension: z
    .string()
    .meta({ description: 'the file extension for the files that usually this client sent' })
    .exactOptional(),
  frequent_language_pairs: z
    .array(z.string())
    .meta({ description: 'frequent language pairs' })
    .exactOptional(),
  full_name: z.string().meta({ description: 'full name of the client' }).exactOptional(),
  growth: z
    .boolean()
    .meta({
      description:
        'The answer for the question "Is there any growth for this corporate\'s spending". The values can be true, false or null if the corporate is oour client for less than 6 months',
    })
    .exactOptional(),
  is_complex: z
    .boolean()
    .meta({
      description: 'the answer for the question "Is this client usually sent complex projects?"',
    })
    .exactOptional(),
  last_12_months_spending: z
    .float32()
    .meta({ description: "corporate's spending in twelve months" })
    .exactOptional(),
  last_project: z
    .number()
    .meta({ description: 'the quote number for the last project of this client' })
    .exactOptional(),
  last_project_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'the creation date of the last project that is sent by this client' })
    .exactOptional(),
  last_proofreaders: z
    .array(ProofreaderWithLanguageSchema)
    .meta({ description: 'list of prooofreaders for the target languages of last project' })
    .exactOptional(),
  notes: z
    .array(z.string())
    .meta({ description: 'notes that is submited for this client and/or with her projects' })
    .exactOptional(),
  nps: z
    .object({
      average: z
        .object({
          completed_surveys_count: z
            .number()
            .meta({ description: 'total number of completed survey count by this client' })
            .exactOptional(),
          score: z
            .float32()
            .meta({ description: 'average score for all coompleted surveys' })
            .exactOptional(),
        })
        .meta({ description: 'information for all nps survey that this client completed' })
        .exactOptional(),
      last: z
        .object({
          completion_date: z.iso
            .datetime({ offset: true })
            .meta({ description: 'last surveys completion date' })
            .exactOptional(),
          score: z.number().meta({ description: 'score that the client gave us' }).exactOptional(),
        })
        .meta({ description: 'last survey info' })
        .exactOptional(),
    })
    .meta({ description: 'net promoter score info for this client' })
    .exactOptional(),
  user_rank_in_project_count: z
    .number()
    .meta({
      description:
        'rank of the user in all corporate users for project count. If the user is the most active user foor sending projects her rank is 1',
    })
    .exactOptional(),
  user_rank_in_spending: z
    .number()
    .meta({
      description:
        'rank of the user in all corporate users for total spending. If the user is the most active user for spending her rank is 1',
    })
    .exactOptional(),
})

export type ClientProfile = z.infer<typeof ClientProfileSchema>

export const ClientProjectStatSchema = z.object({
  languages: z.array(z.string()).exactOptional(),
  month: z.string().exactOptional(),
  number_of_projects: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total_spending: z.float32().exactOptional(),
  week: z.string().exactOptional(),
})

export type ClientProjectStat = z.infer<typeof ClientProjectStatSchema>

export const ClientProjectStatsSchema = z.object({
  stats: z.array(ClientProjectStatSchema).exactOptional(),
})

export type ClientProjectStats = z.infer<typeof ClientProjectStatsSchema>

export const MonetarySchema = z.object({
  amount: z.float32().exactOptional(),
  currency: z.string().default('usd').exactOptional(),
})

export type Monetary = z.infer<typeof MonetarySchema>

export const ClientStatsSchema = z.object({
  document_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  nps: z.float32().exactOptional(),
  started_project_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total_discounted: MonetarySchema.exactOptional(),
  total_project_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total_spending: z.float32().exactOptional(),
  translator_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ClientStats = z.infer<typeof ClientStatsSchema>

export const LanguageStringStatSchema = z.object({
  project_string_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  source_language: z.string().exactOptional(),
  tm_string_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type LanguageStringStat = z.infer<typeof LanguageStringStatSchema>

export const ClientStringStatsSchema = z.object({
  language_counts: z.array(LanguageStringStatSchema).exactOptional(),
  total_project_strings_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total_tm_strings_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ClientStringStats = z.infer<typeof ClientStringStatsSchema>

export const ClientStringTranslationSchema = z.object({
  content: z.string().exactOptional(),
  last_changed: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  resource: z.string().exactOptional(),
  resource_id: z.string().exactOptional(),
  state: z.enum(['Translated', 'Approved']).exactOptional(),
  target_language: z.string().exactOptional(),
})

export type ClientStringTranslation = z.infer<typeof ClientStringTranslationSchema>

export const ClientStringWithTranslationsSchema = z.object({
  content: z.string().exactOptional(),
  language: z.string().exactOptional(),
  last_changed: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  translations: z.array(ClientStringTranslationSchema).exactOptional(),
})

export type ClientStringWithTranslations = z.infer<typeof ClientStringWithTranslationsSchema>

export const ClientStringsSchema = z.object({
  meta: PagingMetaSchema.exactOptional(),
  strings: z.array(ClientStringWithTranslationsSchema).exactOptional(),
})

export type ClientStrings = z.infer<typeof ClientStringsSchema>

export const CommentLinksSchema = z.intersection(
  LinksMetaSchema,
  z.object({
    activity: HrefSchema.meta({
      description: 'Link to the activity to which this comment was submitted.',
    }).exactOptional(),
    project: HrefSchema.exactOptional(),
  }),
)

export type CommentLinks = z.infer<typeof CommentLinksSchema>

export const CommentSchema = z.object({
  comment: z.string().meta({ description: 'Comment text.' }),
  commented_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix epoch time' })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  links: CommentLinksSchema.exactOptional(),
})

export type Comment = z.infer<typeof CommentSchema>

export const CommentListSchema = z.object({
  activities: z.array(CommentSchema).exactOptional(),
  meta: PagingMetaSchema.exactOptional(),
})

export type CommentList = z.infer<typeof CommentListSchema>

export const CommissionSchema = z.object({
  amount: MonetarySchema.exactOptional(),
  date: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  project: ProjectSchema.exactOptional(),
  status: z
    .enum(['completed', 'unclaimed', 'failed', 'sent', 'waiting', 'waiting_invoice'])
    .exactOptional(),
})

export type Commission = z.infer<typeof CommissionSchema>

export const CommissionListSchema = z.object({
  commissions: z.array(CommissionSchema).exactOptional(),
  meta: PagingMetaSchema.exactOptional(),
})

export type CommissionList = z.infer<typeof CommissionListSchema>

export const CommissionStatsSchema = z.object({
  balance: MonetarySchema.exactOptional(),
  paid: MonetarySchema.exactOptional(),
  quote_total: MonetarySchema.exactOptional(),
  total: MonetarySchema.exactOptional(),
})

export type CommissionStats = z.infer<typeof CommissionStatsSchema>

export const ContinuousProjectLinksSchema = z.intersection(
  LinksMetaSchema,
  z.object({
    editors: z
      .record(
        z.string(),
        HrefSchema.meta({
          description: 'MotaWord editor link for this file, in this language code.',
        }),
      )
      .exactOptional(),
  }),
)

export type ContinuousProjectLinks = z.infer<typeof ContinuousProjectLinksSchema>

export const SubscriptionSchema = z.object({
  downgrade: z.array(z.string()).meta({ description: 'Stripe downgradable plan' }).exactOptional(),
  payment_method: z
    .int()
    .meta({ description: 'Stripe subscription plan payment card internal id' })
    .exactOptional(),
  period_end: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Stripe plan period end' })
    .exactOptional(),
  plan_id: z.string().meta({ description: 'Stripe subscription plan id' }).exactOptional(),
  plan_name: z.string().meta({ description: 'Stripe subscription plan name' }).exactOptional(),
  price: z.string().meta({ description: 'Stripe plan price' }).exactOptional(),
  products: z.array(z.any()).exactOptional(),
  schedule_name: z
    .string()
    .meta({ description: 'Stripe Scheduled plan period end' })
    .exactOptional(),
  schedule_start: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Stripe Scheduled start date' })
    .exactOptional(),
  subscription_id: z
    .string()
    .meta({ description: 'Stripe subscription id for this project' })
    .exactOptional(),
  upgrade: z.array(z.string()).meta({ description: 'Stripe upgradable plan' }).exactOptional(),
  withTrial: z.any().meta({ description: 'Stripe plan trial' }).exactOptional(),
})

export type Subscription = z.infer<typeof SubscriptionSchema>

export const ContinuousProjectSchema = z.object({
  analytics_enabled: z
    .boolean()
    .meta({
      description: 'Should we collect analytics data from Active for this continuous project?',
    })
    .exactOptional(),
  auto_start_postedit: z
    .boolean()
    .meta({
      description:
        'Immediately start post-editing project for translation requests that are applied MT.',
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  is_enabled: z.boolean().exactOptional(),
  last_activity_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  links: ContinuousProjectLinksSchema.exactOptional(),
  mt_enabled: z
    .boolean()
    .meta({
      description: 'Immediately apply MT on translation requests if they are missing from TM.',
    })
    .exactOptional(),
  mt_engine: z
    .string()
    .meta({ description: 'One of "MOTAWORD", "GOOGLE", "AMAZON", "MS". Default is "MOTAWORD".' })
    .exactOptional(),
  name: z.string().exactOptional(),
  postedit_enabled: z
    .boolean()
    .meta({ description: 'Get an instant quote for translation requests that are applied MT.' })
    .exactOptional(),
  source_language: z.string().exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'One of "a => ACTIVE", "i => INACTIVE", "d => DELETED", "c => SCHEDULED CANCELLATION", "p => SCHEDULED CHANGE"',
    })
    .exactOptional(),
  subscription: SubscriptionSchema.exactOptional(),
  target_languages: z.array(z.string()).exactOptional(),
  type: z
    .string()
    .meta({
      description: 'Continuous project type. We currently have only 2 types, NULL and "active".',
    })
    .exactOptional(),
  word_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ContinuousProject = z.infer<typeof ContinuousProjectSchema>

export const ContinuousProjectCachedStringsSchema = z
  .record(z.string(), z.string())
  .meta({ description: 'source > target map of strings for translations' })

export type ContinuousProjectCachedStrings = z.infer<typeof ContinuousProjectCachedStringsSchema>

export const ContinuousProjectLanguageCacheSchema = z
  .object({
    mt: ContinuousProjectCachedStringsSchema.exactOptional(),
    nonparsed: ContinuousProjectCachedStringsSchema.exactOptional(),
    tm: ContinuousProjectCachedStringsSchema.exactOptional(),
  })
  .meta({ description: 'TM, MT and Nonparsed cache list for translations' })

export type ContinuousProjectLanguageCache = z.infer<typeof ContinuousProjectLanguageCacheSchema>

export const ContinuousProjectCacheSchema = z
  .object({
    meta: PagingMetaSchema.exactOptional(),
    translations: z.record(z.string(), ContinuousProjectLanguageCacheSchema).exactOptional(),
  })
  .meta({ description: 'Continuous project cache for translations per target language.' })

export type ContinuousProjectCache = z.infer<typeof ContinuousProjectCacheSchema>

export const ContinuousProjectCostsSchema = z.object({
  mt: MonetarySchema.exactOptional(),
  post_edit: MonetarySchema.exactOptional(),
  saved: MonetarySchema.exactOptional(),
  total: MonetarySchema.exactOptional(),
})

export type ContinuousProjectCosts = z.infer<typeof ContinuousProjectCostsSchema>

export const DocumentLinksSchema = z.intersection(
  LinksMetaSchema,
  z.object({
    admins: z
      .record(
        z.string(),
        HrefSchema.meta({
          description: 'MotaWord admin link for this file, in this language code.',
        }),
      )
      .exactOptional(),
    download: HrefSchema.exactOptional(),
    editors: z
      .record(
        z.string(),
        HrefSchema.meta({
          description: 'MotaWord editor link for this file, in this language code.',
        }),
      )
      .exactOptional(),
    'preview-box': HrefSchema.meta({
      description:
        'Box.com URL to preview this document. This URL is temporary. You need to re-fetch the file to refresh the Box.com preview URL. Available for documents and style guides.',
    }).exactOptional(),
    'preview-pdf': HrefSchema.meta({
      description:
        'This is our fallback preview URL, providing a PDF file. Use this file to embed in your PDF viewer. Available for documents and style guides.',
    }).exactOptional(),
    'preview-pdf-viewer': HrefSchema.meta({
      description:
        'This is another version of preview-pdf, this time pointing to a preview viewer page on front application. This page requires authentication and comes with its own PDF viewer.',
    }).exactOptional(),
    progress: HrefSchema.meta({
      description: 'Progress endpoint URL for this file',
    }).exactOptional(),
    project: HrefSchema.exactOptional(),
    strings: HrefSchema.meta({ description: 'Strings endpoint URL for this file' }).exactOptional(),
    thumbnail: HrefSchema.meta({
      description:
        'Thumbnail preview URL of the document. If doc has a page structure, this is probably only the first page.',
    }).exactOptional(),
  }),
)

export type DocumentLinks = z.infer<typeof DocumentLinksSchema>

export const ContinuousProjectDocumentSchema = z.object({
  billed_word_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z.string().exactOptional(),
  links: DocumentLinksSchema.exactOptional(),
  name: z.string().exactOptional(),
  post_edit_enabled: z.boolean().exactOptional(),
  project_id: z.string().exactOptional(),
  source_language: z.string().exactOptional(),
  target_languages: z.array(z.string()).exactOptional(),
  word_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ContinuousProjectDocument = z.infer<typeof ContinuousProjectDocumentSchema>

export const ContinuousProjectDocumentListSchema = z.object({
  documents: z.array(ContinuousProjectDocumentSchema).exactOptional(),
  meta: PagingMetaSchema.exactOptional(),
})

export type ContinuousProjectDocumentList = z.infer<typeof ContinuousProjectDocumentListSchema>

export const ContinuousProjectDocumentProgressBodySchema = z.object({
  documentName: z.string().exactOptional(),
  filterByLanguage: z.string().exactOptional(),
})

export type ContinuousProjectDocumentProgressBody = z.infer<
  typeof ContinuousProjectDocumentProgressBodySchema
>

export const ContinuousProjectDocumentStringsBodySchema = z.object({
  documentName: z.string().exactOptional(),
})

export type ContinuousProjectDocumentStringsBody = z.infer<
  typeof ContinuousProjectDocumentStringsBodySchema
>

export const InvoiceLinksSchema = z.intersection(
  LinksMetaSchema,
  z.object({
    corporate: HrefSchema.exactOptional(),
    html: HrefSchema.exactOptional(),
    json: HrefSchema.exactOptional(),
    pdf: HrefSchema.exactOptional(),
    project: HrefSchema.exactOptional(),
    view: HrefSchema.exactOptional(),
  }),
)

export type InvoiceLinks = z.infer<typeof InvoiceLinksSchema>

export const InvoiceSchema = z.object({
  amount: z.float32().meta({ description: 'Monetary amount' }).exactOptional(),
  base_amount: z.float32().meta({ description: 'Monetary amount' }).exactOptional(),
  base_currency: z.string().default('usd').exactOptional(),
  billing: BillingAddressSchema.exactOptional(),
  currency: z.string().default('usd').exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  invoice_no: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  invoiced_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  links: InvoiceLinksSchema.exactOptional(),
  status: z.string().exactOptional(),
})

export type Invoice = z.infer<typeof InvoiceSchema>

export const ContinuousProjectInvoicesSchema = z.object({
  invoices: z.array(InvoiceSchema).exactOptional(),
})

export type ContinuousProjectInvoices = z.infer<typeof ContinuousProjectInvoicesSchema>

export const ContinuousProjectLanguageSchema = z.object({
  code: z.string().exactOptional(),
  is_enabled: z.boolean().exactOptional(),
})

export type ContinuousProjectLanguage = z.infer<typeof ContinuousProjectLanguageSchema>

export const ProgressSubSchema = z.object({
  proofreading: z.float32().exactOptional(),
  total: z.float32().exactOptional(),
  translation: z.float32().exactOptional(),
  word_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ProgressSub = z.infer<typeof ProgressSubSchema>

export const ProgressLinkSchema = z.intersection(
  LinksMetaSchema,
  z.object({ project: HrefSchema.exactOptional() }),
)

export type ProgressLink = z.infer<typeof ProgressLinkSchema>

export const ProgressSchema = z.intersection(
  z.object({
    languages: z.record(z.string(), ProgressSubSchema).exactOptional(),
    links: ProgressLinkSchema.exactOptional(),
    project_status: ProjectStatusSchema.exactOptional(),
  }),
  ProgressSubSchema,
)

export type Progress = z.infer<typeof ProgressSchema>

export const ContinuousProjectWordCountsSchema = z.object({
  mt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  post_edit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ContinuousProjectWordCounts = z.infer<typeof ContinuousProjectWordCountsSchema>

export const ContinuousProjectProgressSchema = z.object({
  costs: ContinuousProjectCostsSchema.exactOptional(),
  progress: ProgressSchema.exactOptional(),
  word_counts: ContinuousProjectWordCountsSchema.exactOptional(),
})

export type ContinuousProjectProgress = z.infer<typeof ContinuousProjectProgressSchema>

export const ContinuousProjectUpdateContentSchema = z.object({
  analytics_enabled: z.boolean().exactOptional(),
  auto_start_postedit: z.boolean().exactOptional(),
  is_enabled: z.boolean().exactOptional(),
  languages: z.array(ContinuousProjectLanguageSchema).exactOptional(),
  mt_enabled: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  postedit_enabled: z.boolean().exactOptional(),
})

export type ContinuousProjectUpdateContent = z.infer<typeof ContinuousProjectUpdateContentSchema>

export const ContinuousProjectsListSchema = z.object({
  meta: PagingMetaSchema.exactOptional(),
  projects: z.array(ContinuousProjectSchema).exactOptional(),
})

export type ContinuousProjectsList = z.infer<typeof ContinuousProjectsListSchema>

export const CorporateAccountSchema = z.object({
  billing: BillingAddressSchema.exactOptional(),
  domain: z.string().exactOptional(),
  email: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  logo: z.string().exactOptional(),
  name: z.string().exactOptional(),
  web_site: z
    .string()
    .meta({ description: 'Deprecated, use `domain`.', deprecated: true })
    .exactOptional(),
})

export type CorporateAccount = z.infer<typeof CorporateAccountSchema>

export const CreditCardSchema = z.object({
  bin: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  is_default: z.boolean().exactOptional(),
  payment_code: z.string().exactOptional(),
})

export type CreditCard = z.infer<typeof CreditCardSchema>

export const DeliveryPredictionInLanguageSchema = z.object({
  language: z.string().exactOptional(),
  late: z
    .boolean()
    .meta({ description: 'true for late, false for on-time delivery' })
    .exactOptional(),
  probability: z.float32().exactOptional(),
})

export type DeliveryPredictionInLanguage = z.infer<typeof DeliveryPredictionInLanguageSchema>

export const DeliveryPredictionPayloadSchema = z.object({
  projectId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type DeliveryPredictionPayload = z.infer<typeof DeliveryPredictionPayloadSchema>

export const DeliveryPredictionResponseSchema = z.object({
  result: z.array(DeliveryPredictionInLanguageSchema).exactOptional(),
})

export type DeliveryPredictionResponse = z.infer<typeof DeliveryPredictionResponseSchema>

export const DeprecatedStringTranslationContentSchema = z.object({
  contents: z.array(z.string()).exactOptional(),
  source_language: z.string().exactOptional(),
  target_languages: z.array(z.string()).exactOptional(),
})

export type DeprecatedStringTranslationContent = z.infer<
  typeof DeprecatedStringTranslationContentSchema
>

export const ManualFileSchema = z.object({
  driveFileId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  isProofread: z.boolean().exactOptional(),
  isTranslated: z.boolean().exactOptional(),
  language: z.string().exactOptional(),
  proofreadingFileId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  translationFileId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ManualFile = z.infer<typeof ManualFileSchema>

export const DocumentSchema = z.object({
  file_type: z.string().meta({ description: 'Extension of the file' }).exactOptional(),
  has_custom_package: z.boolean().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  links: DocumentLinksSchema.exactOptional(),
  manual_files: z.array(ManualFileSchema).exactOptional(),
  name: z.string().exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  review_in_manual_editor: z.boolean().exactOptional(),
  scheme: z.object({}).exactOptional(),
  search_score: z.float32().exactOptional(),
  source_language: z.string().exactOptional(),
  subject: z.string().exactOptional(),
  target_languages: z.array(z.string()).exactOptional(),
  uploaded_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix epoch time' })
    .exactOptional(),
  word_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Document = z.infer<typeof DocumentSchema>

export const DocumentInSearchSchema = z.intersection(
  DocumentSchema,
  z.object({ search_result_reason: z.string().exactOptional() }),
)

export type DocumentInSearch = z.infer<typeof DocumentInSearchSchema>

export const DocumentListSchema = z.object({
  documents: z.array(DocumentSchema).exactOptional(),
  meta: PagingMetaSchema.exactOptional(),
})

export type DocumentList = z.infer<typeof DocumentListSchema>

export const DocumentSubjectsSchema = z.object({ name: z.string().exactOptional() })

export type DocumentSubjects = z.infer<typeof DocumentSubjectsSchema>

export const LinkedSourceDocumentSchema = z.object({
  name: z.string().exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'file size in bytes. optional.' })
    .exactOptional(),
  source: z
    .enum(['dropbox', 'googledrive', 'icloud'])
    .meta({
      description:
        'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
    })
    .exactOptional(),
  url: z.url().exactOptional(),
})

export type LinkedSourceDocument = z.infer<typeof LinkedSourceDocumentSchema>

export const DocumentUpdatesSchema = z.object({
  'documents[]': z
    .array(z.file())
    .meta({ description: 'You can add as many files as you want in documents[] parameter.' })
    .exactOptional(),
  'schemes[]': z
    .string()
    .meta({
      description:
        'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
    })
    .exactOptional(),
  'source-links[]': z
    .array(LinkedSourceDocumentSchema)
    .meta({
      description:
        'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
    })
    .exactOptional(),
})

export type DocumentUpdates = z.infer<typeof DocumentUpdatesSchema>

export const DocumentUploadRequestSchema = z.object({
  documents: z
    .file()
    .meta({
      description:
        'Single file data. The name is plural to provide a consistent naming convention.',
    })
    .exactOptional(),
  schemes: z
    .string()
    .meta({
      description:
        'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
    })
    .exactOptional(),
  'source-link': LinkedSourceDocumentSchema.exactOptional(),
})

export type DocumentUploadRequest = z.infer<typeof DocumentUploadRequestSchema>

export const EarningSchema = z.object({
  amount: z.float32().exactOptional(),
  currency: z.string().default('usd').exactOptional(),
  due_date: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  status: z.enum(['paid', 'pending', 'failed']).exactOptional(),
  words: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  words_approved: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  words_translated: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Earning = z.infer<typeof EarningSchema>

export const ProjectTQSSchema = z.object({
  is_above_average: z
    .boolean()
    .meta({
      description:
        'Is this score above or below the average among other vendors in the same project?',
    })
    .exactOptional(),
  score: z.float32().exactOptional(),
  strings_edited: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The number of translated strings by this translator which was edited by a proofreader.',
    })
    .exactOptional(),
  strings_translated: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of translated strings by this translator.' })
    .exactOptional(),
})

export type ProjectTQS = z.infer<typeof ProjectTQSSchema>

export const EarningWithTQSSchema = z.intersection(
  z.intersection(EarningSchema, ProjectTQSSchema),
  z.object({
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  }),
)

export type EarningWithTQS = z.infer<typeof EarningWithTQSSchema>

export const EarningsSchema = z.object({
  completed: z.array(EarningWithTQSSchema).exactOptional(),
  ongoing: z.array(EarningWithTQSSchema).exactOptional(),
  total: z.float32().exactOptional(),
})

export type Earnings = z.infer<typeof EarningsSchema>

export const EmailSchema = z.object({ email: z.string().exactOptional() })

export type Email = z.infer<typeof EmailSchema>

export const FileNeedsVendorSchema = z.object({
  fileId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  guid: z.string().exactOptional(),
  projectId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  reason: z.string().exactOptional(),
  targetLanguage: z.array(z.string()).exactOptional(),
  taskType: z.array(z.string()).exactOptional(),
})

export type FileNeedsVendor = z.infer<typeof FileNeedsVendorSchema>

export const SimpleModelSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type SimpleModel = z.infer<typeof SimpleModelSchema>

export const FilterContentsSchema = z.object({
  budget_codes: z.array(z.string()).exactOptional(),
  categories: z.array(z.string()).exactOptional(),
  clients: z.array(SimpleModelSchema).exactOptional(),
  documents: z.array(SimpleModelSchema).exactOptional(),
  projects: z.array(SimpleModelSchema).exactOptional(),
  severities: z.array(z.string()).exactOptional(),
  source_languages: z.array(z.string()).exactOptional(),
  subjects: z.array(z.string()).exactOptional(),
  target_languages: z.array(z.string()).exactOptional(),
  vendors: z.array(SimpleModelSchema).exactOptional(),
})

export type FilterContents = z.infer<typeof FilterContentsSchema>

export const FilterDatesSchema = z.object({
  date_from: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  date_to: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
})

export type FilterDates = z.infer<typeof FilterDatesSchema>

export const FilterVendorRequestSchema = z.object({
  clients: z.array(z.int()).exactOptional(),
  communication_channel: z.array(z.string()).exactOptional(),
  corporate_ids_for_auth: z.array(z.int()).exactOptional(),
  corporates: z.array(z.int()).exactOptional(),
  country: z.array(z.string()).exactOptional(),
  created_at: z.string().exactOptional(),
  current_services: z.array(z.string()).exactOptional(),
  daily_proofreading_capacity: z.int().exactOptional(),
  daily_translation_capacity: z.int().exactOptional(),
  destination_languages: z.array(z.int()).exactOptional(),
  dtp_software: z.array(z.string()).exactOptional(),
  email_address: z.string().exactOptional(),
  experience: z.array(z.string()).exactOptional(),
  first_name: z.string().exactOptional(),
  id: z.array(z.int()).exactOptional(),
  is_certified_translator: z.boolean().exactOptional(),
  is_sworn_translator: z.boolean().exactOptional(),
  language_pairs: z.array(z.array(z.int())).exactOptional(),
  last_name: z.string().exactOptional(),
  last_online: z.string().exactOptional(),
  last_worked: z.string().exactOptional(),
  memoq: z.int().exactOptional(),
  memsource: z.int().exactOptional(),
  min_tqs: z.number().exactOptional(),
  omegat: z.int().exactOptional(),
  project_count: z.int().exactOptional(),
  proofreader_experience: z.int().exactOptional(),
  provides_creative_writing_service: z.boolean().exactOptional(),
  provides_postedit_service: z.boolean().exactOptional(),
  quote_file_subjects: z.array(z.string()).exactOptional(),
  reference: z.string().exactOptional(),
  sdl_trados: z.int().exactOptional(),
  search: z.string().exactOptional(),
  skype_id: z.string().exactOptional(),
  smartcat: z.int().exactOptional(),
  smartling: z.int().exactOptional(),
  source_languages: z.array(z.int()).exactOptional(),
  specialization: z.array(z.string()).exactOptional(),
  status: z.array(z.string()).exactOptional(),
  subtitle_edit: z.int().exactOptional(),
  subtitle_workshop: z.int().exactOptional(),
  translator_association: z.string().exactOptional(),
  transsuite_2000: z.int().exactOptional(),
  user_working_timezone: z.array(z.string()).exactOptional(),
  vendor_profile_lsp: z.string().exactOptional(),
  vendor_tags: z.array(z.string()).exactOptional(),
  vendor_type: z.array(z.string()).exactOptional(),
  vendor_working_timezone: z.array(z.string()).exactOptional(),
  word_count: z.int().exactOptional(),
  wordbee: z.int().exactOptional(),
  wordfast: z.int().exactOptional(),
  work_type: z.string().exactOptional(),
  work_with: z.string().exactOptional(),
  working_as: z.array(z.string()).exactOptional(),
  xbench: z.int().exactOptional(),
  xtm: z.int().exactOptional(),
})

export type FilterVendorRequest = z.infer<typeof FilterVendorRequestSchema>

export const FormatsSchema = z.object({
  documents: z
    .object({
      extensions: z.array(z.string()).exactOptional(),
      mimes: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  glossaries: z.object({ extensions: z.array(z.string()).exactOptional() }).exactOptional(),
  styleguides: z.object({ extensions: z.array(z.string()).exactOptional() }).exactOptional(),
})

export type Formats = z.infer<typeof FormatsSchema>

export const GetQuotesForDocumentsBodySchema = z.object({
  files: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type GetQuotesForDocumentsBody = z.infer<typeof GetQuotesForDocumentsBodySchema>

export const GetQuotesForLanguagesBodySchema = z.object({
  languages: z.array(z.string()).exactOptional(),
})

export type GetQuotesForLanguagesBody = z.infer<typeof GetQuotesForLanguagesBodySchema>

export const GlossarySchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  links: DocumentLinksSchema.exactOptional(),
  name: z.string().exactOptional(),
  uploaded_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix epoch time' })
    .exactOptional(),
})

export type Glossary = z.infer<typeof GlossarySchema>

export const GlossaryListSchema = z.object({
  glossaries: z.array(GlossarySchema).exactOptional(),
  meta: PagingMetaSchema.exactOptional(),
})

export type GlossaryList = z.infer<typeof GlossaryListSchema>

export const GlossaryUploadRequestSchema = z.object({
  glossaries: z
    .file()
    .meta({
      description:
        'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
    }),
})

export type GlossaryUploadRequest = z.infer<typeof GlossaryUploadRequestSchema>

export const InstantContentsTranslationResultSchema = z.object({
  results: z
    .record(z.string(), z.string())
    .meta({ description: 'a map of source string > translated string.' })
    .exactOptional(),
})

export type InstantContentsTranslationResult = z.infer<
  typeof InstantContentsTranslationResultSchema
>

export const InstantFilesTranslationResultSchema = z.object({
  results: z
    .record(z.string(), z.string())
    .meta({ description: 'a map of source file name > base64-encoded translated file.' })
    .exactOptional(),
})

export type InstantFilesTranslationResult = z.infer<typeof InstantFilesTranslationResultSchema>

export const InstantTranslationFilterSchema = z.object({
  skipMt: z.array(z.string()).exactOptional(),
  skipPostEdit: z.array(z.string()).exactOptional(),
})

export type InstantTranslationFilter = z.infer<typeof InstantTranslationFilterSchema>

export const InstantTranslationRequestSchema = z.object({
  contents: z
    .array(z.string())
    .meta({
      description:
        'Simple list of strings to be translated. You can also choose to upload files instead of strings.',
    })
    .exactOptional(),
  documents: z
    .array(FileAsDataSchema)
    .meta({ description: 'You can add as many files as you want in documents parameter.' })
    .exactOptional(),
  filters: InstantTranslationFilterSchema.exactOptional(),
  meta: z
    .object({})
    .meta({
      description:
        'Free-form meta data to attach to your instant translation request. This can be used in statistics and analytical dashboards.',
    })
    .exactOptional(),
})

export type InstantTranslationRequest = z.infer<typeof InstantTranslationRequestSchema>

export const InstantTranslationResultSchema = z.xor([
  InstantContentsTranslationResultSchema,
  InstantFilesTranslationResultSchema,
])

export type InstantTranslationResult = z.infer<typeof InstantTranslationResultSchema>

export const IntegrationsTokenSchema = z.object({ token: z.string().exactOptional() })

export type IntegrationsToken = z.infer<typeof IntegrationsTokenSchema>

export const InvitedVendorSchema = z.object({
  action: z.string().meta({ description: 'Action to be taken' }).exactOptional(),
  email_open_rate: z
    .number()
    .meta({ description: 'Email opening rate of the vendor' })
    .exactOptional(),
  is_entered: z
    .boolean()
    .meta({ description: 'Did the vendor enter the given project' })
    .exactOptional(),
  is_get_paid: z.boolean().meta({ description: 'Is vendor get ever paid?' }).exactOptional(),
  is_worked: z
    .boolean()
    .meta({ description: 'Did the vendor work on the given project' })
    .exactOptional(),
  is_worked_in_any_project: z
    .boolean()
    .meta({ description: 'Vendors working status in any project' })
    .exactOptional(),
  last_project_date: z.iso.date().meta({ description: 'Last project date' }).exactOptional(),
  project_status_when_interacted: z
    .number()
    .meta({ description: 'Project translation percentage when interacted with the vendor' })
    .exactOptional(),
  registration_date: z.iso.date().meta({ description: 'Registration date' }).exactOptional(),
  responsiveness: z.number().meta({ description: 'Responsiveness of the vendor' }).exactOptional(),
  user_id: z.number().meta({ description: 'Id in the Users' }).exactOptional(),
  vendor_id: z.number().meta({ description: 'Id in the Vendors' }).exactOptional(),
  vendor_name: z.string().meta({ description: 'The name of the vendor' }).exactOptional(),
  vendor_type: z
    .string()
    .meta({
      description: 'Type of the vendor in the given project namely translator or proofreader',
    })
    .exactOptional(),
})

export type InvitedVendor = z.infer<typeof InvitedVendorSchema>

export const InvitedVendorsByLanguageSchema = z.object({
  invited_vendors: z
    .array(InvitedVendorSchema)
    .meta({ description: 'Invited vendors for this target language' })
    .exactOptional(),
  target_language: z
    .string()
    .meta({ description: 'Target Language that the vendors invited for' })
    .exactOptional(),
})

export type InvitedVendorsByLanguage = z.infer<typeof InvitedVendorsByLanguageSchema>

export const LanguageSchema = z.object({
  code: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type Language = z.infer<typeof LanguageSchema>

export const LanguagePairsReportSchema = z.object({
  meta: PagingMetaSchema.exactOptional(),
  report: z
    .array(
      z.object({
        language_pair: z
          .object({
            source_language: z.string().exactOptional(),
            target_language: z.string().exactOptional(),
          })
          .exactOptional(),
        spending: z.float32().exactOptional(),
        word_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type LanguagePairsReport = z.infer<typeof LanguagePairsReportSchema>

export const ListOrderTypeSchema = z.enum(['asc', 'desc'])

export type ListOrderType = z.infer<typeof ListOrderTypeSchema>

export const LocationUpdateContentSchema = z.object({
  lat: z.float32().meta({ description: 'Latitude of location' }),
  lon: z.float32().meta({ description: 'Longitude of location' }),
  timestamp: z.int().exactOptional(),
})

export type LocationUpdateContent = z.infer<typeof LocationUpdateContentSchema>

export const MachineTranslatedStringsSchema = z.object({
  cost: MonetarySchema.exactOptional(),
  strings: z.array(ClientStringWithTranslationsSchema).exactOptional(),
})

export type MachineTranslatedStrings = z.infer<typeof MachineTranslatedStringsSchema>

export const NewProjectSchema = z.object({
  callback_url: z
    .string()
    .meta({
      description:
        "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
    })
    .exactOptional(),
  coupon_code: z.string().meta({ description: 'Coupon code to redeem' }).exactOptional(),
  custom: z
    .array(z.string())
    .meta({
      description:
        'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value.',
    })
    .exactOptional(),
  'documents[]': z
    .file()
    .meta({
      description:
        'Optional. You can add as many files as you want in documents[] parameter. Or you add your documents later in separate calls.',
    })
    .exactOptional(),
  'glossaries[]': z
    .file()
    .meta({ description: 'Optional. Only one glossary is supported at the moment.' })
    .exactOptional(),
  source_language: z.string().exactOptional(),
  'styleguides[]': z
    .file()
    .meta({
      description:
        'Optional. You can add as many files as you want in styleguides[] parameter. Or you add your style guides later in separate calls.',
    })
    .exactOptional(),
  'target_languages[]': z.array(z.string()).exactOptional(),
})

export type NewProject = z.infer<typeof NewProjectSchema>

export const NewSalesActivitySchema = z.object({
  subject: z.string().exactOptional(),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: z.string().meta({ description: 'Activity Type' }).exactOptional(),
})

export type NewSalesActivity = z.infer<typeof NewSalesActivitySchema>

export const NotificationSubscriptionSchema = z.object({
  device: z
    .enum([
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
    ])
    .exactOptional(),
  endpoint: z.string().meta({ description: 'OneSignal calls this "player ID".' }).exactOptional(),
  type: z.literal('OneSignal').default('OneSignal').exactOptional(),
})

export type NotificationSubscription = z.infer<typeof NotificationSubscriptionSchema>

export const OperationStatusEnumSchema = z.enum(['success', 'error']).default('success')

export type OperationStatusEnum = z.infer<typeof OperationStatusEnumSchema>

export const OperationStatusSchema = z.object({ status: OperationStatusEnumSchema.exactOptional() })

export type OperationStatus = z.infer<typeof OperationStatusSchema>

export const PackageStatusEnumSchema = z
  .enum(['started', 'packaging', 'completed'])
  .meta({
    description:
      "The status of translation packaging. Possible values are 'started', 'packaging', 'completed'. When completed, you can make a /download call to download the last translation package.",
  })

export type PackageStatusEnum = z.infer<typeof PackageStatusEnumSchema>

export const PackageStatusSchema = z.object({ status: PackageStatusEnumSchema.exactOptional() })

export type PackageStatus = z.infer<typeof PackageStatusSchema>

export const PackageSchema = z.intersection(
  PackageStatusSchema,
  z.object({
    key: z
      .string()
      .meta({
        description:
          'This is the unique package tracking key. You can use this key to track the current progress of the translation packaging with /package/check call.',
      })
      .exactOptional(),
  }),
)

export type Package = z.infer<typeof PackageSchema>

export const PamMessageSchema = z.object({
  message: z.string().meta({ description: 'the message to be sent' }).exactOptional(),
  recipients: z
    .array(z.string())
    .meta({ description: 'name of the recipients in the channel' })
    .exactOptional(),
  slots: z.array(z.string()).meta({ description: 'contexts for next message' }).exactOptional(),
  thread_id: z.string().meta({ description: 'id of the thread' }).exactOptional(),
  thread_key: z
    .string()
    .meta({ description: 'the key for thread_id default is project' })
    .exactOptional(),
})

export type PamMessage = z.infer<typeof PamMessageSchema>

export const PasswordUpdateContentSchema = z.object({
  password: z.string().meta({ description: 'New Password' }).exactOptional(),
})

export type PasswordUpdateContent = z.infer<typeof PasswordUpdateContentSchema>

export const PaymentInfoSchema = z.object({
  billing: BillingAddressSchema.exactOptional(),
  card: CreditCardSchema.exactOptional(),
  cards: z.array(CreditCardSchema).exactOptional(),
  corporate: z
    .object({
      allow_api_invoicing: z.boolean().exactOptional(),
      allow_payment_code: z.boolean().exactOptional(),
      auto_charge: z.boolean().exactOptional(),
      billing: BillingAddressSchema.exactOptional(),
      card: CreditCardSchema.exactOptional(),
      contact_email_address: z.string().exactOptional(),
      payment_code: z.string().exactOptional(),
    })
    .exactOptional(),
  shared_card: CreditCardSchema.exactOptional(),
})

export type PaymentInfo = z.infer<typeof PaymentInfoSchema>

export const PermissionSchema = z.string()

export type Permission = z.infer<typeof PermissionSchema>

export const PermissionListSchema = z.object({
  meta: PagingMetaSchema.exactOptional(),
  permissions: z.array(PermissionSchema).exactOptional(),
})

export type PermissionList = z.infer<typeof PermissionListSchema>

export const PopularLanguagePairsSchema = z.object({
  pairs: z.array(LanguagePairSchema).exactOptional(),
})

export type PopularLanguagePairs = z.infer<typeof PopularLanguagePairsSchema>

export const ProfilePictureUploadSchema = z.object({
  profile_picture: z
    .file()
    .meta({ description: 'Profile picture file contents. Accepted extensions are png, jpg.' }),
})

export type ProfilePictureUpload = z.infer<typeof ProfilePictureUploadSchema>

export const ProjectCompletionReportSchema = z.object({
  admin_user_id: z.number().meta({ description: "Assigned admin's user id" }).exactOptional(),
  completion_report_data: z.array(InvitedVendorsByLanguageSchema).exactOptional(),
  id: z.number().meta({ description: 'internal id of the project' }).exactOptional(),
  quote_id: z.number().meta({ description: 'quote id of the project' }).exactOptional(),
})

export type ProjectCompletionReport = z.infer<typeof ProjectCompletionReportSchema>

export const ProjectIdSchema = z.object({
  'internal-id': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  'public-id': z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ProjectId = z.infer<typeof ProjectIdSchema>

export const ProjectInSearchSchema = z.intersection(
  ProjectSchema,
  z.object({ search_result_reason: z.string().exactOptional() }),
)

export type ProjectInSearch = z.infer<typeof ProjectInSearchSchema>

export const ProjectLaunchResponseEnumSchema = z.literal('started')

export type ProjectLaunchResponseEnum = z.infer<typeof ProjectLaunchResponseEnumSchema>

export const ProjectLaunchResponseSchema = z.object({
  status: ProjectLaunchResponseEnumSchema.exactOptional(),
})

export type ProjectLaunchResponse = z.infer<typeof ProjectLaunchResponseSchema>

export const ProjectListSchema = z.object({
  meta: PagingMetaSchema.exactOptional(),
  projects: z.array(ProjectSchema).exactOptional(),
})

export type ProjectList = z.infer<typeof ProjectListSchema>

export const ProjectPaymentSchema = z.object({
  bin: z
    .string()
    .meta({
      description:
        'Last 4 digits of the credit card you are using one-time. This parameter is only required when stripe_token is provided.',
    })
    .exactOptional(),
  budget_code: z
    .string()
    .meta({ description: 'Optional with corporate accounts. Not available for others.' })
    .exactOptional(),
  card_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Optional. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin.',
    })
    .exactOptional(),
  payment_code: z
    .string()
    .meta({ description: 'Optional. `corporate` payment method requires this.s' })
    .exactOptional(),
  payment_method: z
    .enum(['corporate', 'client', 'app', 'credit', 'corporate_card'])
    .meta({
      description:
        "Optional. Determines which method to use for payment. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin. `corporate` method follows corporate account policy automatically, either follows invoicing flow or automatically charges corporate's primary card.",
    })
    .exactOptional(),
  stripe_token: z
    .string()
    .meta({
      description:
        'This is required if you are using a one-time credit card. This is the token generted from frontend via Stripe SDK. If you are using a one-time card with `stripe_token`, you must also provide `bin`, last 4 digits of the card.',
    })
    .exactOptional(),
})

export type ProjectPayment = z.infer<typeof ProjectPaymentSchema>

export const ProjectUpdateSchema = z.object({
  callback_url: z
    .string()
    .meta({
      description:
        "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
    })
    .exactOptional(),
  coupon_code: z.string().meta({ description: 'Coupon code to redeem' }).exactOptional(),
  custom: z
    .array(z.string())
    .meta({
      description:
        'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
    })
    .exactOptional(),
  source_language: z.string().exactOptional(),
  'target_languages[]': z.array(z.string()).exactOptional(),
})

export type ProjectUpdate = z.infer<typeof ProjectUpdateSchema>

export const QaEntrySchema = z.object({
  category: z.string().exactOptional(),
  comment: z.string().exactOptional(),
  docId: z.string().exactOptional(),
  editorLink: z.string().exactOptional(),
  end: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  inSource: z.boolean().exactOptional(),
  isCurrent: z.boolean().exactOptional(),
  module: z.string().exactOptional(),
  projectId: SimpleModelSchema.exactOptional(),
  severity: z.string().exactOptional(),
  source: z.string().exactOptional(),
  sourceLanguage: SimpleModelSchema.exactOptional(),
  start: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  state: z.string().exactOptional(),
  targetLanguage: SimpleModelSchema.exactOptional(),
  translation: z.string().exactOptional(),
  uniqueKey: z.string().exactOptional(),
  vendor: SimpleModelSchema.exactOptional(),
})

export type QaEntry = z.infer<typeof QaEntrySchema>

export const QaFilterSchema = z.object({
  budget_codes: z.array(z.string()).exactOptional(),
  categories: z.array(z.string()).exactOptional(),
  clients: z.array(z.number()).exactOptional(),
  date_from: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  date_to: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  documents: z.array(z.number()).exactOptional(),
  projects: z.array(z.number()).exactOptional(),
  severities: z.array(z.string()).exactOptional(),
  source_languages: z.array(z.string()).exactOptional(),
  subjects: z.array(z.string()).exactOptional(),
  target_languages: z.array(z.string()).exactOptional(),
  vendors: z.array(z.number()).exactOptional(),
})

export type QaFilter = z.infer<typeof QaFilterSchema>

export const QaWarningsSchema = z.object({ report: z.array(QaEntrySchema).exactOptional() })

export type QaWarnings = z.infer<typeof QaWarningsSchema>

export const RegeneratePreviewResponseSchema = z.object({
  link: HrefSchema.exactOptional(),
  source: z.string().exactOptional(),
})

export type RegeneratePreviewResponse = z.infer<typeof RegeneratePreviewResponseSchema>

export const ReportContentSchema = z.object({
  activity_type: z.string().meta({ description: 'Activity Type' }).exactOptional(),
  message: z.string().meta({ description: 'Report Message' }).exactOptional(),
})

export type ReportContent = z.infer<typeof ReportContentSchema>

export const ReportFilterSchema = z.object({
  budget_code: z
    .string()
    .meta({ description: 'budget code filter. valid for corporate accounts only.' })
    .exactOptional(),
  date_from: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  date_to: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  source_languages: z
    .array(z.string())
    .meta({ description: 'List of source language codes.' })
    .exactOptional(),
  target_languages: z
    .array(z.string())
    .meta({ description: 'List of target language codes.' })
    .exactOptional(),
  users: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({ description: 'List of corporate user IDs. Valid for corporate accounts only.' })
    .exactOptional(),
})

export type ReportFilter = z.infer<typeof ReportFilterSchema>

export const ResponsivitySchema = z.object({
  invited: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  month: z.string().exactOptional(),
  notEntered: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  onlyEntered: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  score: z.float32().exactOptional(),
  week: z.string().exactOptional(),
  worked: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Responsivity = z.infer<typeof ResponsivitySchema>

export const ResponsivityListSchema = z.object({
  links: LinksMetaSchema.exactOptional(),
  responsivity: z.array(ResponsivitySchema).exactOptional(),
})

export type ResponsivityList = z.infer<typeof ResponsivityListSchema>

export const SalesActivitySchema = z.object({
  body: z.string().exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'timestamp' })
    .exactOptional(),
  created_by: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type SalesActivity = z.infer<typeof SalesActivitySchema>

export const SalesActivitiesSchema = z.object({
  activities: z.array(SalesActivitySchema).exactOptional(),
})

export type SalesActivities = z.infer<typeof SalesActivitiesSchema>

export const SalesActivityTypeSchema = z.enum(['EMAIL', 'NOTE', 'INCOMING_EMAIL', 'TASK'])

export type SalesActivityType = z.infer<typeof SalesActivityTypeSchema>

export const StringTranslationStateSchema = z.enum(['Approved', 'Translated'])

export type StringTranslationState = z.infer<typeof StringTranslationStateSchema>

export const StringInSearchSchema = z.object({
  file_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  internal_project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  last_updated: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
    })
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  search_score: z.float32().exactOptional(),
  source: z.string().exactOptional(),
  status: StringTranslationStateSchema.exactOptional(),
  string_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  target: z.string().exactOptional(),
  targets: z.array(z.string()).exactOptional(),
  tm_name: z.string().exactOptional(),
  type: z
    .enum(['LOCAL_PROJECT', 'IMPORTED_TM'])
    .meta({
      description:
        'String search result typ from ZNT. Options are LOCAL_PROJECT, IMPORTED_TM. Imported TM results should probably not be visible to end users.',
    })
    .exactOptional(),
})

export type StringInSearch = z.infer<typeof StringInSearchSchema>

export const SearchEverywhereResultSchema = z.object({
  meta: PagingMetaSchema.exactOptional(),
  result: z
    .object({
      documents: z.array(DocumentInSearchSchema).exactOptional(),
      projects: z.array(ProjectInSearchSchema).exactOptional(),
      strings: z.array(StringInSearchSchema).exactOptional(),
    })
    .exactOptional(),
})

export type SearchEverywhereResult = z.infer<typeof SearchEverywhereResultSchema>

export const SingleStringSchema = z.object({
  content: z.string().meta({ description: 'source string content' }).exactOptional(),
  file_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z.string().exactOptional(),
})

export type SingleString = z.infer<typeof SingleStringSchema>

export const VendorEarningStatsSchema = z.object({
  total: z
    .float32()
    .meta({ description: 'total amount of USD that this user has earned in the platform so far.' })
    .exactOptional(),
})

export type VendorEarningStats = z.infer<typeof VendorEarningStatsSchema>

export const VendorProjectStatsSchema = z.object({
  invited: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'total number of projects that this user was invited to. TODO this key is to replace "total" key due to naming ambiguity.',
    })
    .exactOptional(),
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'total number of projects that this user was invited to.' })
    .exactOptional(),
  worked: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'total number of projects that this user actually worked on.' })
    .exactOptional(),
})

export type VendorProjectStats = z.infer<typeof VendorProjectStatsSchema>

export const VendorWordStatsSchema = z.object({
  approved: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'total number of words that this user has approved so far.' })
    .exactOptional(),
  translated: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'total number of words that this user has translated so far.' })
    .exactOptional(),
})

export type VendorWordStats = z.infer<typeof VendorWordStatsSchema>

export const VendorStatsSchema = z.object({
  earnings: VendorEarningStatsSchema.exactOptional(),
  projects: VendorProjectStatsSchema.exactOptional(),
  words: VendorWordStatsSchema.exactOptional(),
})

export type VendorStats = z.infer<typeof VendorStatsSchema>

export const StatsSchema = z.object({
  client: ClientStatsSchema.exactOptional(),
  vendor: VendorStatsSchema.exactOptional(),
})

export type Stats = z.infer<typeof StatsSchema>

export const StringTranslationSchema = z.object({
  content: z.string().meta({ description: 'source string content' }).exactOptional(),
  id: z.string().exactOptional(),
  state: StringTranslationStateSchema.exactOptional(),
})

export type StringTranslation = z.infer<typeof StringTranslationSchema>

export const StringWithTranslationsSchema = z.intersection(
  SingleStringSchema,
  z.object({ translations: z.record(z.string(), StringTranslationSchema).exactOptional() }),
)

export type StringWithTranslations = z.infer<typeof StringWithTranslationsSchema>

export const StringListSchema = z.object({
  meta: PagingMetaSchema.exactOptional(),
  translations: z.array(StringWithTranslationsSchema).exactOptional(),
})

export type StringList = z.infer<typeof StringListSchema>

export const StyleGuideSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  links: DocumentLinksSchema.exactOptional(),
  name: z.string().exactOptional(),
  uploaded_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix epoch time' })
    .exactOptional(),
})

export type StyleGuide = z.infer<typeof StyleGuideSchema>

export const StyleGuideListSchema = z.object({
  meta: PagingMetaSchema.exactOptional(),
  styleguides: z.array(StyleGuideSchema).exactOptional(),
})

export type StyleGuideList = z.infer<typeof StyleGuideListSchema>

export const StyleGuideUploadRequestSchema = z.object({
  styleguides: z
    .file()
    .meta({
      description:
        'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
    }),
})

export type StyleGuideUploadRequest = z.infer<typeof StyleGuideUploadRequestSchema>

export const SurveyAnswerSchema = z.object({
  answer: z.string().exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  question_answer_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  question_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SurveyAnswer = z.infer<typeof SurveyAnswerSchema>

export const SurveyAnswersSchema = z.object({
  answers: z.array(SurveyAnswerSchema).exactOptional(),
})

export type SurveyAnswers = z.infer<typeof SurveyAnswersSchema>

export const SurveyQuestionSchema = z.object({
  answers: z.array(SimpleModelSchema).exactOptional(),
  question: z
    .object({
      enabled: z.boolean().exactOptional(),
      format: z.string().exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      question: z.string().exactOptional(),
      text: z.string().exactOptional(),
    })
    .exactOptional(),
  question_answers: z.array(SimpleModelSchema).exactOptional(),
})

export type SurveyQuestion = z.infer<typeof SurveyQuestionSchema>

export const SurveyQuestionsSchema = z.array(SurveyQuestionSchema)

export type SurveyQuestions = z.infer<typeof SurveyQuestionsSchema>

export const SuspendUserRequestSchema = z.object({
  reason: z.string().meta({ description: 'Suspension reason for vendor' }).exactOptional(),
})

export type SuspendUserRequest = z.infer<typeof SuspendUserRequestSchema>

export const TokenSchema = z.object({
  access_token: z.string().exactOptional(),
  expires_in: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  refresh_token: z.string().exactOptional(),
  scope: z.string().exactOptional(),
  token_type: z.string().exactOptional(),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Token = z.infer<typeof TokenSchema>

export const TokenErrorSchema = z.intersection(
  ErrorSchema,
  z.object({
    account_status: z
      .enum([
        'registered',
        'email_confirmed',
        'deleted',
        'suspended',
        'rejected',
        'approved',
        'resume',
        'webinar',
        'course',
      ])
      .exactOptional(),
  }),
)

export type TokenError = z.infer<typeof TokenErrorSchema>

export const TokenRequestSchema = z.object({
  grant_type: z
    .string()
    .meta({
      description:
        "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
    }),
  password: z
    .string()
    .meta({ description: 'MW Account password (to be used in password grant type)' })
    .exactOptional(),
  refresh_token: z
    .string()
    .meta({ description: 'Refresh token value for refresh token flow.' })
    .exactOptional(),
  scope: z
    .string()
    .meta({ description: "Authorization scope. Use 'privileged' for private endpoints." }),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Value for user_id grant type flow.' })
    .exactOptional(),
  username: z
    .string()
    .meta({ description: 'MW Account email (to be used in password grant type)' })
    .exactOptional(),
})

export type TokenRequest = z.infer<typeof TokenRequestSchema>

export const TranslationMemoryUnitSchema = z.object({
  sourceLanguage: z.string().exactOptional(),
  sourceText: z.string().exactOptional(),
  targetLanguage: z.string().exactOptional(),
  targetText: z.string().exactOptional(),
})

export type TranslationMemoryUnit = z.infer<typeof TranslationMemoryUnitSchema>

export const UpdatePaymentInfoSchema = z.intersection(
  AddressSchema,
  z.object({
    bin: z.string().exactOptional(),
    save_as_corporate_primary: z.boolean().exactOptional(),
    share_with_corporate_users: z.boolean().exactOptional(),
    stripeToken: z.string().exactOptional(),
  }),
)

export type UpdatePaymentInfo = z.infer<typeof UpdatePaymentInfoSchema>

export const UseAsDraftPayloadSchema = z.object({
  fromFileId: z.number().exactOptional(),
  fromManualTranslationFileId: z.number().exactOptional(),
  toManualTranslationFileId: z.number().exactOptional(),
})

export type UseAsDraftPayload = z.infer<typeof UseAsDraftPayloadSchema>

export const UseAsRegularPayloadSchema = z.object({
  allowOriginalFilePreview: z.boolean().exactOptional(),
  allowReviewInManualEditor: z.boolean().exactOptional(),
  disableInvitations: z.boolean().exactOptional(),
  fromManualTranslationFileId: z.number().exactOptional(),
  hideNumbers: z.boolean().exactOptional(),
  recreate: z.boolean().exactOptional(),
})

export type UseAsRegularPayload = z.infer<typeof UseAsRegularPayloadSchema>

export const UserGroupListSchema = z.object({
  meta: PagingMetaSchema.exactOptional(),
  user_groups: z.array(UserGroupSchema).exactOptional(),
})

export type UserGroupList = z.infer<typeof UserGroupListSchema>

export const UserListSchema = z.object({
  meta: PagingMetaSchema.exactOptional(),
  users: z.array(UserSchema).exactOptional(),
})

export type UserList = z.infer<typeof UserListSchema>

export const UserUpdateContentSchema = z.intersection(
  AddressSchema,
  z.object({
    birthday: z.iso.date().exactOptional(),
    email: z.string().meta({ description: 'Optional. User e-mail.' }).exactOptional(),
    first_name: z.string().meta({ description: 'Optional. User first name.' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Optional. ID of the user being updated.' })
      .exactOptional(),
    last_name: z.string().meta({ description: 'Optional. User last name.' }).exactOptional(),
    notifications: z
      .object({
        phone_number: z.string().meta({ description: 'User phone number' }).exactOptional(),
        sms_enabled: z
          .boolean()
          .meta({ description: 'User sms notification setting' })
          .exactOptional(),
      })
      .meta({ description: 'Notification settings' })
      .exactOptional(),
    notify: z
      .boolean()
      .meta({
        description:
          'Notify new user account creation with login information and MotaWord introduction.',
      })
      .exactOptional(),
    paypal_email: z
      .string()
      .meta({ description: 'Optional. Vendor paypal e-mail' })
      .exactOptional(),
    require_1099: z
      .boolean()
      .meta({
        description: 'Optional. Whether this vendor requires 1099 form in US for their earnings.',
      })
      .exactOptional(),
    user_groups: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'A list of user group IDs' })
      .exactOptional(),
  }),
)

export type UserUpdateContent = z.infer<typeof UserUpdateContentSchema>

export const UsersReportSchema = z.object({
  meta: PagingMetaSchema.exactOptional(),
  report: z
    .array(
      z.object({
        currency: z.string().exactOptional(),
        spending: z.float32().exactOptional(),
        user: UserSchema.exactOptional(),
        word_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type UsersReport = z.infer<typeof UsersReportSchema>

export const VendorWithNeedsSchema = z.object({
  matchedNeeds: z.array(FileNeedsVendorSchema).exactOptional(),
  userId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type VendorWithNeeds = z.infer<typeof VendorWithNeedsSchema>

export const VendorInvitationListSchema = z.object({
  vendors: z.array(VendorWithNeedsSchema).exactOptional(),
})

export type VendorInvitationList = z.infer<typeof VendorInvitationListSchema>

export const VendorTagSchema = z.object({
  color: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type VendorTag = z.infer<typeof VendorTagSchema>

export const WebhookSchema = z.object({
  callback_url: z
    .string()
    .meta({
      description:
        "Webhook URL. We will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
    })
    .exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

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

export const getHandler = defineHandler({ response: z.object({}) })

export const getAsyncDownloadHandler = defineHandler({
  query: z.object({ async_request_key: z.string() }),
})

export const getBlogsHandler = defineHandler({
  query: z.object({
    locale: z.string().exactOptional(),
    fallback: z.stringbool().exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    per_page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
  }),
  response: BlogArticleListSchema,
})

export const deleteCacheKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: OperationStatusSchema,
})

export const getCommissionsHandler = defineHandler({ response: CommissionListSchema })

export const postCommissionsHandler = defineHandler({
  json: ReportFilterSchema,
  response: CommissionListSchema,
})

export const getContinuousProjectsHandler = defineHandler({
  query: z.object({ type: z.literal('active').nullable().default('active').exactOptional() }),
  response: ContinuousProjectsListSchema,
})

export const postContinuousProjectsHandler = defineHandler({
  json: ContinuousProjectSchema,
  response: ContinuousProjectSchema,
})

export const getContinuousProjectsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ContinuousProjectSchema,
})

export const postContinuousProjectsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: ContinuousProjectUpdateContentSchema,
  response: ContinuousProjectSchema,
})

export const deleteContinuousProjectsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const getContinuousProjectsIdAnalyticsTokenHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: AnalyticsTokenSchema,
})

export const postContinuousProjectsIdCollectAnalyticsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: AnalyticsCollectionSchema,
  response: OperationStatusSchema,
})

export const postContinuousProjectsIdCompleteHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const postContinuousProjectsIdDocumentsQuoteHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: GetQuotesForDocumentsBodySchema,
  response: ProjectListSchema,
})

export const postContinuousProjectsIdDocumentsDocumentIdCompleteHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    documentId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: OperationStatusSchema,
})

export const postContinuousProjectsIdDocumentsDocumentIdQuoteHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    documentId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: ProjectListSchema,
})

export const postContinuousProjectsIdLanguagesQuoteHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: GetQuotesForLanguagesBodySchema,
  response: ProjectListSchema,
})

export const postContinuousProjectsIdLanguagesTargetLanguageCompleteHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), targetLanguage: z.string() }),
  response: OperationStatusSchema,
})

export const postContinuousProjectsIdLanguagesTargetLanguageQuoteHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), targetLanguage: z.string() }),
  response: ProjectListSchema,
})

export const getContinuousProjectsIdSubscriptionHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: SubscriptionSchema,
})

export const putContinuousProjectsIdSubscriptionHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const postContinuousProjectsIdSubscriptionHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const deleteContinuousProjectsIdSubscriptionHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: SubscriptionSchema,
})

export const putContinuousProjectsIdSubscriptionPaymentHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const postContinuousProjectsIdTranslateTargetLanguageHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), targetLanguage: z.string() }),
  json: InstantTranslationRequestSchema,
  response: InstantTranslationResultSchema,
})

export const getContinuousProjectsProjectIdDocumentsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ filterByLanguage: z.string().exactOptional() }),
  response: ContinuousProjectDocumentListSchema,
})

export const postContinuousProjectsProjectIdDocumentsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  json: AddOrUpdateDocumentRequestSchema,
  response: ContinuousProjectDocumentSchema,
})

export const postContinuousProjectsProjectIdDocumentsProgressHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  json: ContinuousProjectDocumentProgressBodySchema,
  response: ProgressSchema,
})

export const postContinuousProjectsProjectIdDocumentsStringsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  json: ContinuousProjectDocumentStringsBodySchema,
  response: StringListSchema,
})

export const getContinuousProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    documentId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: ContinuousProjectDocumentSchema,
})

export const postContinuousProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    documentId: z.coerce.bigint().pipe(z.int64()),
  }),
  json: AddOrUpdateDocumentRequestSchema,
  response: ContinuousProjectDocumentSchema,
})

export const getContinuousProjectsProjectIdDocumentsDocumentIdProgressHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    documentId: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ filterByLanguage: z.string().exactOptional() }),
  response: ProgressSchema,
})

export const getContinuousProjectsProjectIdDocumentsDocumentIdStringsHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    documentId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: StringListSchema,
})

export const getContinuousProjectsProjectIdInvoicesHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  response: ContinuousProjectInvoicesSchema,
})

export const getContinuousProjectsProjectIdProgressHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ filterByLanguage: z.string().exactOptional() }),
  response: ContinuousProjectProgressSchema,
})

export const getContinuousProjectsProjectIdStringsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  response: StringListSchema,
})

export const getContinuousProjectsProjectIdStringsCachedHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ flatten: z.stringbool().exactOptional() }),
  response: ContinuousProjectCacheSchema,
})

export const deleteContinuousProjectsProjectIdStringsCachedHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    locale: z.string().exactOptional(),
    file_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: OperationStatusSchema,
})

export const postContinuousProjectsProjectIdStringsRecacheTmsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    locale: z.string().exactOptional(),
    file_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: OperationStatusSchema,
})

export const getContinuousProjectsProjectIdWidgetsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  response: ActiveWidgetListSchema,
})

export const postContinuousProjectsProjectIdWidgetsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  json: ActiveWidgetSchema,
  response: ActiveWidgetSchema,
})

export const getContinuousProjectsProjectIdWidgetsWidgetIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    widgetId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: ActiveWidgetSchema,
})

export const postContinuousProjectsProjectIdWidgetsWidgetIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    widgetId: z.coerce.bigint().pipe(z.int64()),
  }),
  json: ActiveWidgetSchema,
  response: ActiveWidgetSchema,
})

export const deleteContinuousProjectsProjectIdWidgetsWidgetIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    widgetId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: OperationStatusSchema,
})

export const postContinuousProjectsProjectIdWidgetsWidgetIdResetTokenHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    widgetId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: ActiveWidgetSchema,
})

export const getCorporateHandler = defineHandler({ response: CorporateAccountSchema })

export const getCorporatePermissionsHandler = defineHandler({ response: PermissionListSchema })

export const getCorporateUserGroupsHandler = defineHandler({ response: UserGroupListSchema })

export const postCorporateUserGroupsHandler = defineHandler({
  json: UserGroupSchema,
  response: UserGroupSchema,
})

export const getCorporateUsersHandler = defineHandler({ response: UserListSchema })

export const postCorporateUsersHandler = defineHandler({
  json: UserUpdateContentSchema,
  response: UserSchema,
})

export const getCorporatesAllHandler = defineHandler({ response: z.array(CorporateAccountSchema) })

export const getCorporatesCorporateIdHandler = defineHandler({
  param: z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }),
  response: CorporateAccountSchema,
})

export const getCorporatesCorporateIdPermissionsHandler = defineHandler({
  param: z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }),
  response: PermissionListSchema,
})

export const getCorporatesCorporateIdUserGroupsHandler = defineHandler({
  param: z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }),
  response: UserGroupListSchema,
})

export const postCorporatesCorporateIdUserGroupsHandler = defineHandler({
  param: z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }),
  json: UserGroupSchema,
  response: UserGroupSchema,
})

export const getCorporatesCorporateIdUsersHandler = defineHandler({
  param: z.object({ corporateId: z.coerce.bigint().pipe(z.int64()) }),
  response: UserListSchema,
})

export const deleteDeleteAccountHandler = defineHandler({ response: OperationStatusSchema })

export const getDocumentsHandler = defineHandler({
  query: z.object({
    recent: z.stringbool().exactOptional(),
    search: z.string().exactOptional(),
    type_filter: z
      .enum([
        'ALL',
        'TEXT_DOCUMENTS',
        'PRESENTATIONS',
        'SPREADSHEETS',
        'PDFS',
        'IMAGES',
        'SUBTITLES',
        'DESIGNS',
        'LOCALIZATION',
        'WEB',
        'STYLE_GUIDES',
        'GLOSSARIES',
      ])
      .default('ALL')
      .exactOptional(),
    language_code: z.string().exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    order_by: z
      .enum(['id', 'updated_at', 'created_at', 'name'])
      .default('updated_at')
      .exactOptional(),
    order_type: ListOrderTypeSchema.default('desc').exactOptional(),
    'with[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['preview', 'editors'])),
      )
      .exactOptional(),
  }),
  response: DocumentListSchema,
})

export const getDocumentsSubjectsHandler = defineHandler({
  response: z.array(DocumentSubjectsSchema),
})

export const getDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ documentId: z.string() }),
  response: ContinuousProjectDocumentSchema,
})

export const getDocumentsDocumentIdProgressHandler = defineHandler({
  param: z.object({
    documentId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: ProgressSchema,
})

export const postDocumentsDocumentIdRegeneratePreviewHandler = defineHandler({
  param: z.object({ documentId: z.coerce.bigint().pipe(z.int64()) }),
  response: RegeneratePreviewResponseSchema,
})

export const getDocumentsDocumentIdSimilarsHandler = defineHandler({
  param: z.object({ documentId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    per_page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    'with[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['preview', 'editors'])),
      )
      .exactOptional(),
  }),
  response: DocumentListSchema,
})

export const postDocumentsDocumentIdUseAsDraftHandler = defineHandler({
  param: z.object({ documentId: z.coerce.bigint().pipe(z.int64()) }),
  json: UseAsDraftPayloadSchema,
  response: OperationStatusSchema,
})

export const postDocumentsDocumentIdUseAsRegularHandler = defineHandler({
  param: z.object({ documentId: z.coerce.bigint().pipe(z.int64()) }),
  json: UseAsRegularPayloadSchema,
  response: OperationStatusSchema,
})

export const postDowngradeProofreaderHandler = defineHandler({ response: OperationStatusSchema })

export const getEarningsHandler = defineHandler({ response: EarningsSchema })

export const getFormatsHandler = defineHandler({ response: z.object({}) })

export const postFreezeAccountHandler = defineHandler({ response: OperationStatusSchema })

export const getGlossaryHandler = defineHandler({ response: z.string() })

export const postGlossaryHandler = defineHandler({
  form: AccountGlossaryUploadRequestSchema,
  json: AccountGlossaryUploadRequestSchema,
  response: OperationStatusSchema,
})

export const getIntegrationsTokenHandler = defineHandler({ response: IntegrationsTokenSchema })

export const postInvitationVendorsHandler = defineHandler({
  json: z.array(FileNeedsVendorSchema),
  response: VendorInvitationListSchema,
})

export const getLanguagesHandler = defineHandler({ response: z.array(LanguageSchema) })

export const postLocationHandler = defineHandler({
  json: LocationUpdateContentSchema,
  response: OperationStatusSchema,
})

export const postMakeProofreaderHandler = defineHandler({ response: OperationStatusSchema })

export const getMeHandler = defineHandler({ response: UserSchema })

export const postMeHandler = defineHandler({ json: UserUpdateContentSchema, response: UserSchema })

export const postMlDeliveryPredictionHandler = defineHandler({
  json: DeliveryPredictionPayloadSchema,
  response: DeliveryPredictionResponseSchema,
})

export const postNotificationsSubscribeHandler = defineHandler({
  json: NotificationSubscriptionSchema,
  response: OperationStatusSchema,
})

export const postNotificationsUnsubscribeHandler = defineHandler({
  json: NotificationSubscriptionSchema,
  response: OperationStatusSchema,
})

export const postPamChatHandler = defineHandler({
  json: PamMessageSchema,
  response: OperationStatusSchema,
})

export const getPamProfilesClientClientIdHandler = defineHandler({
  param: z.object({ clientId: z.coerce.bigint().pipe(z.int64()) }),
  response: ClientProfileSchema,
})

export const getPamProjectsProjectIdCompletionReportHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  response: ProjectCompletionReportSchema,
})

export const postPasswordHandler = defineHandler({
  json: PasswordUpdateContentSchema,
  response: OperationStatusSchema,
})

export const getPaymentHandler = defineHandler({ response: PaymentInfoSchema })

export const postPaymentHandler = defineHandler({
  json: UpdatePaymentInfoSchema,
  response: PaymentInfoSchema,
})

export const postPaymentResetCorporatePaymentCodeHandler = defineHandler({
  response: CreditCardSchema,
})

export const postPaymentToggleCorporateAutoChargeHandler = defineHandler({
  response: OperationStatusSchema,
})

export const getPaymentCardIdHandler = defineHandler({
  param: z.object({ cardId: z.coerce.bigint().pipe(z.int64()) }),
  response: CreditCardSchema,
})

export const deletePaymentCardIdDeleteHandler = defineHandler({
  param: z.object({ cardId: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const postPaymentCardIdResetPaymentCodeHandler = defineHandler({
  param: z.object({ cardId: z.coerce.bigint().pipe(z.int64()) }),
  response: CreditCardSchema,
})

export const getPermissionsHandler = defineHandler({ response: PermissionListSchema })

export const postProfilePictureHandler = defineHandler({
  form: ProfilePictureUploadSchema,
  json: ProfilePictureUploadSchema,
  response: OperationStatusSchema,
})

export const getProjectsHandler = defineHandler({
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    'status[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          ProjectStatusSchema.meta({
            description:
              'progress-related project status enums are not supported, such as "translated", "proofread".',
          }),
        ),
      )
      .exactOptional(),
    with_pending: z.stringbool().default(true).exactOptional(),
    with_started: z.stringbool().default(true).exactOptional(),
    with_completed: z.stringbool().default(true).exactOptional(),
    order_by: z.enum(['id', 'status', 'delivery', 'price']).default('id').exactOptional(),
    order_type: ListOrderTypeSchema.default('desc').exactOptional(),
    'with[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['client', 'vendor'])),
      )
      .exactOptional(),
  }),
  response: ProjectListSchema,
})

export const postProjectsHandler = defineHandler({
  form: z.object({
    callback_url: z
      .string()
      .meta({
        description:
          "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
      })
      .exactOptional(),
    coupon_code: z.string().meta({ description: 'Coupon code to redeem' }).exactOptional(),
    custom: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value.',
      })
      .exactOptional(),
    'documents[]': z
      .file()
      .meta({
        description:
          'Optional. You can add as many files as you want in documents[] parameter. Or you add your documents later in separate calls.',
      })
      .exactOptional(),
    'glossaries[]': z
      .file()
      .meta({ description: 'Optional. Only one glossary is supported at the moment.' })
      .exactOptional(),
    source_language: z.string().exactOptional(),
    'styleguides[]': z
      .file()
      .meta({
        description:
          'Optional. You can add as many files as you want in styleguides[] parameter. Or you add your style guides later in separate calls.',
      })
      .exactOptional(),
    'target_languages[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: NewProjectSchema,
  response: ProjectSchema,
})

export const getProjectsFromInternalIdProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  response: ProjectIdSchema,
})

export const getProjectsVendorHandler = defineHandler({
  query: z.object({
    joined: z.stringbool().exactOptional(),
    completed: z.stringbool().exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
  }),
  response: ProjectListSchema,
})

export const getProjectsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    'with[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['client', 'vendor', 'score'])),
      )
      .exactOptional(),
  }),
  response: ProjectSchema,
})

export const putProjectsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    callback_url: z
      .string()
      .meta({
        description:
          "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
      })
      .exactOptional(),
    coupon_code: z.string().meta({ description: 'Coupon code to redeem' }).exactOptional(),
    custom: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
      })
      .exactOptional(),
    source_language: z.string().exactOptional(),
    'target_languages[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: ProjectUpdateSchema,
  response: ProjectSchema,
})

export const deleteProjectsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const postProjectsIdAssignCmHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: CMSchema,
  response: OperationStatusSchema,
})

export const getProjectsIdCallbackActionTypeHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    actionType: z.enum(['translated', 'proofread', 'completed']),
  }),
  response: CallbackResultSchema,
})

export const postProjectsIdCancelHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: CancelProjectRequestSchema,
  response: OperationStatusSchema,
})

export const postProjectsIdDeliverHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const getProjectsIdDownloadHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getProjectsIdDownloadLanguageHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), language: z.string() }),
})

export const postProjectsIdEmailQuoteHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const getProjectsIdInvoiceHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: InvoiceSchema,
})

export const getProjectsIdInvoiceHtmlHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getProjectsIdInvoicePdfHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const postProjectsIdLaunchHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: ProjectPaymentSchema,
  response: ProjectLaunchResponseSchema,
})

export const postProjectsIdPackageHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional() }),
})

export const getProjectsIdPackageCheckHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ key: z.string().exactOptional() }),
  response: PackageStatusSchema,
})

export const postProjectsIdPackageLanguageHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), language: z.string() }),
  query: z.object({ async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional() }),
  response: PackageSchema,
})

export const getProjectsIdProgressHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  response: ProgressSchema,
})

export const postProjectsIdRecreateHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const postProjectsIdReportsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: ReportContentSchema,
  response: OperationStatusSchema,
})

export const getProjectsIdSalesActivitiesHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    excludeOwner: z.string().exactOptional(),
    type: SalesActivityTypeSchema.exactOptional(),
  }),
  response: SalesActivitiesSchema,
})

export const postProjectsIdSalesActivitiesHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    subject: z.string().exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    type: z.string().meta({ description: 'Activity Type' }).exactOptional(),
  }),
  json: NewSalesActivitySchema,
  response: OperationStatusSchema,
})

export const getProjectsIdWebhooksHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ProjectSchema,
})

export const putProjectsIdWebhooksHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: WebhookSchema,
  response: ProjectSchema,
})

export const postProjectsIdWebhooksHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: WebhookSchema,
  response: ProjectSchema,
})

export const deleteProjectsIdWebhooksHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const getProjectsProjectIdActivitiesHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
  }),
  response: ActivityListSchema,
})

export const getProjectsProjectIdActivitiesActivityIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    activityId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: ActivitySchema,
})

export const postProjectsProjectIdActivitiesActivityIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    activityId: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
    comment: z.string().meta({ description: 'Comment text.' }),
    commented_at: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'Unix epoch time' })
      .exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    links: CommentLinksSchema.exactOptional(),
  }),
  json: CommentSchema,
  response: CommentSchema,
})

export const getProjectsProjectIdActivitiesActivityIdCommentsHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    activityId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: CommentListSchema,
})

export const getProjectsProjectIdCommentsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
  }),
  response: CommentListSchema,
})

export const getProjectsProjectIdDocumentsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    'with[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['preview', 'editors'])),
      )
      .exactOptional(),
  }),
  response: DocumentListSchema,
})

export const postProjectsProjectIdDocumentsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    'documents[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({ description: 'You can add as many files as you want in documents[] parameter.' })
      .exactOptional(),
    'schemes[]': z
      .string()
      .meta({
        description:
          'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
      })
      .exactOptional(),
    'source-links[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            name: z.string().exactOptional(),
            size: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ description: 'file size in bytes. optional.' })
              .exactOptional(),
            source: z
              .enum(['dropbox', 'googledrive', 'icloud'])
              .meta({
                description:
                  'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
              })
              .exactOptional(),
            url: z.url().exactOptional(),
          }),
        ),
      )
      .meta({
        description:
          'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
      })
      .exactOptional(),
  }),
  json: DocumentUpdatesSchema,
  response: DocumentListSchema,
})

export const getProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    documentId: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    'with[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['preview', 'editors'])),
      )
      .exactOptional(),
  }),
  response: DocumentSchema,
})

export const postProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    documentId: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
    documents: z
      .file()
      .meta({
        description:
          'Single file data. The name is plural to provide a consistent naming convention.',
      })
      .exactOptional(),
    schemes: z
      .string()
      .meta({
        description:
          'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
      })
      .exactOptional(),
    'source-link': z
      .object({
        name: z.string().exactOptional(),
        size: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'file size in bytes. optional.' })
          .exactOptional(),
        source: z
          .enum(['dropbox', 'googledrive', 'icloud'])
          .meta({
            description:
              'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
          })
          .exactOptional(),
        url: z.url().exactOptional(),
      })
      .exactOptional(),
  }),
  json: DocumentUploadRequestSchema,
  response: DocumentSchema,
})

export const deleteProjectsProjectIdDocumentsDocumentIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    documentId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: OperationStatusSchema,
})

export const getProjectsProjectIdDocumentsDocumentIdDownloadHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    documentId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: z.string(),
})

export const getProjectsProjectIdDocumentsDocumentIdTranslationsHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    documentId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: StringListSchema,
})

export const getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageHandler =
  defineHandler({
    param: z.object({
      projectId: z.coerce.bigint().pipe(z.int64()),
      documentId: z.coerce.bigint().pipe(z.int64()),
      language: z.string(),
    }),
    query: z.object({ certified: z.stringbool().exactOptional() }),
  })

export const getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    documentId: z.coerce.bigint().pipe(z.int64()),
    language: z.string(),
  }),
  response: StringListSchema,
})

export const getProjectsProjectIdGlossariesHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  response: GlossaryListSchema,
})

export const postProjectsProjectIdGlossariesHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  form: GlossaryUploadRequestSchema,
  json: GlossaryUploadRequestSchema,
  response: GlossarySchema,
})

export const getProjectsProjectIdGlossariesGlossaryIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    glossaryId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: GlossarySchema,
})

export const putProjectsProjectIdGlossariesGlossaryIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    glossaryId: z.coerce.bigint().pipe(z.int64()),
  }),
  form: GlossaryUploadRequestSchema,
  json: GlossaryUploadRequestSchema,
  response: GlossarySchema,
})

export const deleteProjectsProjectIdGlossariesGlossaryIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    glossaryId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: OperationStatusSchema,
})

export const getProjectsProjectIdGlossariesGlossaryIdDownloadHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    glossaryId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: z.string(),
})

export const getProjectsProjectIdStringsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  response: StringListSchema,
})

export const postProjectsProjectIdStringsPackageHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    format: z.string().default('tmx').exactOptional(),
  }),
  response: AsyncOperationStatusSchema,
})

export const getProjectsProjectIdStringsPackageStatusHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ async_request_key: z.string() }),
  response: AsyncOperationStatusSchema,
})

export const postProjectsProjectIdStringsLanguageCodePackageHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()), languageCode: z.string() }),
  query: z.object({
    async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    format: z.string().default('tmx').exactOptional(),
  }),
  response: AsyncOperationStatusSchema,
})

export const getProjectsProjectIdStringsLanguageCodePackageStatusHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()), languageCode: z.string() }),
  query: z.object({ async_request_key: z.string() }),
  response: AsyncOperationStatusSchema,
})

export const getProjectsProjectIdStringsLanguageHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()), language: z.string() }),
  response: StringListSchema,
})

export const getProjectsProjectIdStyleguidesHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    'with[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('preview')),
      )
      .exactOptional(),
  }),
  response: StyleGuideListSchema,
})

export const postProjectsProjectIdStyleguidesHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  form: StyleGuideUploadRequestSchema,
  json: StyleGuideUploadRequestSchema,
  response: StyleGuideListSchema,
})

export const getProjectsProjectIdStyleguidesStyleGuideIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    styleGuideId: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    'with[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('preview')),
      )
      .exactOptional(),
  }),
  response: StyleGuideSchema,
})

export const putProjectsProjectIdStyleguidesStyleGuideIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    styleGuideId: z.coerce.bigint().pipe(z.int64()),
  }),
  form: StyleGuideUploadRequestSchema,
  json: StyleGuideUploadRequestSchema,
  response: StyleGuideSchema,
})

export const deleteProjectsProjectIdStyleguidesStyleGuideIdHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    styleGuideId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: OperationStatusSchema,
})

export const getProjectsProjectIdStyleguidesStyleGuideIdDownloadHandler = defineHandler({
  param: z.object({
    projectId: z.coerce.bigint().pipe(z.int64()),
    styleGuideId: z.coerce.bigint().pipe(z.int64()),
  }),
  response: z.string(),
})

export const getProjectsProjectIdTranslationsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  response: StringListSchema,
})

export const getProjectsProjectIdTranslationsLanguageHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()), language: z.string() }),
  response: StringListSchema,
})

export const getProjectsProjectIdVendorsHandler = defineHandler({
  param: z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }),
  response: UserListSchema,
})

export const postReportsFilterHandler = defineHandler({
  json: FilterDatesSchema,
  response: FilterContentsSchema,
})

export const postReportsLanguagePairsHandler = defineHandler({
  json: ReportFilterSchema,
  response: LanguagePairsReportSchema,
})

export const postReportsProjectsHandler = defineHandler({
  json: ReportFilterSchema,
  response: ProjectListSchema,
})

export const postReportsQaHandler = defineHandler({
  json: QaFilterSchema,
  response: QaWarningsSchema,
})

export const postReportsUsersHandler = defineHandler({
  json: ReportFilterSchema,
  response: UsersReportSchema,
})

export const postResendEmailConfirmationHandler = defineHandler({
  response: z.intersection(
    OperationStatusSchema,
    z.object({
      status: z.enum(['success', 'already_confirmed']).default('success').exactOptional(),
    }),
  ),
})

export const getResponsivityHandler = defineHandler({
  query: z.object({ period: z.enum(['monthly', 'weekly']).default('monthly').exactOptional() }),
  response: ResponsivityListSchema,
})

export const getSearchHandler = defineHandler({
  query: z.object({
    query: z.string(),
    'include[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['projects', 'documents', 'strings'])),
      )
      .exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
  }),
  response: SearchEverywhereResultSchema,
})

export const postSearchDocumentsReindexHandler = defineHandler({
  response: AsyncOperationStatusSchema,
})

export const getSearchDocumentsReindexStatusHandler = defineHandler({
  query: z.object({ async_request_key: z.string() }),
  response: AsyncOperationStatusSchema,
})

export const getStatsHandler = defineHandler({ response: StatsSchema })

export const getStatsCommissionsHandler = defineHandler({ response: CommissionStatsSchema })

export const postStatsCommissionsHandler = defineHandler({
  json: ReportFilterSchema,
  response: CommissionStatsSchema,
})

export const getStatsPopularPairsHandler = defineHandler({ response: PopularLanguagePairsSchema })

export const getStatsProjectsHandler = defineHandler({ response: ClientProjectStatsSchema })

export const getStatsStringsHandler = defineHandler({ response: ClientStringStatsSchema })

export const getStringsHandler = defineHandler({
  query: z.object({
    source_language: z.string().exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: ClientStringsSchema,
})

export const putStringsHandler = defineHandler({
  json: TranslationMemoryUnitSchema,
  response: OperationStatusSchema,
})

export const postStringsHandler = defineHandler({
  json: DeprecatedStringTranslationContentSchema,
  response: MachineTranslatedStringsSchema,
})

export const postStringsLanguageCodePackageHandler = defineHandler({
  param: z.object({ languageCode: z.string() }),
  query: z.object({
    async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    email: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
  }),
  response: AsyncOperationStatusSchema,
})

export const getStringsLanguageCodePackageStatusHandler = defineHandler({
  param: z.object({ languageCode: z.string() }),
  query: z.object({ async_request_key: z.string() }),
  response: AsyncOperationStatusSchema,
})

export const getStyleguideHandler = defineHandler({ response: z.string() })

export const postStyleguideHandler = defineHandler({
  form: AccountStyleGuideUploadRequestSchema,
  json: AccountStyleGuideUploadRequestSchema,
  response: OperationStatusSchema,
})

export const getSurveysScopeTypeHandler = defineHandler({
  param: z.object({ scope: z.string(), type: z.string() }),
  query: z.object({
    attach_answers_for_project: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: SurveyQuestionsSchema,
})

export const postSurveysScopeTypeHandler = defineHandler({
  param: z.object({ scope: z.string(), type: z.string() }),
  json: SurveyAnswersSchema,
  response: OperationStatusSchema,
})

export const getSwaggerHandler = defineHandler({})

export const postTokenHandler = defineHandler({
  form: z.object({
    grant_type: z
      .string()
      .meta({
        description:
          "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
      }),
    password: z
      .string()
      .meta({ description: 'MW Account password (to be used in password grant type)' })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({ description: 'Refresh token value for refresh token flow.' })
      .exactOptional(),
    scope: z
      .string()
      .meta({ description: "Authorization scope. Use 'privileged' for private endpoints." }),
    user_id: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'Value for user_id grant type flow.' })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'MW Account email (to be used in password grant type)' })
      .exactOptional(),
  }),
  json: TokenRequestSchema,
  response: TokenSchema,
})

export const postUnfreezeAccountHandler = defineHandler({ response: OperationStatusSchema })

export const getUserGroupsHandler = defineHandler({ response: UserGroupListSchema })

export const getUsersHandler = defineHandler({
  query: z.object({
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    user_type: z.enum(['vendor', 'all']).default('all').exactOptional(),
    search: z.string().exactOptional(),
    email: z.string().exactOptional(),
  }),
  response: UserListSchema,
})

export const postUsersHandler = defineHandler({
  query: z.object({ notify: z.stringbool().exactOptional() }),
  json: UserSchema,
  response: UserSchema,
})

export const postUsersAvailableVendorsHandler = defineHandler({
  query: z.object({
    'with[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('user')),
      )
      .exactOptional(),
  }),
  json: AvailableVendorsFilterSchema,
  response: UserListSchema,
})

export const postUsersFilterHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    order_by: z.string().exactOptional(),
    order: z.string().exactOptional(),
  }),
  json: FilterVendorRequestSchema,
  response: UserListSchema,
})

export const postUsersSendPasswordReminderHandler = defineHandler({
  json: EmailSchema,
  response: OperationStatusSchema,
})

export const getUsersTagsHandler = defineHandler({ response: z.array(VendorTagSchema) })

export const getUserIdHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: UserSchema,
})

export const postUserIdHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  json: UserUpdateContentSchema,
  response: UserSchema,
})

export const postUserIdApproveHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const deleteUserIdDeleteAccountHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const getUserIdDocumentsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    recent: z.stringbool().exactOptional(),
    search: z.string().exactOptional(),
    type_filter: z
      .enum([
        'ALL',
        'TEXT_DOCUMENTS',
        'PRESENTATIONS',
        'SPREADSHEETS',
        'PDFS',
        'IMAGES',
        'SUBTITLES',
        'DESIGNS',
        'LOCALIZATION',
        'WEB',
        'STYLE_GUIDES',
        'GLOSSARIES',
      ])
      .default('ALL')
      .exactOptional(),
    language_code: z.string().exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    order_by: z
      .enum(['id', 'updated_at', 'created_at', 'name'])
      .default('updated_at')
      .exactOptional(),
    order_type: ListOrderTypeSchema.default('desc').exactOptional(),
  }),
  response: DocumentListSchema,
})

export const postUserIdDowngradeProofreaderHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const getUserIdEarningsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: EarningsSchema,
})

export const postUserIdFreezeAccountHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const postUserIdMakeProofreaderHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const postUserIdNotificationsSubscribeHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  json: NotificationSubscriptionSchema,
  response: OperationStatusSchema,
})

export const postUserIdNotificationsUnsubscribeHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  json: NotificationSubscriptionSchema,
  response: OperationStatusSchema,
})

export const getUserIdPaymentHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: PaymentInfoSchema,
})

export const postUserIdPaymentHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  json: PaymentInfoSchema,
  response: OperationStatusSchema,
})

export const getUserIdPermissionsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: PermissionListSchema,
})

export const postUserIdProfilePictureHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  form: ProfilePictureUploadSchema,
  json: ProfilePictureUploadSchema,
  response: OperationStatusSchema,
})

export const getUserIdProjectsVendorHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    joined: z.stringbool().exactOptional(),
    completed: z.stringbool().exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
  }),
  response: ProjectListSchema,
})

export const postUserIdRejectHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const postUserIdResendEmailConfirmationHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.union([
    z.intersection(
      OperationStatusSchema,
      z.object({ status: z.literal('success').default('success').exactOptional() }),
    ),
    z.intersection(
      OperationStatusSchema,
      z.object({
        status: z.literal('already_confirmed').default('already_confirmed').exactOptional(),
      }),
    ),
  ]),
})

export const getUserIdResponsivityHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ period: z.enum(['monthly', 'weekly']).default('monthly').exactOptional() }),
  response: ResponsivityListSchema,
})

export const getUserIdStatsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: StatsSchema,
})

export const getUserIdStatsPopularPairsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: PopularLanguagePairsSchema,
})

export const getUserIdStatsProjectsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: ClientProjectStatsSchema,
})

export const postUserIdSuspendHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  json: SuspendUserRequestSchema,
  response: OperationStatusSchema,
})

export const postUserIdUnfreezeAccountHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: OperationStatusSchema,
})

export const getUserIdUserGroupsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  response: UserGroupListSchema,
})

export const postUserIdUserGroupsHandler = defineHandler({
  param: z.object({ userId: z.coerce.bigint().pipe(z.int64()) }),
  json: ActiveWidgetSchema,
  response: UserGroupListSchema,
})
