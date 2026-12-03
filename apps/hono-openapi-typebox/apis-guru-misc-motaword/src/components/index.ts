import { Type, type Static } from 'typebox'

export const AccountGlossaryUploadRequestSchema = Type.Object(
  {
    glossary: Type.String({
      description: 'Glossary file. Currently supported formats: .xlsx, .tbx',
    }),
  },
  { ref: 'AccountGlossaryUploadRequest' },
)

export type AccountGlossaryUploadRequest = Static<typeof AccountGlossaryUploadRequestSchema>

export const AccountStyleGuideUploadRequestSchema = Type.Object(
  {
    styleguide: Type.String({
      description: 'Style guide file. Currently supported formats: .pdf, .docx, .txt',
    }),
  },
  { ref: 'AccountStyleGuideUploadRequest' },
)

export type AccountStyleGuideUploadRequest = Static<typeof AccountStyleGuideUploadRequestSchema>

export const ActiveWidgetSchema = Type.Object(
  {
    allow_hash_in_url: Type.Optional(
      Type.Boolean({
        description:
          'When true, hash params are included in filenames. When false, params are ignored.',
      }),
    ),
    allow_query_in_url: Type.Optional(
      Type.Boolean({
        description:
          'When true, query params are included in filenames. When false, params are ignored.',
      }),
    ),
    auto_detect_source_language: Type.Optional(
      Type.Boolean({
        description:
          'When true, we will ignore the source language of your project and try to automatically detect the source language of the given content. This is especially useful in environments with unpredictable source contents, such as a chat environment.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    elements: Type.Optional(
      Type.String({ description: 'Continuous project exclusive elements and rules' }),
    ),
    follow_user: Type.Optional(
      Type.Boolean({
        description:
          'Specify whether we should follow the user around in your website and automatically translate pages.',
      }),
    ),
    force_cache_refresh_interval: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether to force-refresh local browser cache of your translations in certain period of times, no matter if there is a new activity in the project.',
      }),
    ),
    id: Type.Optional(Type.Integer()),
    language_mappings: Type.Optional(
      Type.String({ description: 'Continuous project language mappings' }),
    ),
    live: Type.Optional(
      Type.Boolean({
        description:
          'Whether ActiveJS should be considered live in an embedded site. Use `false` if you are still testing Active. Go to your Active dashboard and follow links to your website to actually test Active.',
      }),
    ),
    modify_links: Type.Optional(
      Type.Boolean({
        description:
          'We can automatically localize the same-domain URLs in your page. The way we localize the URL depends on urlMode configuration. We can either add/update the locale query parameter, or add/update the path of the URL.',
      }),
    ),
    name: Type.Optional(Type.String()),
    optimize_per_page: Type.Optional(
      Type.Boolean({
        description:
          'When true, Active ecosystem will optimize the script and data flows per page, rather than per project. This decreases the bandwidth usage per script, but makes translation publishing more complex and script serving per-page.',
      }),
    ),
    pages: Type.Optional(Type.String({ description: 'Continuous project page rules' })),
    path_regex: Type.Optional(Type.String({ description: 'Custom regex for path-type URL mode.' })),
    position: Type.Optional(
      Type.String({ description: 'Options are "bottom-left", "bottom-right", "in-place"' }),
    ),
    query_name: Type.Optional(
      Type.String({
        description:
          "Query parameter name to be used with query-type URL mode. Default is 'locale'.",
        default: 'locale',
      }),
    ),
    reboot_on_url_change: Type.Optional(
      Type.Boolean({ description: 'When true, Active ecosystem reboots itself when url changes.' }),
    ),
    restricted_domains: Type.Optional(
      Type.String({
        description:
          "JSON string for a list of domains that this widget's API interactions are limited to.",
      }),
    ),
    sections: Type.Optional(Type.String({ description: 'Continuous project section rules' })),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Is the Active Widget in test mode? This changes a couple behaviors in the widget to make it easier for you to test and develop your Active integration.',
      }),
    ),
    theme: Type.Optional(Type.String({ description: '\\"light\\", \\"dark\\" OR custom JSON.' })),
    token: Type.Optional(
      Type.String({
        description: 'Token that you should use when you are using this widget on your website.',
      }),
    ),
    url_change_mode: Type.Optional(
      Type.String({
        description:
          "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can do this by actually redirecting the user to the new page, or by simply changing the URL in the address bar via browser's History API. When NULL, we won't apply any URL changes.",
      }),
    ),
    url_mode: Type.Optional(
      Type.String({
        description:
          "When a user changes locale (or when we automatically detect and change it for them), we will change the URL of the page they are in. We can either change the path of the URL to prefix it with the locale code, or we can add a query parameter to the URL. We also use this mode to detect the locale for the current page when a user directly loads a page. When NULL, locale detection from URL will be disabled (even then, if the user has selected a locale manually, and followUser is enabled, we will still automatically translate the page in user's locale.",
      }),
    ),
    use_cache: Type.Optional(
      Type.Boolean({
        description:
          'Should we make use of local browser cache for your visitors? We will refresh the cache when Active JS detects new activity in your project.',
      }),
    ),
    use_dummy_translations: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, we will translate your website with dummy content, rather than actually using MT/TM.',
      }),
    ),
    variables: Type.Optional(
      Type.String({ description: 'Continuous project variable definitions' }),
    ),
  },
  { ref: 'ActiveWidget' },
)

export type ActiveWidget = Static<typeof ActiveWidgetSchema>

export const HrefSchema = Type.Object({ href: Type.Optional(Type.String()) }, { ref: 'Href' })

export type Href = Static<typeof HrefSchema>

export const LinksMetaSchema = Type.Object(
  { self: Type.Optional(HrefSchema) },
  { ref: 'LinksMeta' },
)

export type LinksMeta = Static<typeof LinksMetaSchema>

export const PagingLinksMetaSchema = Type.Intersect(
  [
    LinksMetaSchema,
    Type.Object({ next: Type.Optional(Type.String()), previous: Type.Optional(Type.String()) }),
  ],
  { ref: 'PagingLinksMeta' },
)

export type PagingLinksMeta = Static<typeof PagingLinksMetaSchema>

export const PagingMetaSchema = Type.Object(
  {
    paging: Type.Optional(
      Type.Object({
        count: Type.Optional(Type.Integer()),
        links: Type.Optional(PagingLinksMetaSchema),
        page: Type.Optional(Type.Integer({ default: 1 })),
        per_page: Type.Optional(Type.Integer({ default: 10 })),
        total_count: Type.Optional(Type.Integer()),
      }),
    ),
  },
  { ref: 'PagingMeta' },
)

export type PagingMeta = Static<typeof PagingMetaSchema>

export const ActiveWidgetListSchema = Type.Object(
  { meta: Type.Optional(PagingMetaSchema), widgets: Type.Optional(Type.Array(ActiveWidgetSchema)) },
  { ref: 'ActiveWidgetList' },
)

export type ActiveWidgetList = Static<typeof ActiveWidgetListSchema>

export const ActivityLinksSchema = Type.Intersect(
  [
    LinksMetaSchema,
    Type.Object({ comments: Type.Optional(HrefSchema), project: Type.Optional(HrefSchema) }),
  ],
  { ref: 'ActivityLinks' },
)

export type ActivityLinks = Static<typeof ActivityLinksSchema>

export const ActivitySchema = Type.Object(
  {
    activity_at: Type.Optional(Type.Integer({ description: 'Unix epoch time' })),
    id: Type.Optional(Type.Integer()),
    links: Type.Optional(ActivityLinksSchema),
    source_text: Type.Optional(Type.String({ description: 'Source text' })),
    target_text: Type.Optional(
      Type.String({
        description:
          'Target text of the activity, which is actually the translation of the source text.',
      }),
    ),
    translator: Type.Optional(
      Type.Integer({
        description: 'Unique identifier of the translator/proofreader of this activity.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('translated'), Type.Literal('proofread')], {
        description: "Currently there are two available activity types; 'translated', 'proofread'.",
      }),
    ),
  },
  { ref: 'Activity' },
)

export type Activity = Static<typeof ActivitySchema>

export const ActivityListSchema = Type.Object(
  { activities: Type.Optional(Type.Array(ActivitySchema)), meta: Type.Optional(PagingMetaSchema) },
  { ref: 'ActivityList' },
)

export type ActivityList = Static<typeof ActivityListSchema>

export const FileAsDataSchema = Type.Object(
  {
    data: Type.Optional(Type.String({ description: 'Base64 encoded contents of your file.' })),
    name: Type.Optional(Type.String({ description: 'Name of your file' })),
  },
  { ref: 'FileAsData' },
)

export type FileAsData = Static<typeof FileAsDataSchema>

export const AddOrUpdateDocumentRequestSchema = Type.Object(
  { document: Type.Optional(FileAsDataSchema) },
  { ref: 'AddOrUpdateDocumentRequest' },
)

export type AddOrUpdateDocumentRequest = Static<typeof AddOrUpdateDocumentRequestSchema>

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    phone: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    street: Type.Optional(Type.String()),
    zip: Type.Optional(Type.String()),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const AnalyticsCollectionSchema = Type.Object(
  {
    anonymousId: Type.Optional(Type.String()),
    properties: Type.Optional(Type.Record(Type.String(), Type.String())),
    sessionId: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
  },
  { ref: 'AnalyticsCollection' },
)

export type AnalyticsCollection = Static<typeof AnalyticsCollectionSchema>

export const AnalyticsTokenSchema = Type.Object(
  { jwt: Type.Optional(Type.String()) },
  { ref: 'AnalyticsToken' },
)

export type AnalyticsToken = Static<typeof AnalyticsTokenSchema>

export const AsyncOperationStatusEnumSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('sent'),
      Type.Literal('started'),
      Type.Literal('completed'),
      Type.Literal('failed'),
    ],
    { ref: 'AsyncOperationStatusEnum', default: 'sent' },
  ),
)

export type AsyncOperationStatusEnum = Static<typeof AsyncOperationStatusEnumSchema>

export const AsyncOperationStatusSchema = Type.Object(
  {
    duration: Type.Optional(Type.Integer({ description: 'operation duration in milliseconds' })),
    key: Type.Optional(Type.String()),
    message: Type.Optional(Type.Object({})),
    status: Type.Optional(AsyncOperationStatusEnumSchema),
  },
  { ref: 'AsyncOperationStatus' },
)

export type AsyncOperationStatus = Static<typeof AsyncOperationStatusSchema>

export const AvailableVendorsFilterSchema = Type.Object(
  {
    corporateId: Type.Optional(
      Type.Number({ description: 'Corporate account ID to filter for vendor authorization' }),
    ),
    manualWorkPermission: Type.Optional(
      Type.Boolean({ description: 'Filter vendors for manual work permission' }),
    ),
    sourceLanguage: Type.Optional(Type.String({ description: 'Source language code' })),
    targetLanguages: Type.Optional(
      Type.Array(Type.String(), { description: 'List of target language codes.' }),
    ),
    types: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('translator'), Type.Literal('proofreader'), Type.Literal('both')]),
        { description: 'List of vendor types' },
      ),
    ),
  },
  { ref: 'AvailableVendorsFilter' },
)

export type AvailableVendorsFilter = Static<typeof AvailableVendorsFilterSchema>

export const BillingAddressSchema = Type.Intersect(
  [
    AddressSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({
          description: 'addressing name, such as company name. used in billing address.',
          default: '',
        }),
      ),
    }),
  ],
  { ref: 'BillingAddress' },
)

export type BillingAddress = Static<typeof BillingAddressSchema>

export const BlogArticleLinksSchema = Type.Intersect(
  [
    LinksMetaSchema,
    Type.Object({
      android: Type.Optional(HrefSchema),
      header_image: Type.Optional(HrefSchema),
      ios: Type.Optional(HrefSchema),
      web: Type.Optional(HrefSchema),
    }),
  ],
  { ref: 'BlogArticleLinks' },
)

export type BlogArticleLinks = Static<typeof BlogArticleLinksSchema>

export const BlogArticleSchema = Type.Object(
  {
    announcement_type: Type.Optional(
      Type.Union([
        Type.Literal('article'),
        Type.Literal('case'),
        Type.Literal('famous-translators'),
        Type.Literal('sales'),
      ]),
    ),
    author: Type.Optional(Type.String()),
    content: Type.Optional(Type.String({ description: 'Article content' })),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    excerpt: Type.Optional(Type.String({ description: 'Article excerpt' })),
    id: Type.Optional(Type.Integer()),
    language: Type.Optional(Type.String({ description: 'language code' })),
    links: Type.Optional(BlogArticleLinksSchema),
    slug: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    topic: Type.Optional(Type.String()),
  },
  { ref: 'BlogArticle' },
)

export type BlogArticle = Static<typeof BlogArticleSchema>

export const BlogArticleListSchema = Type.Object(
  { articles: Type.Optional(Type.Array(BlogArticleSchema)), meta: Type.Optional(PagingMetaSchema) },
  { ref: 'BlogArticleList' },
)

export type BlogArticleList = Static<typeof BlogArticleListSchema>

export const CMSchema = Type.Object({ user_id: Type.Optional(Type.Integer()) }, { ref: 'CM' })

export type CM = Static<typeof CMSchema>

export const LanguageScoreSchema = Type.Number({ ref: 'LanguageScore' })

export type LanguageScore = Static<typeof LanguageScoreSchema>

export const LanguagePairSchema = Type.Object(
  { source_language: Type.Optional(Type.String()), target_language: Type.Optional(Type.String()) },
  { ref: 'LanguagePair' },
)

export type LanguagePair = Static<typeof LanguagePairSchema>

export const UserLinksSchema = Type.Intersect(
  [
    LinksMetaSchema,
    Type.Object({
      login_as: Type.Optional(HrefSchema),
      projects: Type.Optional(HrefSchema),
      responsivity: Type.Optional(HrefSchema),
      stats: Type.Optional(HrefSchema),
    }),
  ],
  { ref: 'UserLinks' },
)

export type UserLinks = Static<typeof UserLinksSchema>

export const SocialMediaSchema = Type.Object(
  {
    facebook_url: Type.Optional(Type.String()),
    linkedIn_url: Type.Optional(Type.String()),
    twitter_url: Type.Optional(Type.String()),
  },
  { ref: 'SocialMedia' },
)

export type SocialMedia = Static<typeof SocialMediaSchema>

export const UserGroupSchema = Type.Object(
  {
    corporate_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    permissions: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'UserGroup' },
)

export type UserGroup = Static<typeof UserGroupSchema>

export const ProfileSurveySchema = Type.Object(
  {
    current_services: Type.Optional(Type.String()),
    daily_proofreading_capacity: Type.Optional(Type.String()),
    daily_translation_capacity: Type.Optional(Type.String()),
    dtp_software: Type.Optional(Type.String()),
    experience: Type.Optional(Type.String()),
    is_certified_translator: Type.Optional(Type.String()),
    is_sworn_translator: Type.Optional(Type.String()),
    memoq: Type.Optional(Type.String()),
    memsource: Type.Optional(Type.String()),
    omegat: Type.Optional(Type.String()),
    proofreader_experience: Type.Optional(Type.String()),
    provides_creative_writing_service: Type.Optional(Type.String()),
    provides_postedit_service: Type.Optional(Type.String()),
    reference: Type.Optional(Type.String()),
    sdl_trados: Type.Optional(Type.String()),
    skype_id: Type.Optional(Type.String()),
    smartcat: Type.Optional(Type.String()),
    smartling: Type.Optional(Type.String()),
    software: Type.Optional(Type.String()),
    specialization: Type.Optional(Type.String()),
    subtitle_edit: Type.Optional(Type.String()),
    subtitle_workshop: Type.Optional(Type.String()),
    translator_association: Type.Optional(Type.String()),
    transsuite_2000: Type.Optional(Type.String()),
    vendor_profile_lsp: Type.Optional(Type.String()),
    wordbee: Type.Optional(Type.String()),
    wordfast: Type.Optional(Type.String()),
    work_type: Type.Optional(Type.String()),
    work_with: Type.Optional(Type.String()),
    working_as: Type.Optional(Type.String()),
    working_timezone: Type.Optional(Type.String()),
    xbench: Type.Optional(Type.String()),
    xtm: Type.Optional(Type.String()),
  },
  { ref: 'ProfileSurvey' },
)

export type ProfileSurvey = Static<typeof ProfileSurveySchema>

export const TagSchema = Type.String({ ref: 'Tag' })

export type Tag = Static<typeof TagSchema>

export const UserSchema = Type.Object(
  {
    billing: Type.Optional(BillingAddressSchema),
    birthday: Type.Optional(Type.String({ format: 'date' })),
    can_work_manual_files: Type.Optional(
      Type.Boolean({ description: '\\@deprecated. use `vendor` key', deprecated: true }),
    ),
    city: Type.Optional(
      Type.String({ description: '\\@deprecated. use mailing or billing key.', deprecated: true }),
    ),
    client: Type.Optional(
      Type.Object({
        corporate: Type.Optional(
          Type.Object({
            email: Type.Optional(Type.String()),
            id: Type.Optional(Type.Integer()),
            logo: Type.Optional(Type.String()),
            name: Type.Optional(Type.String()),
            phone_number: Type.Optional(Type.String()),
          }),
        ),
        nps: Type.Optional(Type.Number()),
        subjects: Type.Optional(Type.Record(Type.String(), Type.Integer())),
      }),
    ),
    corporate_id: Type.Optional(Type.Integer()),
    country: Type.Optional(
      Type.String({ description: '\\@deprecated. use mailing or billing key.', deprecated: true }),
    ),
    created_at: Type.Optional(Type.Integer({ description: 'Unix epoch time' })),
    do_not_contact: Type.Optional(Type.Boolean()),
    email: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    has_pwd: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    is_client: Type.Optional(Type.Boolean()),
    is_developer: Type.Optional(Type.Boolean()),
    is_proofreader: Type.Optional(
      Type.Boolean({ description: '\\@deprecated. use `vendor` key', deprecated: true }),
    ),
    is_prospect: Type.Optional(Type.Boolean()),
    is_sales_person: Type.Optional(Type.Boolean()),
    is_vendor: Type.Optional(Type.Boolean()),
    language_pairs: Type.Optional(
      Type.Array(LanguagePairSchema, {
        description: '\\@deprecated. use `vendor` key',
        deprecated: true,
      }),
    ),
    last_name: Type.Optional(Type.String()),
    last_seen_online_at: Type.Optional(Type.Integer({ description: 'Unix epoch time' })),
    links: Type.Optional(UserLinksSchema),
    locale: Type.Optional(Type.String({ description: 'User Locale' })),
    mailing: Type.Optional(AddressSchema),
    name: Type.Optional(Type.String()),
    native_language: Type.Optional(
      Type.String({ description: '\\@deprecated. Native language of user', deprecated: true }),
    ),
    nps: Type.Optional(
      Type.Number({
        description: '\\@deprecated. use /stats endpoint for the current nps value.',
        deprecated: true,
      }),
    ),
    phone_number: Type.Optional(Type.String()),
    profile_picture_path: Type.Optional(Type.String()),
    social_media: Type.Optional(SocialMediaSchema),
    state: Type.Optional(
      Type.String({ description: '\\@deprecated. use mailing or billing key.', deprecated: true }),
    ),
    status: Type.Optional(Type.String()),
    street: Type.Optional(
      Type.String({ description: '\\@deprecated. use mailing or billing key.', deprecated: true }),
    ),
    timezone: Type.Optional(Type.String()),
    tms_user_name: Type.Optional(
      Type.String({ description: '\\@deprecated. use `vendor` key', deprecated: true }),
    ),
    user_groups: Type.Optional(Type.Array(UserGroupSchema)),
    vendor: Type.Optional(
      Type.Object({
        can_work_manual_files: Type.Optional(Type.Boolean()),
        email_open_rate: Type.Optional(Type.Number()),
        is_frozen: Type.Optional(Type.Boolean()),
        is_proofreader: Type.Optional(Type.Boolean()),
        language_pairs: Type.Optional(Type.Array(LanguagePairSchema)),
        native_language: Type.Optional(Type.String({ description: 'Native language of user' })),
        pam_tqs: Type.Optional(Type.Number()),
        paypal_email: Type.Optional(Type.String()),
        profile_survey: Type.Optional(ProfileSurveySchema),
        require_1099: Type.Optional(Type.Boolean()),
        tags: Type.Optional(Type.Array(TagSchema)),
        tms_user_name: Type.Optional(Type.String()),
        vendor_type: Type.Optional(Type.String()),
      }),
    ),
    zip_code: Type.Optional(
      Type.String({
        description: '\\@deprecated. use mailing or billing key. new key name is "zip".',
        deprecated: true,
      }),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.String()),
    help: Type.Optional(Type.String()),
    http_code: Type.Optional(Type.Integer()),
    message: Type.Optional(Type.String()),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ProjectLinksSchema = Type.Intersect(
  [
    LinksMetaSchema,
    Type.Object({
      documents: Type.Optional(HrefSchema),
      glossaries: Type.Optional(HrefSchema),
      payment: Type.Optional(HrefSchema),
      'quote-pdf': Type.Optional(HrefSchema),
      styleguides: Type.Optional(HrefSchema),
    }),
  ],
  { ref: 'ProjectLinks' },
)

export type ProjectLinks = Static<typeof ProjectLinksSchema>

export const VendorProjectPairSchema = Type.Object(
  {
    currency: Type.Optional(Type.String({ default: 'usd' })),
    is_proofreader: Type.Optional(
      Type.Boolean({ description: 'Indicates if the vendor be able to proofred this pair' }),
    ),
    proofreader: Type.Optional(UserSchema),
    proofreading_rate: Type.Optional(Type.Number()),
    source_language: Type.Optional(Type.String({ description: 'Source language code' })),
    target_language: Type.Optional(Type.String({ description: 'Target language code' })),
    translation_rate: Type.Optional(Type.Number()),
  },
  { ref: 'VendorProjectPair' },
)

export type VendorProjectPair = Static<typeof VendorProjectPairSchema>

export const VendorProjectRoleSchema = Type.Union(
  [Type.Literal('translator'), Type.Literal('proofreader'), Type.Literal('both')],
  {
    ref: 'VendorProjectRole',
    description:
      "Currently authed vendor's role in this project. If vendor has already joined, this contains the role they joined the project with. If not joined yet, this is the role that they can join the project with.",
  },
)

export type VendorProjectRole = Static<typeof VendorProjectRoleSchema>

export const ProjectSourceSchema = Type.Union([Type.Literal('api'), Type.Literal('web')], {
  ref: 'ProjectSource',
})

export type ProjectSource = Static<typeof ProjectSourceSchema>

export const ProjectStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('started'),
    Type.Literal('completed'),
    Type.Literal('translated'),
    Type.Literal('proofread'),
  ],
  { ref: 'ProjectStatus' },
)

export type ProjectStatus = Static<typeof ProjectStatusSchema>

export const ProjectSchema = Type.Object(
  {
    average_scores: Type.Optional(Type.Record(Type.String(), LanguageScoreSchema)),
    budget_code: Type.Optional(Type.String()),
    callback_url: Type.Optional(
      Type.String({ description: 'Callback URL to notify when project status changed.' }),
    ),
    can_pam_manage: Type.Optional(Type.Boolean()),
    client: Type.Optional(UserSchema),
    cm_id: Type.Optional(Type.Integer({ description: "Assigned admin's id" })),
    completed_on: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    continuous_project_type: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.Integer({ description: 'Unix epoch time' })),
    custom: Type.Optional(
      Type.Object({}, { description: 'Custom data provided while creating a new project.' }),
    ),
    delivery_at: Type.Optional(Type.Integer({ description: 'Unix epoch time' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, {
        description:
          'A list of errors. Visible when creating a project and uploading your documents at the same time, in case of multiple errors.',
      }),
    ),
    id: Type.Optional(Type.Integer()),
    is_api_project: Type.Optional(Type.Boolean()),
    is_certified: Type.Optional(Type.Boolean()),
    is_continuous: Type.Optional(Type.Boolean()),
    is_manual: Type.Optional(Type.Boolean()),
    links: Type.Optional(ProjectLinksSchema),
    pairs: Type.Optional(
      Type.Array(VendorProjectPairSchema, {
        description:
          "Currently authed vendor's available working language pairs in this project. Includes rates per language pair. Includes complex pair logic such as bilingualism, project reverse pair enforcement etc.",
      }),
    ),
    pivoted_projects: Type.Optional(
      Type.Array(Type.Integer(), { description: 'Quote IDs of pivots' }),
    ),
    price: Type.Optional(
      Type.Object({
        amount: Type.Optional(Type.Number()),
        base_amount: Type.Optional(Type.Number()),
        base_currency: Type.Optional(Type.String({ default: 'usd' })),
        currency: Type.Optional(Type.String({ default: 'usd' })),
        usd_amount: Type.Optional(
          Type.Number({
            description:
              'USD is our base pricing currency. If `currency` is different, this will help.',
          }),
        ),
      }),
    ),
    price_without_discount: Type.Optional(
      Type.Object({
        amount: Type.Optional(Type.Number()),
        base_amount: Type.Optional(Type.Number()),
        base_currency: Type.Optional(Type.String({ default: 'usd' })),
        currency: Type.Optional(Type.String({ default: 'usd' })),
        usd_amount: Type.Optional(
          Type.Number({
            description:
              'USD is our base pricing currency. If `currency` is different, this will help.',
          }),
        ),
      }),
    ),
    role: Type.Optional(VendorProjectRoleSchema),
    should_send_client_survey: Type.Optional(Type.Boolean()),
    source: Type.Optional(ProjectSourceSchema),
    source_language: Type.Optional(Type.String()),
    status: Type.Optional(ProjectStatusSchema),
    subjects: Type.Optional(Type.Array(Type.String())),
    target_languages: Type.Optional(Type.Array(Type.String())),
    tms_name: Type.Optional(
      Type.String({
        description: 'TMS project name for this MW project. Requires privileged scope.',
      }),
    ),
    valid_until: Type.Optional(
      Type.Integer({ description: 'Unix epoch time. Available only if status is `pending`.' }),
    ),
    vendor_word_count: Type.Optional(Type.Integer()),
    word_count: Type.Optional(Type.Integer()),
    word_count_analysis: Type.Optional(
      Type.Object({
        base: Type.Optional(Type.Number()),
        duplicate: Type.Optional(Type.Number()),
        exclusion: Type.Optional(Type.Number()),
        final: Type.Optional(Type.Number()),
        tm: Type.Optional(Type.Number()),
      }),
    ),
  },
  { ref: 'Project' },
)

export type Project = Static<typeof ProjectSchema>

export const CallbackResultSchema = Type.Object(
  {
    data: Type.Optional(ProjectSchema),
    result: Type.Optional(Type.String({ description: 'Callback response returned from `url`.' })),
    type: Type.Optional(ProjectStatusSchema),
    url: Type.Optional(Type.String({ description: 'The URL that received the callback.' })),
  },
  { ref: 'CallbackResult' },
)

export type CallbackResult = Static<typeof CallbackResultSchema>

export const CancelProjectRequestSchema = Type.Object(
  { reason: Type.Optional(Type.String({ description: 'Cancellation reason' })) },
  { ref: 'CancelProjectRequest' },
)

export type CancelProjectRequest = Static<typeof CancelProjectRequestSchema>

export const ProofreaderWithLanguageSchema = Type.Object(
  {
    full_name: Type.Optional(Type.String({ description: 'full name of the proofreader' })),
    id: Type.Optional(Type.Number({ description: 'proofreader id' })),
    language: Type.Optional(Type.String({ description: 'language code (i.e en-US)' })),
    vendor_link: Type.Optional(
      Type.String({
        description: 'link to the vendor that can be only used in motaword admin application',
      }),
    ),
  },
  { ref: 'ProofreaderWithLanguage' },
)

export type ProofreaderWithLanguage = Static<typeof ProofreaderWithLanguageSchema>

export const ClientProfileSchema = Type.Object(
  {
    account_creation_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    client_project_count: Type.Optional(
      Type.Number({ description: 'total project count that this client sent' }),
    ),
    corporate: Type.Optional(Type.String({ description: 'corporate name' })),
    corporate_id: Type.Optional(Type.Number({ description: 'corporate id' })),
    corporate_user_count: Type.Optional(
      Type.Number({ description: 'total user count in a corporation' }),
    ),
    frequent_file_extension: Type.Optional(
      Type.String({
        description: 'the file extension for the files that usually this client sent',
      }),
    ),
    frequent_language_pairs: Type.Optional(
      Type.Array(Type.String(), { description: 'frequent language pairs' }),
    ),
    full_name: Type.Optional(Type.String({ description: 'full name of the client' })),
    growth: Type.Optional(
      Type.Boolean({
        description:
          'The answer for the question "Is there any growth for this corporate\'s spending". The values can be true, false or null if the corporate is oour client for less than 6 months',
      }),
    ),
    is_complex: Type.Optional(
      Type.Boolean({
        description: 'the answer for the question "Is this client usually sent complex projects?"',
      }),
    ),
    last_12_months_spending: Type.Optional(
      Type.Number({ description: "corporate's spending in twelve months" }),
    ),
    last_project: Type.Optional(
      Type.Number({ description: 'the quote number for the last project of this client' }),
    ),
    last_project_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'the creation date of the last project that is sent by this client',
      }),
    ),
    last_proofreaders: Type.Optional(
      Type.Array(ProofreaderWithLanguageSchema, {
        description: 'list of prooofreaders for the target languages of last project',
      }),
    ),
    notes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'notes that is submited for this client and/or with her projects',
      }),
    ),
    nps: Type.Optional(
      Type.Object(
        {
          average: Type.Optional(
            Type.Object(
              {
                completed_surveys_count: Type.Optional(
                  Type.Number({
                    description: 'total number of completed survey count by this client',
                  }),
                ),
                score: Type.Optional(
                  Type.Number({ description: 'average score for all coompleted surveys' }),
                ),
              },
              { description: 'information for all nps survey that this client completed' },
            ),
          ),
          last: Type.Optional(
            Type.Object(
              {
                completion_date: Type.Optional(
                  Type.String({ format: 'date-time', description: 'last surveys completion date' }),
                ),
                score: Type.Optional(Type.Number({ description: 'score that the client gave us' })),
              },
              { description: 'last survey info' },
            ),
          ),
        },
        { description: 'net promoter score info for this client' },
      ),
    ),
    user_rank_in_project_count: Type.Optional(
      Type.Number({
        description:
          'rank of the user in all corporate users for project count. If the user is the most active user foor sending projects her rank is 1',
      }),
    ),
    user_rank_in_spending: Type.Optional(
      Type.Number({
        description:
          'rank of the user in all corporate users for total spending. If the user is the most active user for spending her rank is 1',
      }),
    ),
  },
  { ref: 'ClientProfile' },
)

export type ClientProfile = Static<typeof ClientProfileSchema>

export const ClientProjectStatSchema = Type.Object(
  {
    languages: Type.Optional(Type.Array(Type.String())),
    month: Type.Optional(Type.String()),
    number_of_projects: Type.Optional(Type.Integer()),
    total_spending: Type.Optional(Type.Number()),
    week: Type.Optional(Type.String()),
  },
  { ref: 'ClientProjectStat' },
)

export type ClientProjectStat = Static<typeof ClientProjectStatSchema>

export const ClientProjectStatsSchema = Type.Object(
  { stats: Type.Optional(Type.Array(ClientProjectStatSchema)) },
  { ref: 'ClientProjectStats' },
)

export type ClientProjectStats = Static<typeof ClientProjectStatsSchema>

export const MonetarySchema = Type.Object(
  {
    amount: Type.Optional(Type.Number()),
    currency: Type.Optional(Type.String({ default: 'usd' })),
  },
  { ref: 'Monetary' },
)

export type Monetary = Static<typeof MonetarySchema>

export const ClientStatsSchema = Type.Object(
  {
    document_count: Type.Optional(Type.Integer()),
    nps: Type.Optional(Type.Number()),
    started_project_count: Type.Optional(Type.Integer()),
    total_discounted: Type.Optional(MonetarySchema),
    total_project_count: Type.Optional(Type.Integer()),
    total_spending: Type.Optional(Type.Number()),
    translator_count: Type.Optional(Type.Integer()),
  },
  { ref: 'ClientStats' },
)

export type ClientStats = Static<typeof ClientStatsSchema>

export const LanguageStringStatSchema = Type.Object(
  {
    project_string_count: Type.Optional(Type.Integer()),
    source_language: Type.Optional(Type.String()),
    tm_string_count: Type.Optional(Type.Integer()),
  },
  { ref: 'LanguageStringStat' },
)

export type LanguageStringStat = Static<typeof LanguageStringStatSchema>

export const ClientStringStatsSchema = Type.Object(
  {
    language_counts: Type.Optional(Type.Array(LanguageStringStatSchema)),
    total_project_strings_count: Type.Optional(Type.Integer()),
    total_tm_strings_count: Type.Optional(Type.Integer()),
  },
  { ref: 'ClientStringStats' },
)

export type ClientStringStats = Static<typeof ClientStringStatsSchema>

export const ClientStringTranslationSchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    last_changed: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    resource: Type.Optional(Type.String()),
    resource_id: Type.Optional(Type.String()),
    state: Type.Optional(Type.Union([Type.Literal('Translated'), Type.Literal('Approved')])),
    target_language: Type.Optional(Type.String()),
  },
  { ref: 'ClientStringTranslation' },
)

export type ClientStringTranslation = Static<typeof ClientStringTranslationSchema>

export const ClientStringWithTranslationsSchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    language: Type.Optional(Type.String()),
    last_changed: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    translations: Type.Optional(Type.Array(ClientStringTranslationSchema)),
  },
  { ref: 'ClientStringWithTranslations' },
)

export type ClientStringWithTranslations = Static<typeof ClientStringWithTranslationsSchema>

export const ClientStringsSchema = Type.Object(
  {
    meta: Type.Optional(PagingMetaSchema),
    strings: Type.Optional(Type.Array(ClientStringWithTranslationsSchema)),
  },
  { ref: 'ClientStrings' },
)

export type ClientStrings = Static<typeof ClientStringsSchema>

export const CommentLinksSchema = Type.Intersect(
  [
    LinksMetaSchema,
    Type.Object({ activity: Type.Optional(HrefSchema), project: Type.Optional(HrefSchema) }),
  ],
  { ref: 'CommentLinks' },
)

export type CommentLinks = Static<typeof CommentLinksSchema>

export const CommentSchema = Type.Object(
  {
    comment: Type.String({ description: 'Comment text.' }),
    commented_at: Type.Optional(Type.Integer({ description: 'Unix epoch time' })),
    id: Type.Optional(Type.Integer()),
    links: Type.Optional(CommentLinksSchema),
  },
  { ref: 'Comment' },
)

export type Comment = Static<typeof CommentSchema>

export const CommentListSchema = Type.Object(
  { activities: Type.Optional(Type.Array(CommentSchema)), meta: Type.Optional(PagingMetaSchema) },
  { ref: 'CommentList' },
)

export type CommentList = Static<typeof CommentListSchema>

export const CommissionSchema = Type.Object(
  {
    amount: Type.Optional(MonetarySchema),
    date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    project: Type.Optional(ProjectSchema),
    status: Type.Optional(
      Type.Union([
        Type.Literal('completed'),
        Type.Literal('unclaimed'),
        Type.Literal('failed'),
        Type.Literal('sent'),
        Type.Literal('waiting'),
        Type.Literal('waiting_invoice'),
      ]),
    ),
  },
  { ref: 'Commission' },
)

export type Commission = Static<typeof CommissionSchema>

export const CommissionListSchema = Type.Object(
  {
    commissions: Type.Optional(Type.Array(CommissionSchema)),
    meta: Type.Optional(PagingMetaSchema),
  },
  { ref: 'CommissionList' },
)

export type CommissionList = Static<typeof CommissionListSchema>

export const CommissionStatsSchema = Type.Object(
  {
    balance: Type.Optional(MonetarySchema),
    paid: Type.Optional(MonetarySchema),
    quote_total: Type.Optional(MonetarySchema),
    total: Type.Optional(MonetarySchema),
  },
  { ref: 'CommissionStats' },
)

export type CommissionStats = Static<typeof CommissionStatsSchema>

export const ContinuousProjectLinksSchema = Type.Intersect(
  [
    LinksMetaSchema,
    Type.Object({ editors: Type.Optional(Type.Record(Type.String(), HrefSchema)) }),
  ],
  { ref: 'ContinuousProjectLinks' },
)

export type ContinuousProjectLinks = Static<typeof ContinuousProjectLinksSchema>

export const SubscriptionSchema = Type.Object(
  {
    downgrade: Type.Optional(
      Type.Array(Type.String(), { description: 'Stripe downgradable plan' }),
    ),
    payment_method: Type.Optional(
      Type.Integer({ description: 'Stripe subscription plan payment card internal id' }),
    ),
    period_end: Type.Optional(
      Type.String({ format: 'date-time', description: 'Stripe plan period end' }),
    ),
    plan_id: Type.Optional(Type.String({ description: 'Stripe subscription plan id' })),
    plan_name: Type.Optional(Type.String({ description: 'Stripe subscription plan name' })),
    price: Type.Optional(Type.String({ description: 'Stripe plan price' })),
    products: Type.Optional(Type.Array(Type.Any())),
    schedule_name: Type.Optional(Type.String({ description: 'Stripe Scheduled plan period end' })),
    schedule_start: Type.Optional(
      Type.String({ format: 'date-time', description: 'Stripe Scheduled start date' }),
    ),
    subscription_id: Type.Optional(
      Type.String({ description: 'Stripe subscription id for this project' }),
    ),
    upgrade: Type.Optional(Type.Array(Type.String(), { description: 'Stripe upgradable plan' })),
    withTrial: Type.Optional(Type.Any({ description: 'Stripe plan trial' })),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const ContinuousProjectSchema = Type.Object(
  {
    analytics_enabled: Type.Optional(
      Type.Boolean({
        description: 'Should we collect analytics data from Active for this continuous project?',
      }),
    ),
    auto_start_postedit: Type.Optional(
      Type.Boolean({
        description:
          'Immediately start post-editing project for translation requests that are applied MT.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    id: Type.Optional(Type.Integer()),
    is_enabled: Type.Optional(Type.Boolean()),
    last_activity_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    links: Type.Optional(ContinuousProjectLinksSchema),
    mt_enabled: Type.Optional(
      Type.Boolean({
        description: 'Immediately apply MT on translation requests if they are missing from TM.',
      }),
    ),
    mt_engine: Type.Optional(
      Type.String({
        description: 'One of "MOTAWORD", "GOOGLE", "AMAZON", "MS". Default is "MOTAWORD".',
      }),
    ),
    name: Type.Optional(Type.String()),
    postedit_enabled: Type.Optional(
      Type.Boolean({
        description: 'Get an instant quote for translation requests that are applied MT.',
      }),
    ),
    source_language: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.String({
        description:
          'One of "a => ACTIVE", "i => INACTIVE", "d => DELETED", "c => SCHEDULED CANCELLATION", "p => SCHEDULED CHANGE"',
      }),
    ),
    subscription: Type.Optional(SubscriptionSchema),
    target_languages: Type.Optional(Type.Array(Type.String())),
    type: Type.Optional(
      Type.String({
        description: 'Continuous project type. We currently have only 2 types, NULL and "active".',
      }),
    ),
    word_count: Type.Optional(Type.Integer()),
  },
  { ref: 'ContinuousProject' },
)

export type ContinuousProject = Static<typeof ContinuousProjectSchema>

export const ContinuousProjectCachedStringsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'ContinuousProjectCachedStrings',
  description: 'source > target map of strings for translations',
})

export type ContinuousProjectCachedStrings = Static<typeof ContinuousProjectCachedStringsSchema>

export const ContinuousProjectLanguageCacheSchema = Type.Object(
  {
    mt: Type.Optional(ContinuousProjectCachedStringsSchema),
    nonparsed: Type.Optional(ContinuousProjectCachedStringsSchema),
    tm: Type.Optional(ContinuousProjectCachedStringsSchema),
  },
  {
    ref: 'ContinuousProjectLanguageCache',
    description: 'TM, MT and Nonparsed cache list for translations',
  },
)

export type ContinuousProjectLanguageCache = Static<typeof ContinuousProjectLanguageCacheSchema>

export const ContinuousProjectCacheSchema = Type.Object(
  {
    meta: Type.Optional(PagingMetaSchema),
    translations: Type.Optional(Type.Record(Type.String(), ContinuousProjectLanguageCacheSchema)),
  },
  {
    ref: 'ContinuousProjectCache',
    description: 'Continuous project cache for translations per target language.',
  },
)

export type ContinuousProjectCache = Static<typeof ContinuousProjectCacheSchema>

export const ContinuousProjectCostsSchema = Type.Object(
  {
    mt: Type.Optional(MonetarySchema),
    post_edit: Type.Optional(MonetarySchema),
    saved: Type.Optional(MonetarySchema),
    total: Type.Optional(MonetarySchema),
  },
  { ref: 'ContinuousProjectCosts' },
)

export type ContinuousProjectCosts = Static<typeof ContinuousProjectCostsSchema>

export const DocumentLinksSchema = Type.Intersect(
  [
    LinksMetaSchema,
    Type.Object({
      admins: Type.Optional(Type.Record(Type.String(), HrefSchema)),
      download: Type.Optional(HrefSchema),
      editors: Type.Optional(Type.Record(Type.String(), HrefSchema)),
      'preview-box': Type.Optional(HrefSchema),
      'preview-pdf': Type.Optional(HrefSchema),
      'preview-pdf-viewer': Type.Optional(HrefSchema),
      progress: Type.Optional(HrefSchema),
      project: Type.Optional(HrefSchema),
      strings: Type.Optional(HrefSchema),
      thumbnail: Type.Optional(HrefSchema),
    }),
  ],
  { ref: 'DocumentLinks' },
)

export type DocumentLinks = Static<typeof DocumentLinksSchema>

export const ContinuousProjectDocumentSchema = Type.Object(
  {
    billed_word_count: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
    links: Type.Optional(DocumentLinksSchema),
    name: Type.Optional(Type.String()),
    post_edit_enabled: Type.Optional(Type.Boolean()),
    project_id: Type.Optional(Type.String()),
    source_language: Type.Optional(Type.String()),
    target_languages: Type.Optional(Type.Array(Type.String())),
    word_count: Type.Optional(Type.Integer()),
  },
  { ref: 'ContinuousProjectDocument' },
)

export type ContinuousProjectDocument = Static<typeof ContinuousProjectDocumentSchema>

export const ContinuousProjectDocumentListSchema = Type.Object(
  {
    documents: Type.Optional(Type.Array(ContinuousProjectDocumentSchema)),
    meta: Type.Optional(PagingMetaSchema),
  },
  { ref: 'ContinuousProjectDocumentList' },
)

export type ContinuousProjectDocumentList = Static<typeof ContinuousProjectDocumentListSchema>

export const ContinuousProjectDocumentProgressBodySchema = Type.Object(
  { documentName: Type.Optional(Type.String()), filterByLanguage: Type.Optional(Type.String()) },
  { ref: 'ContinuousProjectDocumentProgressBody' },
)

export type ContinuousProjectDocumentProgressBody = Static<
  typeof ContinuousProjectDocumentProgressBodySchema
>

export const ContinuousProjectDocumentStringsBodySchema = Type.Object(
  { documentName: Type.Optional(Type.String()) },
  { ref: 'ContinuousProjectDocumentStringsBody' },
)

export type ContinuousProjectDocumentStringsBody = Static<
  typeof ContinuousProjectDocumentStringsBodySchema
>

export const InvoiceLinksSchema = Type.Intersect(
  [
    LinksMetaSchema,
    Type.Object({
      corporate: Type.Optional(HrefSchema),
      html: Type.Optional(HrefSchema),
      json: Type.Optional(HrefSchema),
      pdf: Type.Optional(HrefSchema),
      project: Type.Optional(HrefSchema),
      view: Type.Optional(HrefSchema),
    }),
  ],
  { ref: 'InvoiceLinks' },
)

export type InvoiceLinks = Static<typeof InvoiceLinksSchema>

export const InvoiceSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'Monetary amount' })),
    base_amount: Type.Optional(Type.Number({ description: 'Monetary amount' })),
    base_currency: Type.Optional(Type.String({ default: 'usd' })),
    billing: Type.Optional(BillingAddressSchema),
    currency: Type.Optional(Type.String({ default: 'usd' })),
    id: Type.Optional(Type.Integer()),
    invoice_no: Type.Optional(Type.Integer()),
    invoiced_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    links: Type.Optional(InvoiceLinksSchema),
    status: Type.Optional(Type.String()),
  },
  { ref: 'Invoice' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const ContinuousProjectInvoicesSchema = Type.Object(
  { invoices: Type.Optional(Type.Array(InvoiceSchema)) },
  { ref: 'ContinuousProjectInvoices' },
)

export type ContinuousProjectInvoices = Static<typeof ContinuousProjectInvoicesSchema>

export const ContinuousProjectLanguageSchema = Type.Object(
  { code: Type.Optional(Type.String()), is_enabled: Type.Optional(Type.Boolean()) },
  { ref: 'ContinuousProjectLanguage' },
)

export type ContinuousProjectLanguage = Static<typeof ContinuousProjectLanguageSchema>

export const ProgressSubSchema = Type.Object(
  {
    proofreading: Type.Optional(Type.Number()),
    total: Type.Optional(Type.Number()),
    translation: Type.Optional(Type.Number()),
    word_count: Type.Optional(Type.Integer()),
  },
  { ref: 'ProgressSub' },
)

export type ProgressSub = Static<typeof ProgressSubSchema>

export const ProgressLinkSchema = Type.Intersect(
  [LinksMetaSchema, Type.Object({ project: Type.Optional(HrefSchema) })],
  { ref: 'ProgressLink' },
)

export type ProgressLink = Static<typeof ProgressLinkSchema>

export const ProgressSchema = Type.Intersect(
  [
    Type.Object({
      languages: Type.Optional(Type.Record(Type.String(), ProgressSubSchema)),
      links: Type.Optional(ProgressLinkSchema),
      project_status: Type.Optional(ProjectStatusSchema),
    }),
    ProgressSubSchema,
  ],
  { ref: 'Progress' },
)

export type Progress = Static<typeof ProgressSchema>

export const ContinuousProjectWordCountsSchema = Type.Object(
  {
    mt: Type.Optional(Type.Integer()),
    post_edit: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'ContinuousProjectWordCounts' },
)

export type ContinuousProjectWordCounts = Static<typeof ContinuousProjectWordCountsSchema>

export const ContinuousProjectProgressSchema = Type.Object(
  {
    costs: Type.Optional(ContinuousProjectCostsSchema),
    progress: Type.Optional(ProgressSchema),
    word_counts: Type.Optional(ContinuousProjectWordCountsSchema),
  },
  { ref: 'ContinuousProjectProgress' },
)

export type ContinuousProjectProgress = Static<typeof ContinuousProjectProgressSchema>

export const ContinuousProjectUpdateContentSchema = Type.Object(
  {
    analytics_enabled: Type.Optional(Type.Boolean()),
    auto_start_postedit: Type.Optional(Type.Boolean()),
    is_enabled: Type.Optional(Type.Boolean()),
    languages: Type.Optional(Type.Array(ContinuousProjectLanguageSchema)),
    mt_enabled: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    postedit_enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'ContinuousProjectUpdateContent' },
)

export type ContinuousProjectUpdateContent = Static<typeof ContinuousProjectUpdateContentSchema>

export const ContinuousProjectsListSchema = Type.Object(
  {
    meta: Type.Optional(PagingMetaSchema),
    projects: Type.Optional(Type.Array(ContinuousProjectSchema)),
  },
  { ref: 'ContinuousProjectsList' },
)

export type ContinuousProjectsList = Static<typeof ContinuousProjectsListSchema>

export const CorporateAccountSchema = Type.Object(
  {
    billing: Type.Optional(BillingAddressSchema),
    domain: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    logo: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    web_site: Type.Optional(
      Type.String({ description: 'Deprecated, use `domain`.', deprecated: true }),
    ),
  },
  { ref: 'CorporateAccount' },
)

export type CorporateAccount = Static<typeof CorporateAccountSchema>

export const CreditCardSchema = Type.Object(
  {
    bin: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    is_default: Type.Optional(Type.Boolean()),
    payment_code: Type.Optional(Type.String()),
  },
  { ref: 'CreditCard' },
)

export type CreditCard = Static<typeof CreditCardSchema>

export const DeliveryPredictionInLanguageSchema = Type.Object(
  {
    language: Type.Optional(Type.String()),
    late: Type.Optional(Type.Boolean({ description: 'true for late, false for on-time delivery' })),
    probability: Type.Optional(Type.Number()),
  },
  { ref: 'DeliveryPredictionInLanguage' },
)

export type DeliveryPredictionInLanguage = Static<typeof DeliveryPredictionInLanguageSchema>

export const DeliveryPredictionPayloadSchema = Type.Object(
  { projectId: Type.Optional(Type.Integer()) },
  { ref: 'DeliveryPredictionPayload' },
)

export type DeliveryPredictionPayload = Static<typeof DeliveryPredictionPayloadSchema>

export const DeliveryPredictionResponseSchema = Type.Object(
  { result: Type.Optional(Type.Array(DeliveryPredictionInLanguageSchema)) },
  { ref: 'DeliveryPredictionResponse' },
)

export type DeliveryPredictionResponse = Static<typeof DeliveryPredictionResponseSchema>

export const DeprecatedStringTranslationContentSchema = Type.Object(
  {
    contents: Type.Optional(Type.Array(Type.String())),
    source_language: Type.Optional(Type.String()),
    target_languages: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'DeprecatedStringTranslationContent' },
)

export type DeprecatedStringTranslationContent = Static<
  typeof DeprecatedStringTranslationContentSchema
>

export const ManualFileSchema = Type.Object(
  {
    driveFileId: Type.Optional(Type.Integer()),
    isProofread: Type.Optional(Type.Boolean()),
    isTranslated: Type.Optional(Type.Boolean()),
    language: Type.Optional(Type.String()),
    proofreadingFileId: Type.Optional(Type.Integer()),
    translationFileId: Type.Optional(Type.Integer()),
  },
  { ref: 'ManualFile' },
)

export type ManualFile = Static<typeof ManualFileSchema>

export const DocumentSchema = Type.Object(
  {
    file_type: Type.Optional(Type.String({ description: 'Extension of the file' })),
    has_custom_package: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    links: Type.Optional(DocumentLinksSchema),
    manual_files: Type.Optional(Type.Array(ManualFileSchema)),
    name: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.Integer()),
    review_in_manual_editor: Type.Optional(Type.Boolean()),
    scheme: Type.Optional(Type.Object({})),
    search_score: Type.Optional(Type.Number()),
    source_language: Type.Optional(Type.String()),
    subject: Type.Optional(Type.String()),
    target_languages: Type.Optional(Type.Array(Type.String())),
    uploaded_at: Type.Optional(Type.Integer({ description: 'Unix epoch time' })),
    word_count: Type.Optional(Type.Integer()),
  },
  { ref: 'Document' },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentInSearchSchema = Type.Intersect(
  [DocumentSchema, Type.Object({ search_result_reason: Type.Optional(Type.String()) })],
  { ref: 'DocumentInSearch' },
)

export type DocumentInSearch = Static<typeof DocumentInSearchSchema>

export const DocumentListSchema = Type.Object(
  { documents: Type.Optional(Type.Array(DocumentSchema)), meta: Type.Optional(PagingMetaSchema) },
  { ref: 'DocumentList' },
)

export type DocumentList = Static<typeof DocumentListSchema>

export const DocumentSubjectsSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'DocumentSubjects' },
)

export type DocumentSubjects = Static<typeof DocumentSubjectsSchema>

export const LinkedSourceDocumentSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer({ description: 'file size in bytes. optional.' })),
    source: Type.Optional(
      Type.Union([Type.Literal('dropbox'), Type.Literal('googledrive'), Type.Literal('icloud')], {
        description:
          'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'LinkedSourceDocument' },
)

export type LinkedSourceDocument = Static<typeof LinkedSourceDocumentSchema>

export const DocumentUpdatesSchema = Type.Object(
  {
    'documents[]': Type.Optional(
      Type.Array(Type.String(), {
        description: 'You can add as many files as you want in documents[] parameter.',
      }),
    ),
    'schemes[]': Type.Optional(
      Type.String({
        description:
          'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
      }),
    ),
    'source-links[]': Type.Optional(
      Type.Array(LinkedSourceDocumentSchema, {
        description:
          'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
      }),
    ),
  },
  { ref: 'DocumentUpdates' },
)

export type DocumentUpdates = Static<typeof DocumentUpdatesSchema>

export const DocumentUploadRequestSchema = Type.Object(
  {
    documents: Type.Optional(
      Type.String({
        description:
          'Single file data. The name is plural to provide a consistent naming convention.',
      }),
    ),
    schemes: Type.Optional(
      Type.String({
        description:
          'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
      }),
    ),
    'source-link': Type.Optional(LinkedSourceDocumentSchema),
  },
  { ref: 'DocumentUploadRequest' },
)

export type DocumentUploadRequest = Static<typeof DocumentUploadRequestSchema>

export const EarningSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number()),
    currency: Type.Optional(Type.String({ default: 'usd' })),
    due_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('paid'), Type.Literal('pending'), Type.Literal('failed')]),
    ),
    words: Type.Optional(Type.Integer()),
    words_approved: Type.Optional(Type.Integer()),
    words_translated: Type.Optional(Type.Integer()),
  },
  { ref: 'Earning' },
)

export type Earning = Static<typeof EarningSchema>

export const ProjectTQSSchema = Type.Object(
  {
    is_above_average: Type.Optional(
      Type.Boolean({
        description:
          'Is this score above or below the average among other vendors in the same project?',
      }),
    ),
    score: Type.Optional(Type.Number()),
    strings_edited: Type.Optional(
      Type.Integer({
        description:
          'The number of translated strings by this translator which was edited by a proofreader.',
      }),
    ),
    strings_translated: Type.Optional(
      Type.Integer({ description: 'The number of translated strings by this translator.' }),
    ),
  },
  { ref: 'ProjectTQS' },
)

export type ProjectTQS = Static<typeof ProjectTQSSchema>

export const EarningWithTQSSchema = Type.Intersect(
  [EarningSchema, ProjectTQSSchema, Type.Object({ project_id: Type.Optional(Type.Integer()) })],
  { ref: 'EarningWithTQS' },
)

export type EarningWithTQS = Static<typeof EarningWithTQSSchema>

export const EarningsSchema = Type.Object(
  {
    completed: Type.Optional(Type.Array(EarningWithTQSSchema)),
    ongoing: Type.Optional(Type.Array(EarningWithTQSSchema)),
    total: Type.Optional(Type.Number()),
  },
  { ref: 'Earnings' },
)

export type Earnings = Static<typeof EarningsSchema>

export const EmailSchema = Type.Object({ email: Type.Optional(Type.String()) }, { ref: 'Email' })

export type Email = Static<typeof EmailSchema>

export const FileNeedsVendorSchema = Type.Object(
  {
    fileId: Type.Optional(Type.Integer()),
    guid: Type.Optional(Type.String()),
    projectId: Type.Optional(Type.Integer()),
    reason: Type.Optional(Type.String()),
    targetLanguage: Type.Optional(Type.Array(Type.String())),
    taskType: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'FileNeedsVendor' },
)

export type FileNeedsVendor = Static<typeof FileNeedsVendorSchema>

export const SimpleModelSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'SimpleModel' },
)

export type SimpleModel = Static<typeof SimpleModelSchema>

export const FilterContentsSchema = Type.Object(
  {
    budget_codes: Type.Optional(Type.Array(Type.String())),
    categories: Type.Optional(Type.Array(Type.String())),
    clients: Type.Optional(Type.Array(SimpleModelSchema)),
    documents: Type.Optional(Type.Array(SimpleModelSchema)),
    projects: Type.Optional(Type.Array(SimpleModelSchema)),
    severities: Type.Optional(Type.Array(Type.String())),
    source_languages: Type.Optional(Type.Array(Type.String())),
    subjects: Type.Optional(Type.Array(Type.String())),
    target_languages: Type.Optional(Type.Array(Type.String())),
    vendors: Type.Optional(Type.Array(SimpleModelSchema)),
  },
  { ref: 'FilterContents' },
)

export type FilterContents = Static<typeof FilterContentsSchema>

export const FilterDatesSchema = Type.Object(
  {
    date_from: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    date_to: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
  },
  { ref: 'FilterDates' },
)

export type FilterDates = Static<typeof FilterDatesSchema>

export const FilterVendorRequestSchema = Type.Object(
  {
    clients: Type.Optional(Type.Array(Type.Integer())),
    communication_channel: Type.Optional(Type.Array(Type.String())),
    corporate_ids_for_auth: Type.Optional(Type.Array(Type.Integer())),
    corporates: Type.Optional(Type.Array(Type.Integer())),
    country: Type.Optional(Type.Array(Type.String())),
    created_at: Type.Optional(Type.String()),
    current_services: Type.Optional(Type.Array(Type.String())),
    daily_proofreading_capacity: Type.Optional(Type.Integer()),
    daily_translation_capacity: Type.Optional(Type.Integer()),
    destination_languages: Type.Optional(Type.Array(Type.Integer())),
    dtp_software: Type.Optional(Type.Array(Type.String())),
    email_address: Type.Optional(Type.String()),
    experience: Type.Optional(Type.Array(Type.String())),
    first_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.Array(Type.Integer())),
    is_certified_translator: Type.Optional(Type.Boolean()),
    is_sworn_translator: Type.Optional(Type.Boolean()),
    language_pairs: Type.Optional(Type.Array(Type.Array(Type.Integer()))),
    last_name: Type.Optional(Type.String()),
    last_online: Type.Optional(Type.String()),
    last_worked: Type.Optional(Type.String()),
    memoq: Type.Optional(Type.Integer()),
    memsource: Type.Optional(Type.Integer()),
    min_tqs: Type.Optional(Type.Number()),
    omegat: Type.Optional(Type.Integer()),
    project_count: Type.Optional(Type.Integer()),
    proofreader_experience: Type.Optional(Type.Integer()),
    provides_creative_writing_service: Type.Optional(Type.Boolean()),
    provides_postedit_service: Type.Optional(Type.Boolean()),
    quote_file_subjects: Type.Optional(Type.Array(Type.String())),
    reference: Type.Optional(Type.String()),
    sdl_trados: Type.Optional(Type.Integer()),
    search: Type.Optional(Type.String()),
    skype_id: Type.Optional(Type.String()),
    smartcat: Type.Optional(Type.Integer()),
    smartling: Type.Optional(Type.Integer()),
    source_languages: Type.Optional(Type.Array(Type.Integer())),
    specialization: Type.Optional(Type.Array(Type.String())),
    status: Type.Optional(Type.Array(Type.String())),
    subtitle_edit: Type.Optional(Type.Integer()),
    subtitle_workshop: Type.Optional(Type.Integer()),
    translator_association: Type.Optional(Type.String()),
    transsuite_2000: Type.Optional(Type.Integer()),
    user_working_timezone: Type.Optional(Type.Array(Type.String())),
    vendor_profile_lsp: Type.Optional(Type.String()),
    vendor_tags: Type.Optional(Type.Array(Type.String())),
    vendor_type: Type.Optional(Type.Array(Type.String())),
    vendor_working_timezone: Type.Optional(Type.Array(Type.String())),
    word_count: Type.Optional(Type.Integer()),
    wordbee: Type.Optional(Type.Integer()),
    wordfast: Type.Optional(Type.Integer()),
    work_type: Type.Optional(Type.String()),
    work_with: Type.Optional(Type.String()),
    working_as: Type.Optional(Type.Array(Type.String())),
    xbench: Type.Optional(Type.Integer()),
    xtm: Type.Optional(Type.Integer()),
  },
  { ref: 'FilterVendorRequest' },
)

export type FilterVendorRequest = Static<typeof FilterVendorRequestSchema>

export const FormatsSchema = Type.Object(
  {
    documents: Type.Optional(
      Type.Object({
        extensions: Type.Optional(Type.Array(Type.String())),
        mimes: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    glossaries: Type.Optional(
      Type.Object({ extensions: Type.Optional(Type.Array(Type.String())) }),
    ),
    styleguides: Type.Optional(
      Type.Object({ extensions: Type.Optional(Type.Array(Type.String())) }),
    ),
  },
  { ref: 'Formats' },
)

export type Formats = Static<typeof FormatsSchema>

export const GetQuotesForDocumentsBodySchema = Type.Object(
  { files: Type.Optional(Type.Array(Type.Integer())) },
  { ref: 'GetQuotesForDocumentsBody' },
)

export type GetQuotesForDocumentsBody = Static<typeof GetQuotesForDocumentsBodySchema>

export const GetQuotesForLanguagesBodySchema = Type.Object(
  { languages: Type.Optional(Type.Array(Type.String())) },
  { ref: 'GetQuotesForLanguagesBody' },
)

export type GetQuotesForLanguagesBody = Static<typeof GetQuotesForLanguagesBodySchema>

export const GlossarySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    links: Type.Optional(DocumentLinksSchema),
    name: Type.Optional(Type.String()),
    uploaded_at: Type.Optional(Type.Integer({ description: 'Unix epoch time' })),
  },
  { ref: 'Glossary' },
)

export type Glossary = Static<typeof GlossarySchema>

export const GlossaryListSchema = Type.Object(
  { glossaries: Type.Optional(Type.Array(GlossarySchema)), meta: Type.Optional(PagingMetaSchema) },
  { ref: 'GlossaryList' },
)

export type GlossaryList = Static<typeof GlossaryListSchema>

export const GlossaryUploadRequestSchema = Type.Object(
  {
    glossaries: Type.String({
      description:
        'You can only add one glossary, even though the name suggests multiple glossaries. This may be updated in the future to support multiple glossaries.',
    }),
  },
  { ref: 'GlossaryUploadRequest' },
)

export type GlossaryUploadRequest = Static<typeof GlossaryUploadRequestSchema>

export const InstantContentsTranslationResultSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'a map of source string > translated string.',
      }),
    ),
  },
  { ref: 'InstantContentsTranslationResult' },
)

export type InstantContentsTranslationResult = Static<typeof InstantContentsTranslationResultSchema>

export const InstantFilesTranslationResultSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'a map of source file name > base64-encoded translated file.',
      }),
    ),
  },
  { ref: 'InstantFilesTranslationResult' },
)

export type InstantFilesTranslationResult = Static<typeof InstantFilesTranslationResultSchema>

export const InstantTranslationFilterSchema = Type.Object(
  {
    skipMt: Type.Optional(Type.Array(Type.String())),
    skipPostEdit: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'InstantTranslationFilter' },
)

export type InstantTranslationFilter = Static<typeof InstantTranslationFilterSchema>

export const InstantTranslationRequestSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Simple list of strings to be translated. You can also choose to upload files instead of strings.',
      }),
    ),
    documents: Type.Optional(
      Type.Array(FileAsDataSchema, {
        description: 'You can add as many files as you want in documents parameter.',
      }),
    ),
    filters: Type.Optional(InstantTranslationFilterSchema),
    meta: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Free-form meta data to attach to your instant translation request. This can be used in statistics and analytical dashboards.',
        },
      ),
    ),
  },
  { ref: 'InstantTranslationRequest' },
)

export type InstantTranslationRequest = Static<typeof InstantTranslationRequestSchema>

export const InstantTranslationResultSchema = Type.Union(
  [InstantContentsTranslationResultSchema, InstantFilesTranslationResultSchema],
  { ref: 'InstantTranslationResult' },
)

export type InstantTranslationResult = Static<typeof InstantTranslationResultSchema>

export const IntegrationsTokenSchema = Type.Object(
  { token: Type.Optional(Type.String()) },
  { ref: 'IntegrationsToken' },
)

export type IntegrationsToken = Static<typeof IntegrationsTokenSchema>

export const InvitedVendorSchema = Type.Object(
  {
    action: Type.Optional(Type.String({ description: 'Action to be taken' })),
    email_open_rate: Type.Optional(
      Type.Number({ description: 'Email opening rate of the vendor' }),
    ),
    is_entered: Type.Optional(
      Type.Boolean({ description: 'Did the vendor enter the given project' }),
    ),
    is_get_paid: Type.Optional(Type.Boolean({ description: 'Is vendor get ever paid?' })),
    is_worked: Type.Optional(
      Type.Boolean({ description: 'Did the vendor work on the given project' }),
    ),
    is_worked_in_any_project: Type.Optional(
      Type.Boolean({ description: 'Vendors working status in any project' }),
    ),
    last_project_date: Type.Optional(
      Type.String({ format: 'date', description: 'Last project date' }),
    ),
    project_status_when_interacted: Type.Optional(
      Type.Number({
        description: 'Project translation percentage when interacted with the vendor',
      }),
    ),
    registration_date: Type.Optional(
      Type.String({ format: 'date', description: 'Registration date' }),
    ),
    responsiveness: Type.Optional(Type.Number({ description: 'Responsiveness of the vendor' })),
    user_id: Type.Optional(Type.Number({ description: 'Id in the Users' })),
    vendor_id: Type.Optional(Type.Number({ description: 'Id in the Vendors' })),
    vendor_name: Type.Optional(Type.String({ description: 'The name of the vendor' })),
    vendor_type: Type.Optional(
      Type.String({
        description: 'Type of the vendor in the given project namely translator or proofreader',
      }),
    ),
  },
  { ref: 'InvitedVendor' },
)

export type InvitedVendor = Static<typeof InvitedVendorSchema>

export const InvitedVendorsByLanguageSchema = Type.Object(
  {
    invited_vendors: Type.Optional(
      Type.Array(InvitedVendorSchema, { description: 'Invited vendors for this target language' }),
    ),
    target_language: Type.Optional(
      Type.String({ description: 'Target Language that the vendors invited for' }),
    ),
  },
  { ref: 'InvitedVendorsByLanguage' },
)

export type InvitedVendorsByLanguage = Static<typeof InvitedVendorsByLanguageSchema>

export const LanguageSchema = Type.Object(
  { code: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'Language' },
)

export type Language = Static<typeof LanguageSchema>

export const LanguagePairsReportSchema = Type.Object(
  {
    meta: Type.Optional(PagingMetaSchema),
    report: Type.Optional(
      Type.Array(
        Type.Object({
          language_pair: Type.Optional(
            Type.Object({
              source_language: Type.Optional(Type.String()),
              target_language: Type.Optional(Type.String()),
            }),
          ),
          spending: Type.Optional(Type.Number()),
          word_count: Type.Optional(Type.Integer()),
        }),
      ),
    ),
  },
  { ref: 'LanguagePairsReport' },
)

export type LanguagePairsReport = Static<typeof LanguagePairsReportSchema>

export const ListOrderTypeSchema = Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
  ref: 'ListOrderType',
})

export type ListOrderType = Static<typeof ListOrderTypeSchema>

export const LocationUpdateContentSchema = Type.Object(
  {
    lat: Type.Number({ description: 'Latitude of location' }),
    lon: Type.Number({ description: 'Longitude of location' }),
    timestamp: Type.Optional(Type.Integer()),
  },
  { ref: 'LocationUpdateContent' },
)

export type LocationUpdateContent = Static<typeof LocationUpdateContentSchema>

export const MachineTranslatedStringsSchema = Type.Object(
  {
    cost: Type.Optional(MonetarySchema),
    strings: Type.Optional(Type.Array(ClientStringWithTranslationsSchema)),
  },
  { ref: 'MachineTranslatedStrings' },
)

export type MachineTranslatedStrings = Static<typeof MachineTranslatedStringsSchema>

export const NewProjectSchema = Type.Object(
  {
    callback_url: Type.Optional(
      Type.String({
        description:
          "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
      }),
    ),
    coupon_code: Type.Optional(Type.String({ description: 'Coupon code to redeem' })),
    custom: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value.',
      }),
    ),
    'documents[]': Type.Optional(
      Type.String({
        description:
          'Optional. You can add as many files as you want in documents[] parameter. Or you add your documents later in separate calls.',
      }),
    ),
    'glossaries[]': Type.Optional(
      Type.String({ description: 'Optional. Only one glossary is supported at the moment.' }),
    ),
    source_language: Type.Optional(Type.String()),
    'styleguides[]': Type.Optional(
      Type.String({
        description:
          'Optional. You can add as many files as you want in styleguides[] parameter. Or you add your style guides later in separate calls.',
      }),
    ),
    'target_languages[]': Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NewProject' },
)

export type NewProject = Static<typeof NewProjectSchema>

export const NewSalesActivitySchema = Type.Object(
  {
    subject: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String({ description: 'Activity Type' })),
  },
  { ref: 'NewSalesActivity' },
)

export type NewSalesActivity = Static<typeof NewSalesActivitySchema>

export const NotificationSubscriptionSchema = Type.Object(
  {
    device: Type.Optional(
      Type.Union([
        Type.Literal('iOS'),
        Type.Literal('Android'),
        Type.Literal('Chrome'),
        Type.Literal('Firefox'),
        Type.Literal('Safari'),
        Type.Literal('Edge'),
        Type.Literal('Amazon'),
        Type.Literal('WindowsPhone'),
        Type.Literal('Windows'),
        Type.Literal('MacOS'),
      ]),
    ),
    endpoint: Type.Optional(Type.String({ description: 'OneSignal calls this "player ID".' })),
    type: Type.Optional(Type.Literal('OneSignal', { default: 'OneSignal' })),
  },
  { ref: 'NotificationSubscription' },
)

export type NotificationSubscription = Static<typeof NotificationSubscriptionSchema>

export const OperationStatusEnumSchema = Type.Optional(
  Type.Union([Type.Literal('success'), Type.Literal('error')], {
    ref: 'OperationStatusEnum',
    default: 'success',
  }),
)

export type OperationStatusEnum = Static<typeof OperationStatusEnumSchema>

export const OperationStatusSchema = Type.Object(
  { status: Type.Optional(OperationStatusEnumSchema) },
  { ref: 'OperationStatus' },
)

export type OperationStatus = Static<typeof OperationStatusSchema>

export const PackageStatusEnumSchema = Type.Union(
  [Type.Literal('started'), Type.Literal('packaging'), Type.Literal('completed')],
  {
    ref: 'PackageStatusEnum',
    description:
      "The status of translation packaging. Possible values are 'started', 'packaging', 'completed'. When completed, you can make a /download call to download the last translation package.",
  },
)

export type PackageStatusEnum = Static<typeof PackageStatusEnumSchema>

export const PackageStatusSchema = Type.Object(
  { status: Type.Optional(PackageStatusEnumSchema) },
  { ref: 'PackageStatus' },
)

export type PackageStatus = Static<typeof PackageStatusSchema>

export const PackageSchema = Type.Intersect(
  [
    PackageStatusSchema,
    Type.Object({
      key: Type.Optional(
        Type.String({
          description:
            'This is the unique package tracking key. You can use this key to track the current progress of the translation packaging with /package/check call.',
        }),
      ),
    }),
  ],
  { ref: 'Package' },
)

export type Package = Static<typeof PackageSchema>

export const PamMessageSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'the message to be sent' })),
    recipients: Type.Optional(
      Type.Array(Type.String(), { description: 'name of the recipients in the channel' }),
    ),
    slots: Type.Optional(Type.Array(Type.String(), { description: 'contexts for next message' })),
    thread_id: Type.Optional(Type.String({ description: 'id of the thread' })),
    thread_key: Type.Optional(
      Type.String({ description: 'the key for thread_id default is project' }),
    ),
  },
  { ref: 'PamMessage' },
)

export type PamMessage = Static<typeof PamMessageSchema>

export const PasswordUpdateContentSchema = Type.Object(
  { password: Type.Optional(Type.String({ description: 'New Password' })) },
  { ref: 'PasswordUpdateContent' },
)

export type PasswordUpdateContent = Static<typeof PasswordUpdateContentSchema>

export const PaymentInfoSchema = Type.Object(
  {
    billing: Type.Optional(BillingAddressSchema),
    card: Type.Optional(CreditCardSchema),
    cards: Type.Optional(Type.Array(CreditCardSchema)),
    corporate: Type.Optional(
      Type.Object({
        allow_api_invoicing: Type.Optional(Type.Boolean()),
        allow_payment_code: Type.Optional(Type.Boolean()),
        auto_charge: Type.Optional(Type.Boolean()),
        billing: Type.Optional(BillingAddressSchema),
        card: Type.Optional(CreditCardSchema),
        contact_email_address: Type.Optional(Type.String()),
        payment_code: Type.Optional(Type.String()),
      }),
    ),
    shared_card: Type.Optional(CreditCardSchema),
  },
  { ref: 'PaymentInfo' },
)

export type PaymentInfo = Static<typeof PaymentInfoSchema>

export const PermissionSchema = Type.String({ ref: 'Permission' })

export type Permission = Static<typeof PermissionSchema>

export const PermissionListSchema = Type.Object(
  {
    meta: Type.Optional(PagingMetaSchema),
    permissions: Type.Optional(Type.Array(PermissionSchema)),
  },
  { ref: 'PermissionList' },
)

export type PermissionList = Static<typeof PermissionListSchema>

export const PopularLanguagePairsSchema = Type.Object(
  { pairs: Type.Optional(Type.Array(LanguagePairSchema)) },
  { ref: 'PopularLanguagePairs' },
)

export type PopularLanguagePairs = Static<typeof PopularLanguagePairsSchema>

export const ProfilePictureUploadSchema = Type.Object(
  {
    profile_picture: Type.String({
      description: 'Profile picture file contents. Accepted extensions are png, jpg.',
    }),
  },
  { ref: 'ProfilePictureUpload' },
)

export type ProfilePictureUpload = Static<typeof ProfilePictureUploadSchema>

export const ProjectCompletionReportSchema = Type.Object(
  {
    admin_user_id: Type.Optional(Type.Number({ description: "Assigned admin's user id" })),
    completion_report_data: Type.Optional(Type.Array(InvitedVendorsByLanguageSchema)),
    id: Type.Optional(Type.Number({ description: 'internal id of the project' })),
    quote_id: Type.Optional(Type.Number({ description: 'quote id of the project' })),
  },
  { ref: 'ProjectCompletionReport' },
)

export type ProjectCompletionReport = Static<typeof ProjectCompletionReportSchema>

export const ProjectIdSchema = Type.Object(
  { 'internal-id': Type.Optional(Type.Integer()), 'public-id': Type.Optional(Type.Integer()) },
  { ref: 'ProjectId' },
)

export type ProjectId = Static<typeof ProjectIdSchema>

export const ProjectInSearchSchema = Type.Intersect(
  [ProjectSchema, Type.Object({ search_result_reason: Type.Optional(Type.String()) })],
  { ref: 'ProjectInSearch' },
)

export type ProjectInSearch = Static<typeof ProjectInSearchSchema>

export const ProjectLaunchResponseEnumSchema = Type.Literal('started', {
  ref: 'ProjectLaunchResponseEnum',
})

export type ProjectLaunchResponseEnum = Static<typeof ProjectLaunchResponseEnumSchema>

export const ProjectLaunchResponseSchema = Type.Object(
  { status: Type.Optional(ProjectLaunchResponseEnumSchema) },
  { ref: 'ProjectLaunchResponse' },
)

export type ProjectLaunchResponse = Static<typeof ProjectLaunchResponseSchema>

export const ProjectListSchema = Type.Object(
  { meta: Type.Optional(PagingMetaSchema), projects: Type.Optional(Type.Array(ProjectSchema)) },
  { ref: 'ProjectList' },
)

export type ProjectList = Static<typeof ProjectListSchema>

export const ProjectPaymentSchema = Type.Object(
  {
    bin: Type.Optional(
      Type.String({
        description:
          'Last 4 digits of the credit card you are using one-time. This parameter is only required when stripe_token is provided.',
      }),
    ),
    budget_code: Type.Optional(
      Type.String({ description: 'Optional with corporate accounts. Not available for others.' }),
    ),
    card_id: Type.Optional(
      Type.Integer({
        description:
          'Optional. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin.',
      }),
    ),
    payment_code: Type.Optional(
      Type.String({ description: 'Optional. `corporate` payment method requires this.s' }),
    ),
    payment_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('corporate'),
          Type.Literal('client'),
          Type.Literal('app'),
          Type.Literal('credit'),
          Type.Literal('corporate_card'),
        ],
        {
          description:
            "Optional. Determines which method to use for payment. `client`, `app`, `corporate_card` methods require a credit card ID. `credit` method requires Stripe token and bin. `corporate` method follows corporate account policy automatically, either follows invoicing flow or automatically charges corporate's primary card.",
        },
      ),
    ),
    stripe_token: Type.Optional(
      Type.String({
        description:
          'This is required if you are using a one-time credit card. This is the token generted from frontend via Stripe SDK. If you are using a one-time card with `stripe_token`, you must also provide `bin`, last 4 digits of the card.',
      }),
    ),
  },
  { ref: 'ProjectPayment' },
)

export type ProjectPayment = Static<typeof ProjectPaymentSchema>

export const ProjectUpdateSchema = Type.Object(
  {
    callback_url: Type.Optional(
      Type.String({
        description:
          "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
      }),
    ),
    coupon_code: Type.Optional(Type.String({ description: 'Coupon code to redeem' })),
    custom: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
      }),
    ),
    source_language: Type.Optional(Type.String()),
    'target_languages[]': Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'ProjectUpdate' },
)

export type ProjectUpdate = Static<typeof ProjectUpdateSchema>

export const QaEntrySchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    comment: Type.Optional(Type.String()),
    docId: Type.Optional(Type.String()),
    editorLink: Type.Optional(Type.String()),
    end: Type.Optional(Type.Integer()),
    inSource: Type.Optional(Type.Boolean()),
    isCurrent: Type.Optional(Type.Boolean()),
    module: Type.Optional(Type.String()),
    projectId: Type.Optional(SimpleModelSchema),
    severity: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    sourceLanguage: Type.Optional(SimpleModelSchema),
    start: Type.Optional(Type.Integer()),
    state: Type.Optional(Type.String()),
    targetLanguage: Type.Optional(SimpleModelSchema),
    translation: Type.Optional(Type.String()),
    uniqueKey: Type.Optional(Type.String()),
    vendor: Type.Optional(SimpleModelSchema),
  },
  { ref: 'QaEntry' },
)

export type QaEntry = Static<typeof QaEntrySchema>

export const QaFilterSchema = Type.Object(
  {
    budget_codes: Type.Optional(Type.Array(Type.String())),
    categories: Type.Optional(Type.Array(Type.String())),
    clients: Type.Optional(Type.Array(Type.Number())),
    date_from: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    date_to: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    documents: Type.Optional(Type.Array(Type.Number())),
    projects: Type.Optional(Type.Array(Type.Number())),
    severities: Type.Optional(Type.Array(Type.String())),
    source_languages: Type.Optional(Type.Array(Type.String())),
    subjects: Type.Optional(Type.Array(Type.String())),
    target_languages: Type.Optional(Type.Array(Type.String())),
    vendors: Type.Optional(Type.Array(Type.Number())),
  },
  { ref: 'QaFilter' },
)

export type QaFilter = Static<typeof QaFilterSchema>

export const QaWarningsSchema = Type.Object(
  { report: Type.Optional(Type.Array(QaEntrySchema)) },
  { ref: 'QaWarnings' },
)

export type QaWarnings = Static<typeof QaWarningsSchema>

export const RegeneratePreviewResponseSchema = Type.Object(
  { link: Type.Optional(HrefSchema), source: Type.Optional(Type.String()) },
  { ref: 'RegeneratePreviewResponse' },
)

export type RegeneratePreviewResponse = Static<typeof RegeneratePreviewResponseSchema>

export const ReportContentSchema = Type.Object(
  {
    activity_type: Type.Optional(Type.String({ description: 'Activity Type' })),
    message: Type.Optional(Type.String({ description: 'Report Message' })),
  },
  { ref: 'ReportContent' },
)

export type ReportContent = Static<typeof ReportContentSchema>

export const ReportFilterSchema = Type.Object(
  {
    budget_code: Type.Optional(
      Type.String({ description: 'budget code filter. valid for corporate accounts only.' }),
    ),
    date_from: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    date_to: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    source_languages: Type.Optional(
      Type.Array(Type.String(), { description: 'List of source language codes.' }),
    ),
    target_languages: Type.Optional(
      Type.Array(Type.String(), { description: 'List of target language codes.' }),
    ),
    users: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'List of corporate user IDs. Valid for corporate accounts only.',
      }),
    ),
  },
  { ref: 'ReportFilter' },
)

export type ReportFilter = Static<typeof ReportFilterSchema>

export const ResponsivitySchema = Type.Object(
  {
    invited: Type.Optional(Type.Integer()),
    month: Type.Optional(Type.String()),
    notEntered: Type.Optional(Type.Integer()),
    onlyEntered: Type.Optional(Type.Integer()),
    score: Type.Optional(Type.Number()),
    week: Type.Optional(Type.String()),
    worked: Type.Optional(Type.Integer()),
  },
  { ref: 'Responsivity' },
)

export type Responsivity = Static<typeof ResponsivitySchema>

export const ResponsivityListSchema = Type.Object(
  {
    links: Type.Optional(LinksMetaSchema),
    responsivity: Type.Optional(Type.Array(ResponsivitySchema)),
  },
  { ref: 'ResponsivityList' },
)

export type ResponsivityList = Static<typeof ResponsivityListSchema>

export const SalesActivitySchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.Integer({ description: 'timestamp' })),
    created_by: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'SalesActivity' },
)

export type SalesActivity = Static<typeof SalesActivitySchema>

export const SalesActivitiesSchema = Type.Object(
  { activities: Type.Optional(Type.Array(SalesActivitySchema)) },
  { ref: 'SalesActivities' },
)

export type SalesActivities = Static<typeof SalesActivitiesSchema>

export const SalesActivityTypeSchema = Type.Union(
  [
    Type.Literal('EMAIL'),
    Type.Literal('NOTE'),
    Type.Literal('INCOMING_EMAIL'),
    Type.Literal('TASK'),
  ],
  { ref: 'SalesActivityType' },
)

export type SalesActivityType = Static<typeof SalesActivityTypeSchema>

export const StringTranslationStateSchema = Type.Union(
  [Type.Literal('Approved'), Type.Literal('Translated')],
  { ref: 'StringTranslationState' },
)

export type StringTranslationState = Static<typeof StringTranslationStateSchema>

export const StringInSearchSchema = Type.Object(
  {
    file_id: Type.Optional(Type.Integer()),
    internal_project_id: Type.Optional(Type.Integer()),
    last_updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'the date-time notation as defined by RFC 3339, section 5.6, for example, 2017-07-21T17:32:28Z',
      }),
    ),
    project_id: Type.Optional(Type.Integer()),
    search_score: Type.Optional(Type.Number()),
    source: Type.Optional(Type.String()),
    status: Type.Optional(StringTranslationStateSchema),
    string_id: Type.Optional(Type.Integer()),
    target: Type.Optional(Type.String()),
    targets: Type.Optional(Type.Array(Type.String())),
    tm_name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('LOCAL_PROJECT'), Type.Literal('IMPORTED_TM')], {
        description:
          'String search result typ from ZNT. Options are LOCAL_PROJECT, IMPORTED_TM. Imported TM results should probably not be visible to end users.',
      }),
    ),
  },
  { ref: 'StringInSearch' },
)

export type StringInSearch = Static<typeof StringInSearchSchema>

export const SearchEverywhereResultSchema = Type.Object(
  {
    meta: Type.Optional(PagingMetaSchema),
    result: Type.Optional(
      Type.Object({
        documents: Type.Optional(Type.Array(DocumentInSearchSchema)),
        projects: Type.Optional(Type.Array(ProjectInSearchSchema)),
        strings: Type.Optional(Type.Array(StringInSearchSchema)),
      }),
    ),
  },
  { ref: 'SearchEverywhereResult' },
)

export type SearchEverywhereResult = Static<typeof SearchEverywhereResultSchema>

export const SingleStringSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'source string content' })),
    file_id: Type.Optional(Type.Integer()),
    id: Type.Optional(Type.String()),
  },
  { ref: 'SingleString' },
)

export type SingleString = Static<typeof SingleStringSchema>

export const VendorEarningStatsSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Number({
        description: 'total amount of USD that this user has earned in the platform so far.',
      }),
    ),
  },
  { ref: 'VendorEarningStats' },
)

export type VendorEarningStats = Static<typeof VendorEarningStatsSchema>

export const VendorProjectStatsSchema = Type.Object(
  {
    invited: Type.Optional(
      Type.Integer({
        description:
          'total number of projects that this user was invited to. TODO this key is to replace "total" key due to naming ambiguity.',
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'total number of projects that this user was invited to.' }),
    ),
    worked: Type.Optional(
      Type.Integer({ description: 'total number of projects that this user actually worked on.' }),
    ),
  },
  { ref: 'VendorProjectStats' },
)

export type VendorProjectStats = Static<typeof VendorProjectStatsSchema>

export const VendorWordStatsSchema = Type.Object(
  {
    approved: Type.Optional(
      Type.Integer({ description: 'total number of words that this user has approved so far.' }),
    ),
    translated: Type.Optional(
      Type.Integer({ description: 'total number of words that this user has translated so far.' }),
    ),
  },
  { ref: 'VendorWordStats' },
)

export type VendorWordStats = Static<typeof VendorWordStatsSchema>

export const VendorStatsSchema = Type.Object(
  {
    earnings: Type.Optional(VendorEarningStatsSchema),
    projects: Type.Optional(VendorProjectStatsSchema),
    words: Type.Optional(VendorWordStatsSchema),
  },
  { ref: 'VendorStats' },
)

export type VendorStats = Static<typeof VendorStatsSchema>

export const StatsSchema = Type.Object(
  { client: Type.Optional(ClientStatsSchema), vendor: Type.Optional(VendorStatsSchema) },
  { ref: 'Stats' },
)

export type Stats = Static<typeof StatsSchema>

export const StringTranslationSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'source string content' })),
    id: Type.Optional(Type.String()),
    state: Type.Optional(StringTranslationStateSchema),
  },
  { ref: 'StringTranslation' },
)

export type StringTranslation = Static<typeof StringTranslationSchema>

export const StringWithTranslationsSchema = Type.Intersect(
  [
    SingleStringSchema,
    Type.Object({
      translations: Type.Optional(Type.Record(Type.String(), StringTranslationSchema)),
    }),
  ],
  { ref: 'StringWithTranslations' },
)

export type StringWithTranslations = Static<typeof StringWithTranslationsSchema>

export const StringListSchema = Type.Object(
  {
    meta: Type.Optional(PagingMetaSchema),
    translations: Type.Optional(Type.Array(StringWithTranslationsSchema)),
  },
  { ref: 'StringList' },
)

export type StringList = Static<typeof StringListSchema>

export const StyleGuideSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    links: Type.Optional(DocumentLinksSchema),
    name: Type.Optional(Type.String()),
    uploaded_at: Type.Optional(Type.Integer({ description: 'Unix epoch time' })),
  },
  { ref: 'StyleGuide' },
)

export type StyleGuide = Static<typeof StyleGuideSchema>

export const StyleGuideListSchema = Type.Object(
  {
    meta: Type.Optional(PagingMetaSchema),
    styleguides: Type.Optional(Type.Array(StyleGuideSchema)),
  },
  { ref: 'StyleGuideList' },
)

export type StyleGuideList = Static<typeof StyleGuideListSchema>

export const StyleGuideUploadRequestSchema = Type.Object(
  {
    styleguides: Type.String({
      description:
        'You can only add one style guide, even though the name suggests multiple style guides. This may be updated in the future to support multiple style guides.',
    }),
  },
  { ref: 'StyleGuideUploadRequest' },
)

export type StyleGuideUploadRequest = Static<typeof StyleGuideUploadRequestSchema>

export const SurveyAnswerSchema = Type.Object(
  {
    answer: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.Integer()),
    question_answer_id: Type.Optional(Type.Integer()),
    question_id: Type.Optional(Type.Integer()),
    user_id: Type.Optional(Type.Integer()),
  },
  { ref: 'SurveyAnswer' },
)

export type SurveyAnswer = Static<typeof SurveyAnswerSchema>

export const SurveyAnswersSchema = Type.Object(
  { answers: Type.Optional(Type.Array(SurveyAnswerSchema)) },
  { ref: 'SurveyAnswers' },
)

export type SurveyAnswers = Static<typeof SurveyAnswersSchema>

export const SurveyQuestionSchema = Type.Object(
  {
    answers: Type.Optional(Type.Array(SimpleModelSchema)),
    question: Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean()),
        format: Type.Optional(Type.String()),
        id: Type.Optional(Type.Integer()),
        question: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
      }),
    ),
    question_answers: Type.Optional(Type.Array(SimpleModelSchema)),
  },
  { ref: 'SurveyQuestion' },
)

export type SurveyQuestion = Static<typeof SurveyQuestionSchema>

export const SurveyQuestionsSchema = Type.Array(SurveyQuestionSchema, { ref: 'SurveyQuestions' })

export type SurveyQuestions = Static<typeof SurveyQuestionsSchema>

export const SuspendUserRequestSchema = Type.Object(
  { reason: Type.Optional(Type.String({ description: 'Suspension reason for vendor' })) },
  { ref: 'SuspendUserRequest' },
)

export type SuspendUserRequest = Static<typeof SuspendUserRequestSchema>

export const TokenSchema = Type.Object(
  {
    access_token: Type.Optional(Type.String()),
    expires_in: Type.Optional(Type.Integer()),
    refresh_token: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    token_type: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.Integer()),
  },
  { ref: 'Token' },
)

export type Token = Static<typeof TokenSchema>

export const TokenErrorSchema = Type.Intersect(
  [
    ErrorSchema,
    Type.Object({
      account_status: Type.Optional(
        Type.Union([
          Type.Literal('registered'),
          Type.Literal('email_confirmed'),
          Type.Literal('deleted'),
          Type.Literal('suspended'),
          Type.Literal('rejected'),
          Type.Literal('approved'),
          Type.Literal('resume'),
          Type.Literal('webinar'),
          Type.Literal('course'),
        ]),
      ),
    }),
  ],
  { ref: 'TokenError' },
)

export type TokenError = Static<typeof TokenErrorSchema>

export const TokenRequestSchema = Type.Object(
  {
    grant_type: Type.String({
      description:
        "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
    }),
    password: Type.Optional(
      Type.String({ description: 'MW Account password (to be used in password grant type)' }),
    ),
    refresh_token: Type.Optional(
      Type.String({ description: 'Refresh token value for refresh token flow.' }),
    ),
    scope: Type.String({
      description: "Authorization scope. Use 'privileged' for private endpoints.",
    }),
    user_id: Type.Optional(Type.Integer({ description: 'Value for user_id grant type flow.' })),
    username: Type.Optional(
      Type.String({ description: 'MW Account email (to be used in password grant type)' }),
    ),
  },
  { ref: 'TokenRequest' },
)

export type TokenRequest = Static<typeof TokenRequestSchema>

export const TranslationMemoryUnitSchema = Type.Object(
  {
    sourceLanguage: Type.Optional(Type.String()),
    sourceText: Type.Optional(Type.String()),
    targetLanguage: Type.Optional(Type.String()),
    targetText: Type.Optional(Type.String()),
  },
  { ref: 'TranslationMemoryUnit' },
)

export type TranslationMemoryUnit = Static<typeof TranslationMemoryUnitSchema>

export const UpdatePaymentInfoSchema = Type.Intersect(
  [
    AddressSchema,
    Type.Object({
      bin: Type.Optional(Type.String()),
      save_as_corporate_primary: Type.Optional(Type.Boolean()),
      share_with_corporate_users: Type.Optional(Type.Boolean()),
      stripeToken: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'UpdatePaymentInfo' },
)

export type UpdatePaymentInfo = Static<typeof UpdatePaymentInfoSchema>

export const UseAsDraftPayloadSchema = Type.Object(
  {
    fromFileId: Type.Optional(Type.Number()),
    fromManualTranslationFileId: Type.Optional(Type.Number()),
    toManualTranslationFileId: Type.Optional(Type.Number()),
  },
  { ref: 'UseAsDraftPayload' },
)

export type UseAsDraftPayload = Static<typeof UseAsDraftPayloadSchema>

export const UseAsRegularPayloadSchema = Type.Object(
  {
    allowOriginalFilePreview: Type.Optional(Type.Boolean()),
    allowReviewInManualEditor: Type.Optional(Type.Boolean()),
    disableInvitations: Type.Optional(Type.Boolean()),
    fromManualTranslationFileId: Type.Optional(Type.Number()),
    hideNumbers: Type.Optional(Type.Boolean()),
    recreate: Type.Optional(Type.Boolean()),
  },
  { ref: 'UseAsRegularPayload' },
)

export type UseAsRegularPayload = Static<typeof UseAsRegularPayloadSchema>

export const UserGroupListSchema = Type.Object(
  {
    meta: Type.Optional(PagingMetaSchema),
    user_groups: Type.Optional(Type.Array(UserGroupSchema)),
  },
  { ref: 'UserGroupList' },
)

export type UserGroupList = Static<typeof UserGroupListSchema>

export const UserListSchema = Type.Object(
  { meta: Type.Optional(PagingMetaSchema), users: Type.Optional(Type.Array(UserSchema)) },
  { ref: 'UserList' },
)

export type UserList = Static<typeof UserListSchema>

export const UserUpdateContentSchema = Type.Intersect(
  [
    AddressSchema,
    Type.Object({
      birthday: Type.Optional(Type.String({ format: 'date' })),
      email: Type.Optional(Type.String({ description: 'Optional. User e-mail.' })),
      first_name: Type.Optional(Type.String({ description: 'Optional. User first name.' })),
      id: Type.Optional(Type.Integer({ description: 'Optional. ID of the user being updated.' })),
      last_name: Type.Optional(Type.String({ description: 'Optional. User last name.' })),
      notifications: Type.Optional(
        Type.Object(
          {
            phone_number: Type.Optional(Type.String({ description: 'User phone number' })),
            sms_enabled: Type.Optional(
              Type.Boolean({ description: 'User sms notification setting' }),
            ),
          },
          { description: 'Notification settings' },
        ),
      ),
      notify: Type.Optional(
        Type.Boolean({
          description:
            'Notify new user account creation with login information and MotaWord introduction.',
        }),
      ),
      paypal_email: Type.Optional(Type.String({ description: 'Optional. Vendor paypal e-mail' })),
      require_1099: Type.Optional(
        Type.Boolean({
          description: 'Optional. Whether this vendor requires 1099 form in US for their earnings.',
        }),
      ),
      user_groups: Type.Optional(
        Type.Array(Type.Integer(), { description: 'A list of user group IDs' }),
      ),
    }),
  ],
  { ref: 'UserUpdateContent' },
)

export type UserUpdateContent = Static<typeof UserUpdateContentSchema>

export const UsersReportSchema = Type.Object(
  {
    meta: Type.Optional(PagingMetaSchema),
    report: Type.Optional(
      Type.Array(
        Type.Object({
          currency: Type.Optional(Type.String()),
          spending: Type.Optional(Type.Number()),
          user: Type.Optional(UserSchema),
          word_count: Type.Optional(Type.Integer()),
        }),
      ),
    ),
  },
  { ref: 'UsersReport' },
)

export type UsersReport = Static<typeof UsersReportSchema>

export const VendorWithNeedsSchema = Type.Object(
  {
    matchedNeeds: Type.Optional(Type.Array(FileNeedsVendorSchema)),
    userId: Type.Optional(Type.Integer()),
  },
  { ref: 'VendorWithNeeds' },
)

export type VendorWithNeeds = Static<typeof VendorWithNeedsSchema>

export const VendorInvitationListSchema = Type.Object(
  { vendors: Type.Optional(Type.Array(VendorWithNeedsSchema)) },
  { ref: 'VendorInvitationList' },
)

export type VendorInvitationList = Static<typeof VendorInvitationListSchema>

export const VendorTagSchema = Type.Object(
  { color: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'VendorTag' },
)

export type VendorTag = Static<typeof VendorTagSchema>

export const WebhookSchema = Type.Object(
  {
    callback_url: Type.Optional(
      Type.String({
        description:
          "Webhook URL. We will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
      }),
    ),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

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
