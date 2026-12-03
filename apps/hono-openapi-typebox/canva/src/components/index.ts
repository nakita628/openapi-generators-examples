import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CreditQuotaUsageSummarySchema = Type.Object(
  {
    used_percentage: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description:
          "The percentage of the caller's credit quota that has been consumed in the current\nbilling interval, from 0 to 100.",
      }),
    ),
    resets_at: Type.Optional(
      Type.Integer({
        description:
          'Unix timestamp (seconds from the Unix epoch) of when the credit quota resets for\nthe caller.',
      }),
    ),
    using_bonus_credits: Type.Optional(
      Type.Boolean({
        description:
          'Whether the caller is currently consuming bonus credits (credits beyond their base\nplan allocation).',
      }),
    ),
  },
  {
    ref: 'CreditQuotaUsageSummary',
    description: "A summary of the caller's credit quota usage at the time of the request.",
  },
)

export type CreditQuotaUsageSummary = Static<typeof CreditQuotaUsageSummarySchema>

export const CreditQuotaSuccessInfoSchema = Type.Intersect(
  [
    CreditQuotaUsageSummarySchema,
    Type.Object({
      usage_review_link: Type.Optional(
        Type.String({
          description:
            'A URL to the Canva credit usage dashboard where the caller can review their\ncurrent credit consumption. Not present if unavailable.',
        }),
      ),
    }),
  ],
  {
    ref: 'CreditQuotaSuccessInfo',
    description: 'Credit quota usage information returned on a successful generation request.',
  },
)

export type CreditQuotaSuccessInfo = Static<typeof CreditQuotaSuccessInfoSchema>

export const CreditQuotaErrorInfoSchema = Type.Intersect(
  [
    CreditQuotaUsageSummarySchema,
    Type.Object({
      upgrade_url: Type.Optional(
        Type.String({
          description:
            "URL built from the user's current plan and eligibility for an AI pass. Not present\nif no upgrade path is available (e.g. already on highest plan or ineligible for AI pass).",
        }),
      ),
      cooldown_ends_at: Type.Optional(
        Type.Integer({
          description:
            'Unix timestamp (seconds from the Unix epoch) of when the cooldown period ends. Only\nset when `code` is `credit_quota_cooldown`. Not present for `credit_quota_exceeded`\nerrors.',
        }),
      ),
      is_admin: Type.Boolean({
        description:
          'Whether the caller is a team admin. Allows clients to tailor error messaging\n(e.g. "contact your admin" vs "upgrade your plan").',
      }),
      generation_pending: Type.Optional(
        Type.Boolean({
          description:
            'True if another generation is currently in flight and consuming quota. Only\nmeaningful for paid users with cooldown enabled. Not present for free users where this\ncannot be determined.',
        }),
      ),
    }),
  ],
  {
    ref: 'CreditQuotaErrorInfo',
    description:
      'Credit quota information returned when a request is rejected due to quota exhaustion\nor a cooldown period.',
  },
)

export type CreditQuotaErrorInfo = Static<typeof CreditQuotaErrorInfoSchema>

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('internal_error'),
    Type.Literal('invalid_field'),
    Type.Literal('invalid_header_value'),
    Type.Literal('permission_denied'),
    Type.Literal('too_many_requests'),
    Type.Literal('not_found'),
    Type.Literal('bad_request_body'),
    Type.Literal('bad_http_method'),
    Type.Literal('bad_request_params'),
    Type.Literal('bad_query_params'),
    Type.Literal('user_role_required'),
    Type.Literal('endpoint_not_found'),
    Type.Literal('endpoint_gone'),
    Type.Literal('unsupported_version'),
    Type.Literal('invalid_access_token'),
    Type.Literal('revoked_access_token'),
    Type.Literal('missing_field'),
    Type.Literal('missing_scope'),
    Type.Literal('invalid_grant'),
    Type.Literal('invalid_request'),
    Type.Literal('invalid_client'),
    Type.Literal('unauthorized_client'),
    Type.Literal('unsupported_grant_type'),
    Type.Literal('invalid_scope'),
    Type.Literal('invalid_basic_header'),
    Type.Literal('invalid_file_format'),
    Type.Literal('quota_exceeded'),
    Type.Literal('credit_quota_exceeded'),
    Type.Literal('credit_quota_cooldown'),
    Type.Literal('app_credit_quota_exceeded'),
    Type.Literal('unsupported_content_type'),
    Type.Literal('request_too_large'),
    Type.Literal('model_capacity_reached'),
    Type.Literal('folder_not_found'),
    Type.Literal('item_in_multiple_folders'),
    Type.Literal('asset_not_found'),
    Type.Literal('unsupported_asset'),
    Type.Literal('asset_not_ready'),
    Type.Literal('max_limit_reached'),
    Type.Literal('permission_not_found'),
    Type.Literal('permission_exists'),
    Type.Literal('unauthorized_user'),
    Type.Literal('user_not_found'),
    Type.Literal('user_not_eligible'),
    Type.Literal('group_not_found'),
    Type.Literal('app_not_found'),
    Type.Literal('app_has_non_draft_versions'),
    Type.Literal('invalid_status_transition'),
    Type.Literal('translation_validation_failed'),
    Type.Literal('content_not_found'),
    Type.Literal('doctype_not_found'),
    Type.Literal('design_not_found'),
    Type.Literal('offset_too_large'),
    Type.Literal('page_not_found'),
    Type.Literal('design_or_comment_not_found'),
    Type.Literal('design_or_thread_not_found'),
    Type.Literal('review_dismissed'),
    Type.Literal('design_type_not_found'),
    Type.Literal('team_not_found'),
    Type.Literal('team_is_default'),
    Type.Literal('comment_not_found'),
    Type.Literal('too_many_comments'),
    Type.Literal('too_many_replies'),
    Type.Literal('message_too_long'),
    Type.Literal('thread_not_found'),
    Type.Literal('reply_not_found'),
    Type.Literal('design_not_fillable'),
    Type.Literal('autofill_data_invalid'),
    Type.Literal('feature_not_available'),
    Type.Literal('unsupported_design_type'),
    Type.Literal('design_generation_not_enabled'),
    Type.Literal('design_generation_rejected'),
    Type.Literal('license_required'),
    Type.Literal('input_unsafe'),
    Type.Literal('display_name_unavailable'),
    Type.Literal('user_not_managed'),
    Type.Literal('saml_team_id_conflict'),
    Type.Literal('saml_name_id_not_available'),
    Type.Literal('user_linked_to_another_idp'),
    Type.Literal('user_email_unverified'),
    Type.Literal('user_not_active'),
    Type.Literal('user_pending_consent'),
    Type.Literal('account_exists'),
    Type.Literal('domain_restricted'),
    Type.Literal('user_already_member'),
  ],
  {
    ref: 'ErrorCode',
    description:
      'A short string indicating what failed. This field can be used to handle errors programmatically.\n',
  },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorSchema = Type.Object(
  {
    code: ErrorCodeSchema,
    message: Type.String({ description: 'A human-readable description of what went wrong.' }),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const CreditQuotaErrorSchema = Type.Intersect(
  [ErrorSchema, Type.Object({ quota_usage: Type.Optional(CreditQuotaErrorInfoSchema) })],
  {
    ref: 'CreditQuotaError',
    description:
      'Returned when a request is rejected because the caller has exceeded their credit quota\nor is in a cooldown period after heavy usage.',
  },
)

export type CreditQuotaError = Static<typeof CreditQuotaErrorSchema>

export const GetDesignAnalyticsResponseSchema = Type.Object(
  {
    average_view_duration_seconds: Type.Optional(
      Type.Integer({ description: 'The average view duration in seconds.', examples: [42] }),
    ),
    total_view_duration_seconds: Type.Optional(
      Type.Integer({ description: 'The total view duration in seconds.', examples: [5040] }),
    ),
    unique_view_count: Type.Integer({
      description: 'The number of unique viewers.',
      examples: [87],
    }),
    total_view_count: Type.Integer({ description: 'The total number of views.', examples: [120] }),
  },
  { ref: 'GetDesignAnalyticsResponse', description: 'Aggregated analytics metrics for a design.' },
)

export type GetDesignAnalyticsResponse = Static<typeof GetDesignAnalyticsResponseSchema>

export const TeamUserSchema = Type.Object(
  {
    user_id: Type.Optional(
      Type.String({ description: 'The ID of the user.', examples: ['auDAbliZ2rQNNOsUl5OLu'] }),
    ),
    team_id: Type.Optional(
      Type.String({
        description: "The ID of the user's Canva Team.",
        examples: ['Oi2RJILTrKk0KRhRUZozX'],
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The name of the user as shown in the Canva UI.',
        examples: ['Jane Doe'],
      }),
    ),
  },
  {
    ref: 'TeamUser',
    description: 'Metadata for the user, consisting of the User ID, Team ID, and display name.',
  },
)

export type TeamUser = Static<typeof TeamUserSchema>

export const DesignAnalyticsViewerTypeSchema = Type.Union(
  [Type.Literal('editor'), Type.Literal('commenter'), Type.Literal('viewer')],
  { ref: 'DesignAnalyticsViewerType', description: 'How the viewer accessed the design.' },
)

export type DesignAnalyticsViewerType = Static<typeof DesignAnalyticsViewerTypeSchema>

export const DesignAnalyticsViewerVisibilitySchema = Type.Union(
  [
    Type.Literal('shown'),
    Type.Literal('anonymous'),
    Type.Literal('opt_out'),
    Type.Literal('another_team'),
    Type.Literal('deleted'),
  ],
  {
    ref: 'DesignAnalyticsViewerVisibility',
    description: 'How this viewer should be presented to the caller.',
  },
)

export type DesignAnalyticsViewerVisibility = Static<typeof DesignAnalyticsViewerVisibilitySchema>

export const DesignAnalyticsViewerFormFactorSchema = Type.Union(
  [Type.Literal('small'), Type.Literal('large')],
  {
    ref: 'DesignAnalyticsViewerFormFactor',
    description: 'The device form factor used to view the design.',
  },
)

export type DesignAnalyticsViewerFormFactor = Static<typeof DesignAnalyticsViewerFormFactorSchema>

export const ViewerSchema = Type.Object(
  {
    viewer_id: Type.String({
      description:
        'An opaque identifier for the viewer. Use this value when filtering page view results by viewer.',
      examples: ['b2d44753-f996-46ff-8f01-d4143911550f'],
    }),
    user: Type.Optional(TeamUserSchema),
    last_viewed_at: Type.Integer({
      description:
        'When the viewer most recently opened the design, as a Unix timestamp (in seconds since the Unix Epoch).',
      examples: [1748044800],
    }),
    viewer_type: DesignAnalyticsViewerTypeSchema,
    visibility: DesignAnalyticsViewerVisibilitySchema,
    total_view_duration_seconds: Type.Optional(
      Type.Integer({
        description: 'The total time this viewer has spent viewing the design, in seconds.',
        examples: [312],
      }),
    ),
    first_viewed_at: Type.Optional(
      Type.Integer({
        description:
          'When the viewer first viewed the design, as a Unix timestamp (in seconds since the Unix Epoch).',
        examples: [1745452800],
      }),
    ),
    pages_viewed: Type.Optional(
      Type.Integer({
        description: 'The number of pages this viewer viewed for more than one second.',
        examples: [8],
      }),
    ),
    form_factor: Type.Optional(DesignAnalyticsViewerFormFactorSchema),
    device_operating_system: Type.Optional(
      Type.String({
        description: "The simplified operating system name for the viewer's device.",
        examples: ['macOS'],
      }),
    ),
    city_country: Type.Optional(
      Type.String({
        description:
          'The viewer location as city and country. This is only returned for anonymous viewers.',
        examples: ['Sydney, Australia'],
      }),
    ),
    total_view_count: Type.Optional(
      Type.Integer({
        description: 'The number of times this viewer opened the design.',
        examples: [14],
      }),
    ),
  },
  { ref: 'Viewer', description: 'A viewer and their engagement metrics for the design.' },
)

export type Viewer = Static<typeof ViewerSchema>

export const GetDesignAnalyticsViewersResponseSchema = Type.Object(
  {
    items: Type.Array(ViewerSchema, { description: 'The list of viewers.' }),
    continuation: Type.Optional(
      Type.String({
        description:
          'If the success response contains a continuation token, there are more viewers you can list. You can use this token as a query parameter and retrieve more viewers from the list, for example `/v1/designs/{designId}/analytics/viewers?continuation={continuation}`.\n\nTo retrieve all viewers, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      }),
    ),
  },
  {
    ref: 'GetDesignAnalyticsViewersResponse',
    description: 'Successful response from a `getDesignAnalyticsViewers` request.',
  },
)

export type GetDesignAnalyticsViewersResponse = Static<
  typeof GetDesignAnalyticsViewersResponseSchema
>

export const ViewsAtTimeSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The number of views in this bucket.', examples: [15] }),
    bucket_start_at: Type.Integer({
      description:
        'When this time bucket starts, as a Unix timestamp (in seconds since the Unix Epoch).',
      examples: [1745452800],
    }),
  },
  { ref: 'ViewsAtTime', description: 'A single time bucket of view counts.' },
)

export type ViewsAtTime = Static<typeof ViewsAtTimeSchema>

export const GetDesignAnalyticsViewsOverTimeResponseSchema = Type.Object(
  {
    items: Type.Array(ViewsAtTimeSchema, { description: 'The list of time buckets.' }),
    continuation: Type.Optional(
      Type.String({
        description:
          'If the success response contains a continuation token, there are more time buckets you can list. You can use this token as a query parameter and retrieve more time buckets from the list, for example `/v1/designs/{designId}/analytics/views-over-time?continuation={continuation}`.\n\nTo retrieve all time buckets, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      }),
    ),
  },
  {
    ref: 'GetDesignAnalyticsViewsOverTimeResponse',
    description: 'Successful response from a `getDesignAnalyticsViewsOverTime` request.',
  },
)

export type GetDesignAnalyticsViewsOverTimeResponse = Static<
  typeof GetDesignAnalyticsViewsOverTimeResponseSchema
>

export const PageViewFilterByViewerSchema = Type.Object(
  {
    type: Type.Literal('by_viewer', { examples: ['by_viewer'] }),
    link_id: Type.Optional(
      Type.String({
        description:
          'Filters to viewer traffic from a specific trackable link. Omit this field to target viewer traffic that did not come from a trackable link.',
        examples: ['hddb98a3716'],
      }),
    ),
    viewer_id: Type.String({
      description: 'The viewer ID to filter by.',
      examples: ['b2d44753-f996-46ff-8f01-d4143911550f'],
    }),
  },
  { ref: 'PageViewFilterByViewer' },
)

export type PageViewFilterByViewer = Static<typeof PageViewFilterByViewerSchema>

export const PageViewFilterForEditorSchema = Type.Object(
  { type: Type.Literal('for_editor', { examples: ['for_editor'] }) },
  { ref: 'PageViewFilterForEditor' },
)

export type PageViewFilterForEditor = Static<typeof PageViewFilterForEditorSchema>

export const PageViewFilterByLinkSchema = Type.Object(
  {
    type: Type.Literal('by_link', { examples: ['by_link'] }),
    link_id: Type.String({
      description: 'The trackable link ID to filter by.',
      examples: ['hddb98a3716'],
    }),
  },
  { ref: 'PageViewFilterByLink' },
)

export type PageViewFilterByLink = Static<typeof PageViewFilterByLinkSchema>

export const PageViewFilterSchema = Type.Union(
  [
    Type.Intersect([
      PageViewFilterByViewerSchema,
      Type.Object({ type: Type.Literal('by_viewer') }),
    ]),
    Type.Intersect([
      PageViewFilterForEditorSchema,
      Type.Object({ type: Type.Literal('for_editor') }),
    ]),
    Type.Intersect([PageViewFilterByLinkSchema, Type.Object({ type: Type.Literal('by_link') })]),
  ],
  { ref: 'PageViewFilter', description: 'A filter for page view data.' },
)

export type PageViewFilter = Static<typeof PageViewFilterSchema>

export const GetDesignAnalyticsPageViewsRequestSchema = Type.Object(
  {
    page_ids: Type.Array(Type.String({ examples: ['PBBKfZml7MRHRQVw'] }), {
      minItems: 1,
      maxItems: 100,
      description: 'The design page IDs to retrieve view duration data for.',
      examples: [['PBBKfZml7MRHRQVw', 'PBBKfZml7Mghjsdg']],
    }),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of page results to return per page.',
        examples: [50],
        default: 50,
      }),
    ),
    continuation: Type.Optional(
      Type.String({
        description:
          'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      }),
    ),
    filter: Type.Optional(PageViewFilterSchema),
  },
  {
    ref: 'GetDesignAnalyticsPageViewsRequest',
    description: 'Filters and pagination controls for page-level analytics.',
  },
)

export type GetDesignAnalyticsPageViewsRequest = Static<
  typeof GetDesignAnalyticsPageViewsRequestSchema
>

export const PageViewDurationSchema = Type.Object(
  {
    page_id: Type.Optional(
      Type.String({
        description: 'The page ID. This is omitted for design types that do not support page IDs.',
        examples: ['PBBKfZml7MRHRQVw'],
      }),
    ),
    total_view_duration_seconds: Type.Integer({
      description: 'The total time spent viewing this page, in seconds.',
      examples: [1860],
    }),
    average_duration_seconds: Type.Optional(
      Type.Number({
        description:
          'The average time spent viewing this page, in seconds. This is omitted for `by_viewer` filters.',
        examples: [21.5],
      }),
    ),
    unique_view_count: Type.Optional(
      Type.Integer({
        description:
          'The number of unique viewers for this page. This is omitted for `by_viewer` filters.',
        examples: [87],
      }),
    ),
  },
  { ref: 'PageViewDuration', description: 'View duration metrics for a single page.' },
)

export type PageViewDuration = Static<typeof PageViewDurationSchema>

export const GetDesignAnalyticsPageViewsResponseSchema = Type.Object(
  {
    items: Type.Array(PageViewDurationSchema, { description: 'The list of page view durations.' }),
    continuation: Type.Optional(
      Type.String({
        description:
          'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      }),
    ),
  },
  {
    ref: 'GetDesignAnalyticsPageViewsResponse',
    description: 'Successful response from a `getDesignAnalyticsPageViews` request.',
  },
)

export type GetDesignAnalyticsPageViewsResponse = Static<
  typeof GetDesignAnalyticsPageViewsResponseSchema
>

export const TrackableLinkSchema = Type.Object(
  {
    link_id: Type.String({
      description: 'The ID of the trackable link.',
      examples: ['hddb98a3716'],
    }),
    name: Type.Optional(
      Type.String({
        description: 'The user-visible name of the trackable link.',
        examples: ['Newsletter link'],
      }),
    ),
    total_view_count: Type.Optional(
      Type.Integer({ description: 'The total number of views for this link.', examples: [64] }),
    ),
    unique_view_count: Type.Optional(
      Type.Integer({ description: 'The number of unique viewers for this link.', examples: [41] }),
    ),
    total_view_duration_seconds: Type.Optional(
      Type.Integer({
        description: 'The total time this link has been viewed, in seconds.',
        examples: [2580],
      }),
    ),
    average_view_duration_seconds: Type.Optional(
      Type.Integer({
        description: 'The average time this link has been viewed, in seconds.',
        examples: [40],
      }),
    ),
    last_viewed_at: Type.Optional(
      Type.Integer({
        description:
          'When this link was most recently viewed, as a Unix timestamp (in seconds since the Unix Epoch).',
        examples: [1748044800],
      }),
    ),
  },
  { ref: 'TrackableLink', description: 'Metrics for a trackable link.' },
)

export type TrackableLink = Static<typeof TrackableLinkSchema>

export const GetDesignAnalyticsLinksResponseSchema = Type.Object(
  {
    items: Type.Array(TrackableLinkSchema, { description: 'The list of trackable links.' }),
    continuation: Type.Optional(
      Type.String({
        description:
          'If the success response contains a continuation token, there are more links you can list. You can use this token as a query parameter and retrieve more links from the list, for example `/v1/designs/{designId}/analytics/links?continuation={continuation}`.\n\nTo retrieve all links, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      }),
    ),
  },
  {
    ref: 'GetDesignAnalyticsLinksResponse',
    description: 'Successful response from a `getDesignAnalyticsLinks` request.',
  },
)

export type GetDesignAnalyticsLinksResponse = Static<typeof GetDesignAnalyticsLinksResponseSchema>

export const JsonWebKeySchema = Type.Object(
  {
    alg: Type.Optional(
      Type.String({
        description:
          'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
      }),
    ),
    kid: Type.String({
      description:
        'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover. When "kid" values are used within a JWK Set,\ndifferent keys within the JWK Set SHOULD use distinct "kid" values.\nThe "kid" value is a case-sensitive string.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
    }),
    kty: Type.String({
      description:
        'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". The "kty" value is a\ncase-sensitive string. At the moment, only "RSA" is supported.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
    }),
    n: Type.String({
      description:
        'The "n" (modulus) parameter contains the modulus value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
    }),
    e: Type.String({
      description:
        'The "e" (exponent) parameter contains the exponent value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
    }),
    use: Type.Optional(
      Type.String({
        description:
          'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
      }),
    ),
  },
  {
    ref: 'JsonWebKey',
    description:
      'Standard Json Web Key specification following https://www.rfc-editor.org/rfc/rfc7517 and\nhttps://www.rfc-editor.org/rfc/rfc7518.html.',
  },
)

export type JsonWebKey = Static<typeof JsonWebKeySchema>

export const GetAppJwksResponseSchema = Type.Object(
  {
    keys: Type.Array(JsonWebKeySchema, {
      description:
        'The value of the "keys" parameter is an array of JWK values. The order of keys has no\nmeaning.',
    }),
  },
  { ref: 'GetAppJwksResponse' },
)

export type GetAppJwksResponse = Static<typeof GetAppJwksResponseSchema>

export const CreateUrlAssetUploadJobRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'A name for the asset.',
      examples: ['My Awesome Asset'],
    }),
    url: Type.String({
      minLength: 8,
      maxLength: 2048,
      description:
        'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
      examples: ['https://example.com/my_asset_to_upload.jpg'],
    }),
  },
  { ref: 'CreateUrlAssetUploadJobRequest' },
)

export type CreateUrlAssetUploadJobRequest = Static<typeof CreateUrlAssetUploadJobRequestSchema>

export const AssetUploadStatusSchema = Type.Union(
  [Type.Literal('failed'), Type.Literal('in_progress'), Type.Literal('success')],
  {
    ref: 'AssetUploadStatus',
    description: 'Status of the asset upload job.',
    examples: ['success'],
  },
)

export type AssetUploadStatus = Static<typeof AssetUploadStatusSchema>

export const AssetUploadErrorCodeSchema = Type.Union(
  [Type.Literal('file_too_big'), Type.Literal('import_failed'), Type.Literal('fetch_failed')],
  {
    ref: 'AssetUploadErrorCode',
    description:
      'A short string indicating why the upload failed. This field can be used to handle errors\nprogrammatically.',
    examples: ['file_too_big'],
  },
)

export type AssetUploadErrorCode = Static<typeof AssetUploadErrorCodeSchema>

export const AssetUploadErrorSchema = Type.Object(
  {
    code: AssetUploadErrorCodeSchema,
    message: Type.String({
      description: 'A human-readable description of what went wrong.',
      examples: ['Failed to import because the file is too big.'],
    }),
  },
  {
    ref: 'AssetUploadError',
    description: 'If the upload fails, this object provides details about the error.',
  },
)

export type AssetUploadError = Static<typeof AssetUploadErrorSchema>

export const AssetTypeSchema = Type.Union([Type.Literal('image'), Type.Literal('video')], {
  ref: 'AssetType',
  description: 'Type of an asset.',
  examples: ['image'],
})

export type AssetType = Static<typeof AssetTypeSchema>

export const ImportStatusStateSchema = Type.Union(
  [Type.Literal('failed'), Type.Literal('in_progress'), Type.Literal('success')],
  {
    ref: 'ImportStatusState',
    description: 'State of the import job for an uploaded asset.',
    examples: ['success'],
    deprecated: true,
  },
)

export type ImportStatusState = Static<typeof ImportStatusStateSchema>

export const ImportErrorCodeSchema = Type.Union(
  [Type.Literal('file_too_big'), Type.Literal('import_failed')],
  {
    ref: 'ImportErrorCode',
    description:
      'A short string indicating why the upload failed. This field can be used to handle errors programmatically.\n',
    deprecated: true,
  },
)

export type ImportErrorCode = Static<typeof ImportErrorCodeSchema>

export const ImportErrorSchema = Type.Object(
  {
    code: ImportErrorCodeSchema,
    message: Type.String({ description: 'A human-readable description of what went wrong.' }),
  },
  {
    ref: 'ImportError',
    description: 'If the import fails, this object provides details about the error.',
    deprecated: true,
  },
)

export type ImportError = Static<typeof ImportErrorSchema>

export const ImportStatusSchema = Type.Object(
  { state: ImportStatusStateSchema, error: Type.Optional(ImportErrorSchema) },
  { ref: 'ImportStatus', description: 'The import status of the asset.', deprecated: true },
)

export type ImportStatus = Static<typeof ImportStatusSchema>

export const TeamUserSummarySchema = Type.Object(
  {
    user_id: Type.String({
      description: 'The ID of the user.',
      examples: ['auDAbliZ2rQNNOsUl5OLu'],
    }),
    team_id: Type.String({
      description: "The ID of the user's Canva Team.",
      examples: ['Oi2RJILTrKk0KRhRUZozX'],
    }),
  },
  {
    ref: 'TeamUserSummary',
    description: 'Metadata for the user, consisting of the User ID and Team ID.',
  },
)

export type TeamUserSummary = Static<typeof TeamUserSummarySchema>

export const ThumbnailSchema = Type.Object(
  {
    width: Type.Integer({
      description: 'The width of the thumbnail image in pixels.',
      examples: [595],
    }),
    height: Type.Integer({
      description: 'The height of the thumbnail image in pixels.',
      examples: [335],
    }),
    url: Type.String({
      description:
        "A URL for retrieving the thumbnail image.\nThis URL expires after 15 minutes. This URL includes a query string\nthat's required for retrieving the thumbnail.",
      examples: [
        'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
      ],
    }),
  },
  { ref: 'Thumbnail', description: 'A thumbnail image representing the object.' },
)

export type Thumbnail = Static<typeof ThumbnailSchema>

export const ImageMetadataSchema = Type.Object(
  {
    type: Type.Literal('image'),
    width: Type.Optional(
      Type.Integer({ description: 'The width of the image in pixels.', examples: [1920] }),
    ),
    height: Type.Optional(
      Type.Integer({ description: 'The height of the image in pixels.', examples: [1080] }),
    ),
    smart_tags: Type.Optional(
      Type.Array(Type.String({ maxLength: 50 }), {
        description: 'AI-generated tags for the image.',
        examples: [['landscape', 'sunset', 'mountains', 'nature']],
      }),
    ),
  },
  { ref: 'ImageMetadata' },
)

export type ImageMetadata = Static<typeof ImageMetadataSchema>

export const VideoMetadataSchema = Type.Object(
  {
    type: Type.Literal('video'),
    width: Type.Integer({ description: 'The width of the video in pixels.', examples: [1920] }),
    height: Type.Integer({ description: 'The height of the video in pixels.', examples: [1080] }),
    duration: Type.Optional(
      Type.Integer({ description: 'The duration of the video in seconds.', examples: [60] }),
    ),
  },
  { ref: 'VideoMetadata' },
)

export type VideoMetadata = Static<typeof VideoMetadataSchema>

export const AssetMetadataSchema = Type.Union(
  [
    Type.Intersect([ImageMetadataSchema, Type.Object({ type: Type.Literal('image') })]),
    Type.Intersect([VideoMetadataSchema, Type.Object({ type: Type.Literal('video') })]),
  ],
  { ref: 'AssetMetadata', description: 'Type-specific metadata for the asset.' },
)

export type AssetMetadata = Static<typeof AssetMetadataSchema>

export const AssetSchema = Type.Object(
  {
    type: AssetTypeSchema,
    id: Type.String({ description: 'The ID of the asset.', examples: ['Msd59349ff'] }),
    name: Type.String({ description: 'The name of the asset.', examples: ['My Awesome Upload'] }),
    tags: Type.Array(Type.String(), {
      description:
        'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
      examples: [['image', 'holiday', 'best day ever']],
    }),
    import_status: Type.Optional(ImportStatusSchema),
    created_at: Type.Integer({
      description:
        'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      examples: [1377396000],
    }),
    updated_at: Type.Integer({
      description:
        'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      examples: [1692928800],
    }),
    owner: TeamUserSummarySchema,
    thumbnail: Type.Optional(ThumbnailSchema),
    metadata: Type.Optional(AssetMetadataSchema),
  },
  { ref: 'Asset', description: 'The asset object, which contains metadata about the asset.' },
)

export type Asset = Static<typeof AssetSchema>

export const AssetUploadJobSchema = Type.Object(
  {
    id: Type.String({
      description: 'The ID of the asset upload job.',
      examples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'],
    }),
    status: AssetUploadStatusSchema,
    error: Type.Optional(AssetUploadErrorSchema),
    asset: Type.Optional(AssetSchema),
  },
  {
    ref: 'AssetUploadJob',
    description: 'The status of the asset upload job.',
    examples: [
      {
        id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
        status: 'success',
        asset: {
          id: 'Msd59349ff',
          type: 'image',
          name: 'My Awesome Upload',
          tags: ['image', 'holiday', 'best day ever'],
          owner: { user_id: 'oU123456AbCdE', team_id: 'oB123456AbCdE' },
          created_at: 1377396000,
          updated_at: 1692928800,
          thumbnail: {
            width: 595,
            height: 335,
            url: 'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
          },
        },
      },
    ],
  },
)

export type AssetUploadJob = Static<typeof AssetUploadJobSchema>

export const CreateUrlAssetUploadJobResponseSchema = Type.Object(
  { job: AssetUploadJobSchema },
  { ref: 'CreateUrlAssetUploadJobResponse' },
)

export type CreateUrlAssetUploadJobResponse = Static<typeof CreateUrlAssetUploadJobResponseSchema>

export const GetUrlAssetUploadJobResponseSchema = Type.Object(
  { job: AssetUploadJobSchema },
  { ref: 'GetUrlAssetUploadJobResponse' },
)

export type GetUrlAssetUploadJobResponse = Static<typeof GetUrlAssetUploadJobResponseSchema>

export const GetAssetResponseSchema = Type.Object(
  { asset: AssetSchema },
  { ref: 'GetAssetResponse' },
)

export type GetAssetResponse = Static<typeof GetAssetResponseSchema>

export const UpdateAssetRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          'The name of the asset. This is shown in the Canva UI.\nWhen this field is undefined or empty, nothing is updated.',
        examples: ['My Awesome Upload'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String({ maxLength: 50 }), {
        maxItems: 50,
        description:
          'The replacement tags for the asset.\nWhen this field is undefined, nothing is updated.',
        examples: [['image', 'holiday', 'best day ever']],
      }),
    ),
  },
  { ref: 'UpdateAssetRequest' },
)

export type UpdateAssetRequest = Static<typeof UpdateAssetRequestSchema>

export const UpdateAssetResponseSchema = Type.Object(
  { asset: AssetSchema },
  { ref: 'UpdateAssetResponse' },
)

export type UpdateAssetResponse = Static<typeof UpdateAssetResponseSchema>

export const AssetSummarySchema = Type.Object(
  {
    type: AssetTypeSchema,
    id: Type.String({ description: 'The ID of the asset.', examples: ['Msd59349ff'] }),
    name: Type.String({ description: 'The name of the asset.', examples: ['My Awesome Upload'] }),
    tags: Type.Array(Type.String(), {
      description:
        'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
      examples: [['image', 'holiday', 'best day ever']],
    }),
    created_at: Type.Integer({
      description:
        'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      examples: [1377396000],
    }),
    updated_at: Type.Integer({
      description:
        'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      examples: [1692928800],
    }),
    thumbnail: Type.Optional(ThumbnailSchema),
  },
  { ref: 'AssetSummary', description: 'An object representing an asset with associated metadata.' },
)

export type AssetSummary = Static<typeof AssetSummarySchema>

export const CreateAssetUploadJobResponseSchema = Type.Object(
  { job: AssetUploadJobSchema },
  { ref: 'CreateAssetUploadJobResponse' },
)

export type CreateAssetUploadJobResponse = Static<typeof CreateAssetUploadJobResponseSchema>

export const GetAssetUploadJobResponseSchema = Type.Object(
  { job: AssetUploadJobSchema },
  { ref: 'GetAssetUploadJobResponse' },
)

export type GetAssetUploadJobResponse = Static<typeof GetAssetUploadJobResponseSchema>

export const AssetUploadMetadataSchema = Type.Object(
  {
    name_base64: Type.String({
      minLength: 1,
      description:
        'The asset\'s name, encoded in Base64.\n\nThe maximum length of an asset name in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows names containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Upload 🚀" Base64 encoded\nis `TXkgQXdlc29tZSBVcGxvYWQg8J+agA==`.',
      examples: ['TXkgQXdlc29tZSBVcGxvYWQg8J+agA=='],
    }),
  },
  { ref: 'AssetUploadMetadata', description: 'Metadata for the asset being uploaded.' },
)

export type AssetUploadMetadata = Static<typeof AssetUploadMetadataSchema>

export const DatasetImageValueSchema = Type.Object(
  {
    type: Type.Literal('image'),
    asset_id: Type.String({
      description: '`asset_id` of the image to insert into the template element.',
      examples: ['Msd59349ff'],
    }),
  },
  { ref: 'DatasetImageValue', description: 'If the data field is an image field.' },
)

export type DatasetImageValue = Static<typeof DatasetImageValueSchema>

export const DatasetVideoValueSchema = Type.Object(
  {
    type: Type.Literal('video'),
    asset_id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: '`asset_id` of the video to insert into the template element.',
      examples: ['VAHCkrNUANI'],
    }),
  },
  { ref: 'DatasetVideoValue', description: 'If autofilling a video into an image data field.' },
)

export type DatasetVideoValue = Static<typeof DatasetVideoValueSchema>

export const DatasetTextValueSchema = Type.Object(
  {
    type: Type.Literal('text'),
    text: Type.String({
      description: 'Text to insert into the template element.',
      examples: ['It was like this when I got here!'],
    }),
  },
  { ref: 'DatasetTextValue', description: 'If the data field is a text field.' },
)

export type DatasetTextValue = Static<typeof DatasetTextValueSchema>

export const ColumnDataTypeSchema = Type.Union(
  [
    Type.Literal('string'),
    Type.Literal('number'),
    Type.Literal('date'),
    Type.Literal('boolean'),
    Type.Literal('media'),
    Type.Literal('variant'),
  ],
  { ref: 'ColumnDataType', description: 'Expected data type for cells in this column.' },
)

export type ColumnDataType = Static<typeof ColumnDataTypeSchema>

export const ColumnConfigSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name for the column, displayed as header text.' }),
    ),
    type: ColumnDataTypeSchema,
  },
  { ref: 'ColumnConfig', description: 'Configuration for a data table column.' },
)

export type ColumnConfig = Static<typeof ColumnConfigSchema>

export const StringDataTableCellSchema = Type.Object(
  { type: Type.Literal('string'), value: Type.Optional(Type.String({ maxLength: 10000 })) },
  { ref: 'StringDataTableCell', description: 'A string tabular data cell.' },
)

export type StringDataTableCell = Static<typeof StringDataTableCellSchema>

export const NumberCellMetadataSchema = Type.Object(
  {
    formatting: Type.Optional(
      Type.String({
        description:
          'Formatting pattern using Office Open XML Format.\n\nThese patterns control how numbers are displayed to users, including currency symbols,\ndecimal places, and separators.',
      }),
    ),
  },
  { ref: 'NumberCellMetadata', description: 'Formatting metadata for number cells.' },
)

export type NumberCellMetadata = Static<typeof NumberCellMetadataSchema>

export const NumberDataTableCellSchema = Type.Object(
  {
    type: Type.Literal('number'),
    value: Type.Optional(Type.Number()),
    metadata: Type.Optional(NumberCellMetadataSchema),
  },
  { ref: 'NumberDataTableCell', description: 'A number tabular data cell.' },
)

export type NumberDataTableCell = Static<typeof NumberDataTableCellSchema>

export const BooleanDataTableCellSchema = Type.Object(
  { type: Type.Literal('boolean'), value: Type.Optional(Type.Boolean()) },
  { ref: 'BooleanDataTableCell', description: 'A boolean tabular data cell.' },
)

export type BooleanDataTableCell = Static<typeof BooleanDataTableCellSchema>

export const DateDataTableCellSchema = Type.Object(
  { type: Type.Literal('date'), value: Type.Optional(Type.Integer()) },
  {
    ref: 'DateDataTableCell',
    description:
      'A date tabular data cell.\n\nSpecified as a Unix timestamp (in seconds since the Unix Epoch).',
  },
)

export type DateDataTableCell = Static<typeof DateDataTableCellSchema>

export const DataTableImageMimeTypeSchema = Type.Union(
  [
    Type.Literal('image/jpeg'),
    Type.Literal('image/heic'),
    Type.Literal('image/png'),
    Type.Literal('image/svg+xml'),
    Type.Literal('image/webp'),
    Type.Literal('image/tiff'),
  ],
  {
    ref: 'DataTableImageMimeType',
    description: "The MIME type of an image file that's supported by Canva's backend.",
  },
)

export type DataTableImageMimeType = Static<typeof DataTableImageMimeTypeSchema>

export const DataTableAiDisclosureSchema = Type.Union(
  [Type.Literal('app_generated'), Type.Literal('none')],
  {
    ref: 'DataTableAiDisclosure',
    description: 'A disclosure identifying if the app generated this media asset using AI.',
  },
)

export type DataTableAiDisclosure = Static<typeof DataTableAiDisclosureSchema>

export const DataTableImageUploadSchema = Type.Object(
  {
    type: Type.Literal('image_upload'),
    url: Type.String({
      description:
        'The URL of the image file to upload.\nThis can be an external URL or a data URL.',
    }),
    thumbnail_url: Type.String({
      description:
        'The URL of a thumbnail image to display while the image is queued for upload.\nThis can be an external URL or a data URL.',
    }),
    mime_type: DataTableImageMimeTypeSchema,
    width: Type.Optional(Type.Integer({ description: 'The width of the image in pixels.' })),
    height: Type.Optional(Type.Integer({ description: 'The height of the image in pixels.' })),
    ai_disclosure: DataTableAiDisclosureSchema,
  },
  { ref: 'DataTableImageUpload', description: 'Options for uploading an image asset.' },
)

export type DataTableImageUpload = Static<typeof DataTableImageUploadSchema>

export const DataTableVideoMimeTypeSchema = Type.Union(
  [
    Type.Literal('video/avi'),
    Type.Literal('video/x-msvideo'),
    Type.Literal('image/gif'),
    Type.Literal('video/x-m4v'),
    Type.Literal('video/x-matroska'),
    Type.Literal('video/quicktime'),
    Type.Literal('video/mp4'),
    Type.Literal('video/mpeg'),
    Type.Literal('video/webm'),
    Type.Literal('application/json'),
  ],
  {
    ref: 'DataTableVideoMimeType',
    description: "The MIME type of a video file that's supported by Canva's backend.",
  },
)

export type DataTableVideoMimeType = Static<typeof DataTableVideoMimeTypeSchema>

export const DataTableVideoUploadSchema = Type.Object(
  {
    type: Type.Literal('video_upload'),
    url: Type.String({ description: 'The URL of the video file to upload.' }),
    thumbnail_image_url: Type.String({
      description:
        "The URL of a thumbnail image to use as a fallback if thumbnailVideoUrl isn't provided.\nThis can be an external URL or a data URL.",
    }),
    thumbnail_video_url: Type.Optional(
      Type.String({
        description:
          'The URL of a thumbnail video to display while the video is queued for upload.',
      }),
    ),
    mime_type: DataTableVideoMimeTypeSchema,
    width: Type.Optional(Type.Integer({ description: 'The width of the video in pixels.' })),
    height: Type.Optional(Type.Integer({ description: 'The height of the video in pixels.' })),
    ai_disclosure: DataTableAiDisclosureSchema,
  },
  { ref: 'DataTableVideoUpload', description: 'Options for uploading a video asset.' },
)

export type DataTableVideoUpload = Static<typeof DataTableVideoUploadSchema>

export const DataTableMediaSchema = Type.Union(
  [
    Type.Intersect([
      DataTableImageUploadSchema,
      Type.Object({ type: Type.Literal('image_upload') }),
    ]),
    Type.Intersect([
      DataTableVideoUploadSchema,
      Type.Object({ type: Type.Literal('video_upload') }),
    ]),
  ],
  { ref: 'DataTableMedia' },
)

export type DataTableMedia = Static<typeof DataTableMediaSchema>

export const MediaCollectionDataTableCellSchema = Type.Object(
  {
    type: Type.Literal('media'),
    value: Type.Array(DataTableMediaSchema, {
      maxItems: 20,
      description: 'Media collection values.\n\nProvide an empty array for an empty cell.',
    }),
  },
  { ref: 'MediaCollectionDataTableCell', description: 'Cell containing a media collection.' },
)

export type MediaCollectionDataTableCell = Static<typeof MediaCollectionDataTableCellSchema>

export const DataTableCellSchema = Type.Union(
  [
    Type.Intersect([StringDataTableCellSchema, Type.Object({ type: Type.Literal('string') })]),
    Type.Intersect([NumberDataTableCellSchema, Type.Object({ type: Type.Literal('number') })]),
    Type.Intersect([BooleanDataTableCellSchema, Type.Object({ type: Type.Literal('boolean') })]),
    Type.Intersect([DateDataTableCellSchema, Type.Object({ type: Type.Literal('date') })]),
    Type.Intersect([
      MediaCollectionDataTableCellSchema,
      Type.Object({ type: Type.Literal('media') }),
    ]),
  ],
  { ref: 'DataTableCell', description: 'A single tabular data cell.' },
)

export type DataTableCell = Static<typeof DataTableCellSchema>

export const DataTableRowSchema = Type.Object(
  {
    cells: Type.Array(DataTableCellSchema, {
      description: 'Cells of data in row.\n\nAll rows must have the same number of cells.',
    }),
  },
  { ref: 'DataTableRow', description: 'A single row of tabular data.' },
)

export type DataTableRow = Static<typeof DataTableRowSchema>

export const DataTableSchema = Type.Object(
  {
    column_configs: Type.Optional(
      Type.Array(ColumnConfigSchema, {
        description: 'Column definitions with names and data types.',
      }),
    ),
    rows: Type.Array(DataTableRowSchema, { description: 'Rows of data.' }),
  },
  {
    ref: 'DataTable',
    description:
      'Tabular data, structured in rows of cells.\n\n- Each cell must have a data type configured.\n- All rows must have the same number of cells.\n- The number of entries in `column_configs` must match the number of columns in the data.',
    examples: [
      {
        column_configs: [
          { name: 'Geographic Region', type: 'string' },
          { name: 'Sales (millions AUD)', type: 'number' },
          { name: 'Target (millions AUD)', type: 'number' },
          { name: 'Target met?', type: 'boolean' },
          { name: 'Date met', type: 'date' },
          { name: 'Logo', type: 'media' },
        ],
        rows: [
          {
            cells: [
              { type: 'string', value: 'Asia Pacific' },
              { type: 'number', value: 10.2, metadata: { formatting: '#,##0.0' } },
              { type: 'number', value: 10, metadata: { formatting: '#,##0.0' } },
              { type: 'boolean', value: true },
              { type: 'date', value: 1721944387 },
              {
                type: 'media',
                value: [
                  {
                    type: 'image_upload',
                    url: 'https://example.com/apac-logo.png',
                    thumbnail_url: 'https://example.com/apac-logo-thumb.png',
                    mime_type: 'image/png',
                    ai_disclosure: 'none',
                  },
                  {
                    type: 'video_upload',
                    url: 'https://example.com/apac-logo.mp4',
                    thumbnail_image_url: 'https://example.com/apac-logo-thumb.png',
                    thumbnail_video_url: 'https://example.com/apac-logo-thumb.mp4',
                    mime_type: 'video/mp4',
                    ai_disclosure: 'none',
                  },
                ],
              },
            ],
          },
          {
            cells: [
              { type: 'string', value: 'EMEA' },
              { type: 'number', value: 13.8, metadata: { formatting: '#,##0.0' } },
              { type: 'number', value: 14, metadata: { formatting: '#,##0.0' } },
              { type: 'boolean', value: false },
              { type: 'date' },
              { type: 'media', value: [] },
            ],
          },
        ],
      },
    ],
  },
)

export type DataTable = Static<typeof DataTableSchema>

export const DatasetChartValueSchema = Type.Object(
  { type: Type.Literal('chart'), chart_data: DataTableSchema },
  {
    ref: 'DatasetChartValue',
    description:
      'If the data field is a chart.\n\nNote the following behavior:\n- If `column_configs` is not provided, the first row is assumed to contain column headers where applicable.\n- Chart autofill supports a maximum of 100 rows and 20 columns.\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for chart autofill and will result in an error response.',
  },
)

export type DatasetChartValue = Static<typeof DatasetChartValueSchema>

export const DatasetSheetValueSchema = Type.Object(
  { type: Type.Literal('sheet'), sheet_data: DataTableSchema },
  {
    ref: 'DatasetSheetValue',
    description:
      'If the data field is a sheet element.\n\nNote the following behavior:\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for sheet autofill and will result in an error response.',
  },
)

export type DatasetSheetValue = Static<typeof DatasetSheetValueSchema>

export const DatasetValueSchema = Type.Union(
  [
    Type.Intersect([DatasetImageValueSchema, Type.Object({ type: Type.Literal('image') })]),
    Type.Intersect([DatasetVideoValueSchema, Type.Object({ type: Type.Literal('video') })]),
    Type.Intersect([DatasetTextValueSchema, Type.Object({ type: Type.Literal('text') })]),
    Type.Intersect([DatasetChartValueSchema, Type.Object({ type: Type.Literal('chart') })]),
    Type.Intersect([DatasetSheetValueSchema, Type.Object({ type: Type.Literal('sheet') })]),
  ],
  { ref: 'DatasetValue', description: 'The data field to autofill.' },
)

export type DatasetValue = Static<typeof DatasetValueSchema>

export const CreateFromBrandTemplateAutofillJobRequestSchema = Type.Object(
  {
    type: Type.Literal('create_from_brand_template', {
      description:
        "For backward compatibility, if `type` isn't specified in the request, the request type is assumed to be `create_from_brand_template`.",
    }),
    brand_template_id: Type.String({
      description: 'ID of the input brand template.',
      examples: ['DAFVztcvd9z'],
    }),
    title: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the brand template.',
        examples: ['My autofilled design'],
      }),
    ),
    data: Type.Record(Type.String(), DatasetValueSchema, {
      description: 'Data object containing the data fields and values to autofill.',
      examples: [
        {
          cute_pet_image_of_the_day: { type: 'image', asset_id: 'Msd59349ff' },
          cute_pet_video_of_the_day: { type: 'video', asset_id: 'VAHCkrNUANI' },
          cute_pet_witty_pet_says: { type: 'text', text: 'It was like this when I got here!' },
          cute_pet_sales_chart: {
            type: 'chart',
            chart_data: {
              column_configs: [
                { name: 'Geographic Region', type: 'string' },
                { name: 'Sales (millions AUD)', type: 'number' },
                { name: 'Target (millions AUD)', type: 'number' },
                { name: 'Target met?', type: 'boolean' },
                { name: 'Date met', type: 'date' },
              ],
              rows: [
                {
                  cells: [
                    { type: 'string', value: 'Asia Pacific' },
                    { type: 'number', value: 10.2 },
                    { type: 'number', value: 10 },
                    { type: 'boolean', value: true },
                    { type: 'date', value: 1721944387 },
                  ],
                },
                {
                  cells: [
                    { type: 'string', value: 'EMEA' },
                    { type: 'number', value: 13.8 },
                    { type: 'number', value: 14 },
                    { type: 'boolean', value: false },
                    { type: 'date' },
                  ],
                },
              ],
            },
          },
          cute_pet_sales_sheet: {
            type: 'sheet',
            sheet_data: {
              column_configs: [
                { name: 'Geographic Region', type: 'string' },
                { name: 'Sales (millions AUD)', type: 'number' },
                { name: 'Target (millions AUD)', type: 'number' },
                { name: 'Target met?', type: 'boolean' },
                { name: 'Date met', type: 'date' },
              ],
              rows: [
                {
                  cells: [
                    { type: 'string', value: 'Asia Pacific' },
                    { type: 'number', value: 10.2 },
                    { type: 'number', value: 10 },
                    { type: 'boolean', value: true },
                    { type: 'date', value: 1721944387 },
                  ],
                },
                {
                  cells: [
                    { type: 'string', value: 'EMEA' },
                    { type: 'number', value: 13.8 },
                    { type: 'number', value: 14 },
                    { type: 'boolean', value: false },
                    { type: 'date' },
                  ],
                },
              ],
            },
          },
        },
      ],
    }),
  },
  {
    ref: 'CreateFromBrandTemplateAutofillJobRequest',
    description: 'Create a new autofilled design from a brand template.',
  },
)

export type CreateFromBrandTemplateAutofillJobRequest = Static<
  typeof CreateFromBrandTemplateAutofillJobRequestSchema
>

export const CreateFromDesignAutofillJobRequestSchema = Type.Object(
  {
    type: Type.Literal('create_from_design'),
    design_id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'ID of the design to use as the autofill source.',
      examples: ['DAFVztcvd9z'],
    }),
    title: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the source design.',
        examples: ['My autofilled design'],
      }),
    ),
    data: Type.Record(Type.String(), DatasetValueSchema, {
      description: 'Data object containing the data fields and values to autofill.',
      examples: [
        {
          cute_pet_image_of_the_day: { type: 'image', asset_id: 'Msd59349ff' },
          cute_pet_video_of_the_day: { type: 'video', asset_id: 'VAHCkrNUANI' },
          cute_pet_witty_pet_says: { type: 'text', text: 'It was like this when I got here!' },
          cute_pet_sales_chart: {
            type: 'chart',
            chart_data: {
              column_configs: [
                { name: 'Geographic Region', type: 'string' },
                { name: 'Sales (millions AUD)', type: 'number' },
                { name: 'Target (millions AUD)', type: 'number' },
                { name: 'Target met?', type: 'boolean' },
                { name: 'Date met', type: 'date' },
              ],
              rows: [
                {
                  cells: [
                    { type: 'string', value: 'Asia Pacific' },
                    { type: 'number', value: 10.2 },
                    { type: 'number', value: 10 },
                    { type: 'boolean', value: true },
                    { type: 'date', value: 1721944387 },
                  ],
                },
                {
                  cells: [
                    { type: 'string', value: 'EMEA' },
                    { type: 'number', value: 13.8 },
                    { type: 'number', value: 14 },
                    { type: 'boolean', value: false },
                    { type: 'date' },
                  ],
                },
              ],
            },
          },
          cute_pet_sales_sheet: {
            type: 'sheet',
            sheet_data: {
              column_configs: [
                { name: 'Geographic Region', type: 'string' },
                { name: 'Sales (millions AUD)', type: 'number' },
                { name: 'Target (millions AUD)', type: 'number' },
                { name: 'Target met?', type: 'boolean' },
                { name: 'Date met', type: 'date' },
              ],
              rows: [
                {
                  cells: [
                    { type: 'string', value: 'Asia Pacific' },
                    { type: 'number', value: 10.2 },
                    { type: 'number', value: 10 },
                    { type: 'boolean', value: true },
                    { type: 'date', value: 1721944387 },
                  ],
                },
                {
                  cells: [
                    { type: 'string', value: 'EMEA' },
                    { type: 'number', value: 13.8 },
                    { type: 'number', value: 14 },
                    { type: 'boolean', value: false },
                    { type: 'date' },
                  ],
                },
              ],
            },
          },
        },
      ],
    }),
  },
  {
    ref: 'CreateFromDesignAutofillJobRequest',
    description:
      'Create a new autofilled design from an existing design that contains autofill data fields.',
  },
)

export type CreateFromDesignAutofillJobRequest = Static<
  typeof CreateFromDesignAutofillJobRequestSchema
>

export const UpdateDesignAutofillJobRequestSchema = Type.Object(
  {
    type: Type.Literal('update_design'),
    design_id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'ID of the design to autofill in place.',
      examples: ['DAFVztcvd9z'],
    }),
    data: Type.Record(Type.String(), DatasetValueSchema, {
      description: 'Data object containing the data fields and values to autofill.',
      examples: [
        {
          cute_pet_image_of_the_day: { type: 'image', asset_id: 'Msd59349ff' },
          cute_pet_video_of_the_day: { type: 'video', asset_id: 'VAHCkrNUANI' },
          cute_pet_witty_pet_says: { type: 'text', text: 'It was like this when I got here!' },
          cute_pet_sales_chart: {
            type: 'chart',
            chart_data: {
              column_configs: [
                { name: 'Geographic Region', type: 'string' },
                { name: 'Sales (millions AUD)', type: 'number' },
                { name: 'Target (millions AUD)', type: 'number' },
                { name: 'Target met?', type: 'boolean' },
                { name: 'Date met', type: 'date' },
              ],
              rows: [
                {
                  cells: [
                    { type: 'string', value: 'Asia Pacific' },
                    { type: 'number', value: 10.2 },
                    { type: 'number', value: 10 },
                    { type: 'boolean', value: true },
                    { type: 'date', value: 1721944387 },
                  ],
                },
                {
                  cells: [
                    { type: 'string', value: 'EMEA' },
                    { type: 'number', value: 13.8 },
                    { type: 'number', value: 14 },
                    { type: 'boolean', value: false },
                    { type: 'date' },
                  ],
                },
              ],
            },
          },
          cute_pet_sales_sheet: {
            type: 'sheet',
            sheet_data: {
              column_configs: [
                { name: 'Geographic Region', type: 'string' },
                { name: 'Sales (millions AUD)', type: 'number' },
                { name: 'Target (millions AUD)', type: 'number' },
                { name: 'Target met?', type: 'boolean' },
                { name: 'Date met', type: 'date' },
              ],
              rows: [
                {
                  cells: [
                    { type: 'string', value: 'Asia Pacific' },
                    { type: 'number', value: 10.2 },
                    { type: 'number', value: 10 },
                    { type: 'boolean', value: true },
                    { type: 'date', value: 1721944387 },
                  ],
                },
                {
                  cells: [
                    { type: 'string', value: 'EMEA' },
                    { type: 'number', value: 13.8 },
                    { type: 'number', value: 14 },
                    { type: 'boolean', value: false },
                    { type: 'date' },
                  ],
                },
              ],
            },
          },
        },
      ],
    }),
  },
  {
    ref: 'UpdateDesignAutofillJobRequest',
    description: 'Autofill an existing design in place with the provided data.',
  },
)

export type UpdateDesignAutofillJobRequest = Static<typeof UpdateDesignAutofillJobRequestSchema>

export const CreateDesignAutofillJobRequestSchema = Type.Union(
  [
    Type.Intersect([
      CreateFromBrandTemplateAutofillJobRequestSchema,
      Type.Object({ type: Type.Literal('create_from_brand_template') }),
    ]),
    Type.Intersect([
      CreateFromDesignAutofillJobRequestSchema,
      Type.Object({ type: Type.Literal('create_from_design') }),
    ]),
    Type.Intersect([
      UpdateDesignAutofillJobRequestSchema,
      Type.Object({ type: Type.Literal('update_design') }),
    ]),
  ],
  {
    ref: 'CreateDesignAutofillJobRequest',
    description:
      "Body parameters for creating a new autofill job. Use the `type` discriminator to choose\nthe autofill mode:\n\n- Use `create_from_brand_template` to create a new design from a brand template.\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type is assumed to be `create_from_brand_template`.",
  },
)

export type CreateDesignAutofillJobRequest = Static<typeof CreateDesignAutofillJobRequestSchema>

export const DesignAutofillStatusSchema = Type.Union(
  [Type.Literal('in_progress'), Type.Literal('success'), Type.Literal('failed')],
  {
    ref: 'DesignAutofillStatus',
    description: 'Status of the design autofill job.',
    examples: ['success'],
  },
)

export type DesignAutofillStatus = Static<typeof DesignAutofillStatusSchema>

export const DesignLinksSchema = Type.Object(
  {
    edit_url: Type.String({
      description:
        'A temporary editing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.',
      examples: [
        'https://www.canva.com/api/design/eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwiZXhwaXJ5IjoxNzQyMDk5NDAzMDc5fQ..GKLx2hrJa3wSSDKQ.hk3HA59qJyxehR-ejzt2DThBW0cbRdMBz7Fb5uCpwD-4o485pCf4kcXt_ypUYX0qMHVeZ131YvfwGPIhbk-C245D8c12IIJSDbZUZTS7WiCOJZQ.sNz3mPSQxsETBvl_-upMYA/edit',
      ],
    }),
    view_url: Type.String({
      description:
        'A temporary viewing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.\n',
      examples: [
        'https://www.canva.com/api/design/eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwiZXhwaXJ5IjoxNzQyMDk5NDAzMDc5fQ..GKLx2hrJa3wSSDKQ.hk3HA59qJyxehR-ejzt2DThBW0cbRdMBz7Fb5uCpwD-4o485pCf4kcXt_ypUYX0qMHVeZ131YvfwGPIhbk-C245D8c12IIJSDbZUZTS7WiCOJZQ.sNz3mPSQxsETBvl_-upMYA/view',
      ],
    }),
  },
  { ref: 'DesignLinks', description: 'A temporary set of URLs for viewing or editing the design.' },
)

export type DesignLinks = Static<typeof DesignLinksSchema>

export const DesignSummarySchema = Type.Object(
  {
    id: Type.String({ description: 'The design ID.', examples: ['DAFVztcvd9z'] }),
    title: Type.Optional(
      Type.String({ description: 'The design title.', examples: ['My summer holiday'] }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'URL of the design.',
        examples: ['https://www.canva.com/design/DAFVztcvd9z/edit'],
      }),
    ),
    thumbnail: Type.Optional(ThumbnailSchema),
    urls: DesignLinksSchema,
    created_at: Type.Integer({
      description:
        'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      examples: [1377396000],
    }),
    updated_at: Type.Integer({
      description:
        'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      examples: [1692928800],
    }),
    page_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
        examples: [3],
      }),
    ),
  },
  {
    ref: 'DesignSummary',
    description: "Basic details about the design, such as the design's ID, title, and URL.",
  },
)

export type DesignSummary = Static<typeof DesignSummarySchema>

export const AutofillTrialInformationSchema = Type.Object(
  {
    uses_remaining: Type.Integer({
      minimum: 0,
      description: 'The number of uses remaining in the free trial.',
      examples: [0],
    }),
    upgrade_url: Type.String({
      description:
        'The URL for a user to upgrade their Canva account to a plan with autofill access.',
      examples: ['https://www.canva.com/pro/'],
    }),
  },
  {
    ref: 'AutofillTrialInformation',
    description:
      "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for users on a Canva plan that doesn't include autofill access. These\nusers have a limited number of autofill uses. Once the trial is exhausted, users must\nupgrade their Canva plan (such as to Canva Pro, Canva Teams, or Canva Enterprise) to\ncontinue using the Autofill API.",
  },
)

export type AutofillTrialInformation = Static<typeof AutofillTrialInformationSchema>

export const CreateDesignAutofillJobResultSchema = Type.Object(
  {
    type: Type.Literal('create_design'),
    design: DesignSummarySchema,
    trial_information: Type.Optional(AutofillTrialInformationSchema),
  },
  {
    ref: 'CreateDesignAutofillJobResult',
    description: "A new autofilled design has been created and saved to the user's root folder.",
  },
)

export type CreateDesignAutofillJobResult = Static<typeof CreateDesignAutofillJobResultSchema>

export const UpdateDesignAutofillJobResultSchema = Type.Object(
  { type: Type.Literal('update_design'), design: DesignSummarySchema },
  {
    ref: 'UpdateDesignAutofillJobResult',
    description: 'The existing design has been autofilled in place.',
  },
)

export type UpdateDesignAutofillJobResult = Static<typeof UpdateDesignAutofillJobResultSchema>

export const DesignAutofillJobResultSchema = Type.Union(
  [
    Type.Intersect([
      CreateDesignAutofillJobResultSchema,
      Type.Object({ type: Type.Literal('create_design') }),
    ]),
    Type.Intersect([
      UpdateDesignAutofillJobResultSchema,
      Type.Object({ type: Type.Literal('update_design') }),
    ]),
  ],
  {
    ref: 'DesignAutofillJobResult',
    description: 'Result of the design autofill job. Only present if job status is `success`.',
  },
)

export type DesignAutofillJobResult = Static<typeof DesignAutofillJobResultSchema>

export const AutofillErrorCodeSchema = Type.Union(
  [
    Type.Literal('autofill_error'),
    Type.Literal('thumbnail_generation_error'),
    Type.Literal('create_design_error'),
    Type.Literal('design_approval_error'),
    Type.Literal('trial_quota_exceeded'),
    Type.Literal('design_update_error'),
  ],
  { ref: 'AutofillErrorCode' },
)

export type AutofillErrorCode = Static<typeof AutofillErrorCodeSchema>

export const AutofillErrorSchema = Type.Object(
  {
    code: AutofillErrorCodeSchema,
    message: Type.String({ description: 'A human-readable description of what went wrong.' }),
  },
  {
    ref: 'AutofillError',
    description: 'If the autofill job fails, this object provides details about the error.',
  },
)

export type AutofillError = Static<typeof AutofillErrorSchema>

export const DesignAutofillJobSchema = Type.Object(
  {
    id: Type.String({
      description:
        'ID of the asynchronous job that is creating the design using the provided data.',
      examples: ['450a76e7-f96f-43ae-9c37-0e1ce492ac72'],
    }),
    status: DesignAutofillStatusSchema,
    result: Type.Optional(DesignAutofillJobResultSchema),
    error: Type.Optional(AutofillErrorSchema),
  },
  { ref: 'DesignAutofillJob', description: 'Details about the autofill job.' },
)

export type DesignAutofillJob = Static<typeof DesignAutofillJobSchema>

export const CreateDesignAutofillJobResponseSchema = Type.Object(
  { job: DesignAutofillJobSchema },
  { ref: 'CreateDesignAutofillJobResponse' },
)

export type CreateDesignAutofillJobResponse = Static<typeof CreateDesignAutofillJobResponseSchema>

export const DatasetSchema = Type.Record(Type.String(), DatasetValueSchema, {
  ref: 'Dataset',
  description: 'Data object containing the data fields and values to autofill.',
  examples: [
    {
      cute_pet_image_of_the_day: { type: 'image', asset_id: 'Msd59349ff' },
      cute_pet_video_of_the_day: { type: 'video', asset_id: 'VAHCkrNUANI' },
      cute_pet_witty_pet_says: { type: 'text', text: 'It was like this when I got here!' },
      cute_pet_sales_chart: {
        type: 'chart',
        chart_data: {
          column_configs: [
            { name: 'Geographic Region', type: 'string' },
            { name: 'Sales (millions AUD)', type: 'number' },
            { name: 'Target (millions AUD)', type: 'number' },
            { name: 'Target met?', type: 'boolean' },
            { name: 'Date met', type: 'date' },
          ],
          rows: [
            {
              cells: [
                { type: 'string', value: 'Asia Pacific' },
                { type: 'number', value: 10.2 },
                { type: 'number', value: 10 },
                { type: 'boolean', value: true },
                { type: 'date', value: 1721944387 },
              ],
            },
            {
              cells: [
                { type: 'string', value: 'EMEA' },
                { type: 'number', value: 13.8 },
                { type: 'number', value: 14 },
                { type: 'boolean', value: false },
                { type: 'date' },
              ],
            },
          ],
        },
      },
      cute_pet_sales_sheet: {
        type: 'sheet',
        sheet_data: {
          column_configs: [
            { name: 'Geographic Region', type: 'string' },
            { name: 'Sales (millions AUD)', type: 'number' },
            { name: 'Target (millions AUD)', type: 'number' },
            { name: 'Target met?', type: 'boolean' },
            { name: 'Date met', type: 'date' },
          ],
          rows: [
            {
              cells: [
                { type: 'string', value: 'Asia Pacific' },
                { type: 'number', value: 10.2 },
                { type: 'number', value: 10 },
                { type: 'boolean', value: true },
                { type: 'date', value: 1721944387 },
              ],
            },
            {
              cells: [
                { type: 'string', value: 'EMEA' },
                { type: 'number', value: 13.8 },
                { type: 'number', value: 14 },
                { type: 'boolean', value: false },
                { type: 'date' },
              ],
            },
          ],
        },
      },
    },
  ],
})

export type Dataset = Static<typeof DatasetSchema>

export const GetDesignAutofillJobResponseSchema = Type.Object(
  { job: DesignAutofillJobSchema },
  { ref: 'GetDesignAutofillJobResponse' },
)

export type GetDesignAutofillJobResponse = Static<typeof GetDesignAutofillJobResponseSchema>

export const DatasetFilterSchema = Type.Optional(
  Type.Union([Type.Literal('any'), Type.Literal('non_empty')], {
    ref: 'DatasetFilter',
    default: 'any',
  }),
)

export type DatasetFilter = Static<typeof DatasetFilterSchema>

export const BrandTemplateSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'The brand template ID.',
      examples: ['DEMzWSwy3BI'],
    }),
    title: Type.String({
      description: 'The brand template title, as shown in the Canva UI.',
      examples: ['Advertisement Template'],
    }),
    view_url: Type.String({
      description: 'A URL Canva users can visit to view the brand template.',
      examples: ['https://www.canva.com/design/DAE35hE8FA4/view'],
    }),
    create_url: Type.String({
      description: 'A URL Canva users can visit to create a new design from the template.',
      examples: ['https://www.canva.com/design/DAE35hE8FA4/remix'],
    }),
    thumbnail: Type.Optional(ThumbnailSchema),
    created_at: Type.Integer({
      description:
        'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      examples: [1704110400],
    }),
    updated_at: Type.Integer({
      description:
        'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      examples: [1719835200],
    }),
  },
  {
    ref: 'BrandTemplate',
    description: 'An object representing a brand template with associated metadata.',
  },
)

export type BrandTemplate = Static<typeof BrandTemplateSchema>

export const ListBrandTemplatesResponseSchema = Type.Object(
  {
    continuation: Type.Optional(
      Type.String({
        description:
          'If the success response contains a continuation token, the user has access to more\nbrand templates you can list. You can use this token as a query parameter and retrieve\nmore templates from the list, for example\n`/v1/brand-templates?continuation={continuation}`.\nTo retrieve all the brand templates available to the user, you might need to make\nmultiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      }),
    ),
    items: Type.Array(BrandTemplateSchema, { description: 'The list of brand templates.' }),
  },
  { ref: 'ListBrandTemplatesResponse' },
)

export type ListBrandTemplatesResponse = Static<typeof ListBrandTemplatesResponseSchema>

export const GetBrandTemplateResponseSchema = Type.Object(
  { brand_template: BrandTemplateSchema },
  {
    ref: 'GetBrandTemplateResponse',
    description: 'Successful response from a `getBrandTemplate` request.',
  },
)

export type GetBrandTemplateResponse = Static<typeof GetBrandTemplateResponseSchema>

export const BrandTemplateSummarySchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'The brand template ID.',
      examples: ['DEMzWSwy3BI'],
    }),
    title: Type.String({
      description: 'The brand template title, as shown in the Canva UI.',
      examples: ['Advertisement Template'],
    }),
    view_url: Type.String({
      description: 'A URL Canva users can visit to view the brand template.',
      examples: ['https://www.canva.com/design/DAE35hE8FA4/view'],
    }),
    create_url: Type.String({
      description: 'A URL Canva users can visit to create a new design from the template.',
      examples: ['https://www.canva.com/design/DAE35hE8FA4/remix'],
    }),
    thumbnail: Type.Optional(ThumbnailSchema),
    created_at: Type.Integer({
      description:
        'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      examples: [1704110400],
    }),
    updated_at: Type.Integer({
      description:
        'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      examples: [1719835200],
    }),
  },
  {
    ref: 'BrandTemplateSummary',
    description: 'An object representing a brand template with associated metadata.',
  },
)

export type BrandTemplateSummary = Static<typeof BrandTemplateSummarySchema>

export const ImageDataFieldSchema = Type.Object(
  { type: Type.Literal('image') },
  {
    ref: 'ImageDataField',
    description:
      'An image data field. You can autofill it with an image by providing its `asset_id`.\n\nYou can also autofill it with a video asset.',
  },
)

export type ImageDataField = Static<typeof ImageDataFieldSchema>

export const TextDataFieldSchema = Type.Object(
  { type: Type.Literal('text') },
  {
    ref: 'TextDataField',
    description: 'A text data field. You can autofill it with a text value.',
  },
)

export type TextDataField = Static<typeof TextDataFieldSchema>

export const ChartDataFieldSchema = Type.Object(
  { type: Type.Literal('chart') },
  {
    ref: 'ChartDataField',
    description: 'A chart data field. You can autofill it with tabular data.',
  },
)

export type ChartDataField = Static<typeof ChartDataFieldSchema>

export const SheetDataFieldSchema = Type.Object(
  { type: Type.Literal('sheet') },
  {
    ref: 'SheetDataField',
    description: 'A sheet data field. You can autofill it with tabular sheet data.',
  },
)

export type SheetDataField = Static<typeof SheetDataFieldSchema>

export const DataFieldSchema = Type.Union(
  [
    Type.Intersect([ImageDataFieldSchema, Type.Object({ type: Type.Literal('image') })]),
    Type.Intersect([TextDataFieldSchema, Type.Object({ type: Type.Literal('text') })]),
    Type.Intersect([ChartDataFieldSchema, Type.Object({ type: Type.Literal('chart') })]),
    Type.Intersect([SheetDataFieldSchema, Type.Object({ type: Type.Literal('sheet') })]),
  ],
  { ref: 'DataField', description: 'A named data field that can be autofilled.' },
)

export type DataField = Static<typeof DataFieldSchema>

export const GetBrandTemplateDatasetResponseSchema = Type.Object(
  {
    dataset: Type.Optional(
      Type.Record(Type.String(), DataFieldSchema, {
        description:
          'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
        examples: [
          {
            cute_pet_image_of_the_day: { type: 'image' },
            cute_pet_witty_pet_says: { type: 'text' },
            cute_pet_sales_chart: { type: 'chart' },
          },
        ],
      }),
    ),
  },
  {
    ref: 'GetBrandTemplateDatasetResponse',
    description: 'Successful response from a `getBrandTemplateDataset` request.',
  },
)

export type GetBrandTemplateDatasetResponse = Static<typeof GetBrandTemplateDatasetResponseSchema>

export const PublishBrandTemplateRequestSchema = Type.Object(
  {
    design_id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description:
        'The ID of the design to publish as a brand template. If this design is a draft of an existing brand template, that template will be updated. Otherwise, a new brand template is created.',
      examples: ['DABCdesign123'],
    }),
  },
  {
    ref: 'PublishBrandTemplateRequest',
    description: 'Request body for publishing a design as a brand template',
  },
)

export type PublishBrandTemplateRequest = Static<typeof PublishBrandTemplateRequestSchema>

export const PublishBrandTemplateResponseSchema = Type.Object(
  { brand_template: BrandTemplateSchema },
  {
    ref: 'PublishBrandTemplateResponse',
    description:
      'Response from a successful publishBrandTemplate request. Contains the published brand template with all its metadata. Note that the `thumbnail` field might be `null` initially as thumbnails are generated asynchronously.',
  },
)

export type PublishBrandTemplateResponse = Static<typeof PublishBrandTemplateResponseSchema>

export const CapabilitySchema = Type.Union(
  [
    Type.Literal('analytics'),
    Type.Literal('autofill'),
    Type.Literal('background_removal'),
    Type.Literal('brand_template'),
    Type.Literal('design_generation'),
    Type.Literal('export_png_transparency'),
    Type.Literal('image_generation'),
    Type.Literal('image_to_design_imports'),
    Type.Literal('resize'),
    Type.Literal('team_restricted_app'),
  ],
  {
    ref: 'Capability',
    description:
      'Some APIs are annotated with required capabilities. These endpoints require the user to\npossess the required capabilities in order to be called successfully.',
  },
)

export type Capability = Static<typeof CapabilitySchema>

export const DesignCommentObjectInputSchema = Type.Object(
  {
    type: Type.Literal('design'),
    design_id: Type.String({
      description: 'The ID of the design you want to attach this comment to.',
      examples: ['DAFVztcvd9z'],
    }),
  },
  { ref: 'DesignCommentObjectInput', description: 'If the comment is attached to a Canva Design.' },
)

export type DesignCommentObjectInput = Static<typeof DesignCommentObjectInputSchema>

export const CommentObjectInputSchema = Type.Union(
  [Type.Intersect([DesignCommentObjectInputSchema, Type.Object({ type: Type.Literal('design') })])],
  {
    ref: 'CommentObjectInput',
    description:
      'An object containing identifying information for the design or other object you want to\nattach the comment to.',
    examples: [{ design_id: 'DAFVztcvd9z', type: 'design' }],
  },
)

export type CommentObjectInput = Static<typeof CommentObjectInputSchema>

export const CreateCommentRequestSchema = Type.Object(
  {
    attached_to: CommentObjectInputSchema,
    message: Type.String({
      minLength: 1,
      maxLength: 2048,
      description:
        'The comment message. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
      examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
    }),
    assignee_id: Type.Optional(
      Type.String({
        description:
          'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
        examples: ['oUnPjZ2k2yuhftbWF7873o'],
      }),
    ),
  },
  { ref: 'CreateCommentRequest' },
)

export type CreateCommentRequest = Static<typeof CreateCommentRequestSchema>

export const CreateReplyV2RequestSchema = Type.Object(
  {
    message_plaintext: Type.String({
      minLength: 1,
      maxLength: 2048,
      description:
        'The comment message of the reply in plaintext. This is the reply comment shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`.',
      examples: ['Thanks!'],
    }),
  },
  { ref: 'CreateReplyV2Request' },
)

export type CreateReplyV2Request = Static<typeof CreateReplyV2RequestSchema>

export const DesignCommentObjectSchema = Type.Object(
  {
    type: Type.Literal('design'),
    design_id: Type.String({
      description: 'The ID of the design this comment is attached to.',
      examples: ['DAFVztcvd9z'],
    }),
  },
  {
    ref: 'DesignCommentObject',
    description: 'If the comment is attached to a Canva Design.',
    deprecated: true,
  },
)

export type DesignCommentObject = Static<typeof DesignCommentObjectSchema>

export const CommentObjectSchema = Type.Union(
  [Type.Intersect([DesignCommentObjectSchema, Type.Object({ type: Type.Literal('design') })])],
  {
    ref: 'CommentObject',
    description:
      'Identifying information about the object (such as a design) that the comment is attached to.',
    examples: [{ design_id: 'DAFVztcvd9z', type: 'design' }],
    deprecated: true,
  },
)

export type CommentObject = Static<typeof CommentObjectSchema>

export const UserSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the user.', examples: ['uKakKUfI03Fg8k2gZ6OkT'] }),
    display_name: Type.Optional(
      Type.String({
        description: 'The name of the user as shown in the Canva UI.',
        examples: ['John Doe'],
      }),
    ),
  },
  {
    ref: 'User',
    description: 'Metadata for the user, consisting of the User ID and display name.',
  },
)

export type User = Static<typeof UserSchema>

export const ParentCommentSchema = Type.Object(
  {
    type: Type.Literal('parent'),
    id: Type.String({
      description:
        'The ID of the comment.\n\nYou can use this ID to create replies to the comment using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
      examples: ['KeAbiEAjZEj'],
    }),
    attached_to: Type.Optional(CommentObjectSchema),
    message: Type.String({
      description:
        'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
      examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
    }),
    author: UserSchema,
    created_at: Type.Optional(
      Type.Integer({
        description:
          'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1692928800],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description:
          'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1692928900],
      }),
    ),
    mentions: Type.Record(Type.String(), TeamUserSchema, {
      description: 'The Canva users mentioned in the comment.',
      examples: [
        {
          'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
            user_id: 'oUnPjZ2k2yuhftbWF7873o',
            team_id: 'oBpVhLW22VrqtwKgaayRbP',
            display_name: 'John Doe',
          },
        },
      ],
      deprecated: true,
    }),
    assignee: Type.Optional(UserSchema),
    resolver: Type.Optional(UserSchema),
  },
  {
    ref: 'ParentComment',
    description:
      'Data about the comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
    deprecated: true,
  },
)

export type ParentComment = Static<typeof ParentCommentSchema>

export const CreateCommentResponseSchema = Type.Object(
  { comment: ParentCommentSchema },
  { ref: 'CreateCommentResponse' },
)

export type CreateCommentResponse = Static<typeof CreateCommentResponseSchema>

export const CommentContentSchema = Type.Object(
  {
    plaintext: Type.String({
      description:
        'The content in plaintext.\nAny user mention tags are shown in the format `[user_id:team_id]`.',
      examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
    }),
    markdown: Type.Optional(
      Type.String({
        description:
          'The content in markdown.\nAny user mention tags are shown in the format `[user_id:team_id]`',
        examples: ['*_Great work_* [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
      }),
    ),
  },
  { ref: 'CommentContent', description: 'The content of a comment thread or reply.' },
)

export type CommentContent = Static<typeof CommentContentSchema>

export const UserMentionSchema = Type.Object(
  {
    tag: Type.String({
      description:
        "The mention tag for the user mentioned in the comment thread or reply content. This has the format of the user's user ID and team ID separated by a colon (`user_id:team_id`).",
      examples: ['oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP'],
    }),
    user: TeamUserSchema,
  },
  {
    ref: 'UserMention',
    description:
      "Information about the user mentioned in a comment thread or reply. Each user mention is keyed using the user's user ID and team ID separated by a colon (`user_id:team_id`).",
  },
)

export type UserMention = Static<typeof UserMentionSchema>

export const CommentThreadTypeSchema = Type.Object(
  {
    type: Type.Literal('comment'),
    content: CommentContentSchema,
    mentions: Type.Record(Type.String(), UserMentionSchema, {
      description: 'The Canva users mentioned in the comment thread or reply.',
      examples: [
        {
          'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
            tag: 'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP',
            user: {
              user_id: 'oUnPjZ2k2yuhftbWF7873o',
              team_id: 'oBpVhLW22VrqtwKgaayRbP',
              display_name: 'John Doe',
            },
          },
        },
      ],
    }),
    assignee: Type.Optional(UserSchema),
    resolver: Type.Optional(UserSchema),
  },
  { ref: 'CommentThreadType', description: 'A comment thread.' },
)

export type CommentThreadType = Static<typeof CommentThreadTypeSchema>

export const AddSuggestedEditSchema = Type.Object(
  { type: Type.Literal('add'), text: Type.String({ examples: ['fantastic'] }) },
  { ref: 'AddSuggestedEdit', description: 'A suggestion to add some text.' },
)

export type AddSuggestedEdit = Static<typeof AddSuggestedEditSchema>

export const DeleteSuggestedEditSchema = Type.Object(
  { type: Type.Literal('delete'), text: Type.String({ examples: ['just'] }) },
  { ref: 'DeleteSuggestedEdit', description: 'A suggestion to delete some text.' },
)

export type DeleteSuggestedEdit = Static<typeof DeleteSuggestedEditSchema>

export const SuggestionFormatSchema = Type.Union(
  [
    Type.Literal('font_family'),
    Type.Literal('font_size'),
    Type.Literal('font_weight'),
    Type.Literal('font_style'),
    Type.Literal('color'),
    Type.Literal('background_color'),
    Type.Literal('decoration'),
    Type.Literal('strikethrough'),
    Type.Literal('link'),
    Type.Literal('letter_spacing'),
    Type.Literal('line_height'),
    Type.Literal('direction'),
    Type.Literal('text_align'),
    Type.Literal('list_marker'),
    Type.Literal('list_level'),
    Type.Literal('margin_inline_start'),
    Type.Literal('text_indent'),
    Type.Literal('font_size_modifier'),
    Type.Literal('vertical_align'),
  ],
  {
    ref: 'SuggestionFormat',
    description: 'The suggested format change.',
    examples: ['font_style'],
  },
)

export type SuggestionFormat = Static<typeof SuggestionFormatSchema>

export const FormatSuggestedEditSchema = Type.Object(
  { type: Type.Literal('format'), format: SuggestionFormatSchema },
  { ref: 'FormatSuggestedEdit', description: 'A suggestion to format some text.' },
)

export type FormatSuggestedEdit = Static<typeof FormatSuggestedEditSchema>

export const SuggestedEditSchema = Type.Union(
  [
    Type.Intersect([AddSuggestedEditSchema, Type.Object({ type: Type.Literal('add') })]),
    Type.Intersect([DeleteSuggestedEditSchema, Type.Object({ type: Type.Literal('delete') })]),
    Type.Intersect([FormatSuggestedEditSchema, Type.Object({ type: Type.Literal('format') })]),
  ],
  {
    ref: 'SuggestedEdit',
    description: 'The type of the suggested edit, along with additional type-specific properties.',
  },
)

export type SuggestedEdit = Static<typeof SuggestedEditSchema>

export const SuggestionStatusSchema = Type.Union(
  [Type.Literal('open'), Type.Literal('accepted'), Type.Literal('rejected')],
  { ref: 'SuggestionStatus', description: 'The current status of the suggestion.' },
)

export type SuggestionStatus = Static<typeof SuggestionStatusSchema>

export const SuggestionThreadTypeSchema = Type.Object(
  {
    type: Type.Literal('suggestion'),
    suggested_edits: Type.Array(SuggestedEditSchema, { minItems: 1 }),
    status: SuggestionStatusSchema,
  },
  { ref: 'SuggestionThreadType', description: 'A suggestion thread.' },
)

export type SuggestionThreadType = Static<typeof SuggestionThreadTypeSchema>

export const ThreadTypeSchema = Type.Union(
  [
    Type.Intersect([CommentThreadTypeSchema, Type.Object({ type: Type.Literal('comment') })]),
    Type.Intersect([SuggestionThreadTypeSchema, Type.Object({ type: Type.Literal('suggestion') })]),
  ],
  {
    ref: 'ThreadType',
    description:
      'The type of the discussion thread, along with additional type-specific properties.',
  },
)

export type ThreadType = Static<typeof ThreadTypeSchema>

export const ThreadSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The ID of the thread.\n\nYou can use this ID to create replies to the thread using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
      examples: ['KeAbiEAjZEj'],
    }),
    design_id: Type.String({
      description: 'The ID of the design that the discussion thread is on.',
      examples: ['DAFVztcvd9z'],
    }),
    thread_type: ThreadTypeSchema,
    author: Type.Optional(UserSchema),
    created_at: Type.Integer({
      description:
        'When the thread was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      examples: [1692928800],
    }),
    updated_at: Type.Integer({
      description:
        'When the thread was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      examples: [1692928900],
    }),
  },
  {
    ref: 'Thread',
    description:
      'A discussion thread on a design.\n\nThe `type` of the thread can be found in the `thread_type` object, along with additional type-specific properties.\nThe `author` of the thread might be missing if that user account no longer exists.',
  },
)

export type Thread = Static<typeof ThreadSchema>

export const CreateThreadResponseSchema = Type.Object(
  { thread: ThreadSchema },
  { ref: 'CreateThreadResponse' },
)

export type CreateThreadResponse = Static<typeof CreateThreadResponseSchema>

export const CreateThreadRequestSchema = Type.Object(
  {
    message_plaintext: Type.String({
      minLength: 1,
      maxLength: 2048,
      description:
        'The comment message in plaintext. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
      examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
    }),
    assignee_id: Type.Optional(
      Type.String({
        description:
          'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
        examples: ['oUnPjZ2k2yuhftbWF7873o'],
      }),
    ),
  },
  { ref: 'CreateThreadRequest' },
)

export type CreateThreadRequest = Static<typeof CreateThreadRequestSchema>

export const ReplySchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the reply.', examples: ['KeAZEAjijEb'] }),
    design_id: Type.String({
      description: 'The ID of the design that the thread for this reply is attached to.',
      examples: ['DAFVztcvd9z'],
    }),
    thread_id: Type.String({
      description: 'The ID of the thread this reply is in.',
      examples: ['KeAbiEAjZEj'],
    }),
    author: Type.Optional(UserSchema),
    content: CommentContentSchema,
    mentions: Type.Record(Type.String(), UserMentionSchema, {
      description: 'The Canva users mentioned in the comment thread or reply.',
      examples: [
        {
          'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
            tag: 'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP',
            user: {
              user_id: 'oUnPjZ2k2yuhftbWF7873o',
              team_id: 'oBpVhLW22VrqtwKgaayRbP',
              display_name: 'John Doe',
            },
          },
        },
      ],
    }),
    created_at: Type.Integer({
      description:
        'When the reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      examples: [1692929800],
    }),
    updated_at: Type.Integer({
      description:
        'When the reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      examples: [1692929900],
    }),
  },
  {
    ref: 'Reply',
    description:
      'A reply to a thread.\n\nThe `author` of the reply might be missing if that user account no longer exists.',
  },
)

export type Reply = Static<typeof ReplySchema>

export const CreateReplyV2ResponseSchema = Type.Object(
  { reply: ReplySchema },
  { ref: 'CreateReplyV2Response' },
)

export type CreateReplyV2Response = Static<typeof CreateReplyV2ResponseSchema>

export const ReplyCommentSchema = Type.Object(
  {
    type: Type.Literal('reply'),
    id: Type.String({ description: 'The ID of the comment.', examples: ['KeAZEAjijEb'] }),
    attached_to: Type.Optional(CommentObjectSchema),
    message: Type.String({
      description:
        'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
      examples: ['Thanks!'],
    }),
    author: UserSchema,
    created_at: Type.Optional(
      Type.Integer({
        description:
          'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1692929800],
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({
        description:
          'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1692929900],
      }),
    ),
    mentions: Type.Record(Type.String(), TeamUserSchema, {
      description: 'The Canva users mentioned in the comment.',
      examples: [
        {
          'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
            user_id: 'oUnPjZ2k2yuhftbWF7873o',
            team_id: 'oBpVhLW22VrqtwKgaayRbP',
            display_name: 'John Doe',
          },
        },
      ],
      deprecated: true,
    }),
    thread_id: Type.String({
      description:
        'The ID of the comment thread this reply is in. This ID is the same as the `id` of the\nparent comment.',
      examples: ['KeAbiEAjZEj'],
    }),
  },
  {
    ref: 'ReplyComment',
    description:
      'Data about the reply comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
    deprecated: true,
  },
)

export type ReplyComment = Static<typeof ReplyCommentSchema>

export const CommentSchema = Type.Union(
  [
    Type.Intersect([ParentCommentSchema, Type.Object({ type: Type.Literal('parent') })]),
    Type.Intersect([ReplyCommentSchema, Type.Object({ type: Type.Literal('reply') })]),
  ],
  {
    ref: 'Comment',
    description:
      'The comment object, which contains metadata about the comment.\nDeprecated in favor of the new `thread` object.',
    deprecated: true,
  },
)

export type Comment = Static<typeof CommentSchema>

export const GetThreadResponseSchema = Type.Object(
  { comment: Type.Optional(CommentSchema), thread: Type.Optional(ThreadSchema) },
  {
    ref: 'GetThreadResponse',
    description:
      'Successful response from a `getThread` request.\n\nThe `comment` property is deprecated.\nFor details of a comment thread, please use the `thread` property.',
  },
)

export type GetThreadResponse = Static<typeof GetThreadResponseSchema>

export const GetReplyResponseSchema = Type.Object(
  { reply: ReplySchema },
  { ref: 'GetReplyResponse', description: 'Successful response from a `getReply` request.' },
)

export type GetReplyResponse = Static<typeof GetReplyResponseSchema>

export const CommentEventTypeEnumSchema = Type.Union(
  [
    Type.Literal('comment'),
    Type.Literal('reply'),
    Type.Literal('mention'),
    Type.Literal('assign'),
    Type.Literal('resolve'),
  ],
  { ref: 'CommentEventTypeEnum', description: 'The type of comment event.', deprecated: true },
)

export type CommentEventTypeEnum = Static<typeof CommentEventTypeEnumSchema>

export const CommentEventDeprecatedSchema = Type.Object(
  { type: CommentEventTypeEnumSchema, data: CommentSchema },
  {
    ref: 'CommentEventDeprecated',
    description:
      'Basic details about the comment.\n\nThe `comment` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
    deprecated: true,
  },
)

export type CommentEventDeprecated = Static<typeof CommentEventDeprecatedSchema>

export const MentionsSchema = Type.Record(Type.String(), TeamUserSchema, {
  ref: 'Mentions',
  description: 'The Canva users mentioned in the comment.',
  examples: [
    {
      'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
        user_id: 'oUnPjZ2k2yuhftbWF7873o',
        team_id: 'oBpVhLW22VrqtwKgaayRbP',
        display_name: 'John Doe',
      },
    },
  ],
  deprecated: true,
})

export type Mentions = Static<typeof MentionsSchema>

export const NewCommentEventSchema = Type.Object(
  {
    type: Type.Literal('new'),
    comment_url: Type.String({
      description: 'A URL to the design, focused on the comment thread.',
      examples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
    }),
    comment: ThreadSchema,
  },
  { ref: 'NewCommentEvent', description: 'Event type for a new comment thread.' },
)

export type NewCommentEvent = Static<typeof NewCommentEventSchema>

export const AssignedCommentEventSchema = Type.Object(
  {
    type: Type.Literal('assigned'),
    comment_url: Type.String({
      description: 'A URL to the design, focused on the comment thread.',
      examples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
    }),
    comment: ThreadSchema,
  },
  {
    ref: 'AssignedCommentEvent',
    description: 'Event type for a comment thread that has been assigned.',
  },
)

export type AssignedCommentEvent = Static<typeof AssignedCommentEventSchema>

export const ResolvedCommentEventSchema = Type.Object(
  {
    type: Type.Literal('resolved'),
    comment_url: Type.String({
      description: 'A URL to the design, focused on the comment thread.',
      examples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
    }),
    comment: ThreadSchema,
  },
  {
    ref: 'ResolvedCommentEvent',
    description: 'Event type for a comment thread that has been resolved.',
  },
)

export type ResolvedCommentEvent = Static<typeof ResolvedCommentEventSchema>

export const ReplyCommentEventSchema = Type.Object(
  {
    type: Type.Literal('reply'),
    reply_url: Type.String({
      description: 'A URL to the design, focused on the comment reply.',
      examples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
    }),
    reply: ReplySchema,
  },
  { ref: 'ReplyCommentEvent', description: 'Event type for a reply to a comment thread.' },
)

export type ReplyCommentEvent = Static<typeof ReplyCommentEventSchema>

export const ThreadMentionEventContentSchema = Type.Object(
  {
    type: Type.Literal('thread'),
    comment_url: Type.String({
      description: 'A URL to the design, focused on the comment thread.',
      examples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
    }),
    comment: ThreadSchema,
  },
  { ref: 'ThreadMentionEventContent', description: 'Content for a mention in a comment thread.' },
)

export type ThreadMentionEventContent = Static<typeof ThreadMentionEventContentSchema>

export const ReplyMentionEventContentSchema = Type.Object(
  {
    type: Type.Literal('reply'),
    reply_url: Type.String({
      description: 'A URL to the design, focused on the comment reply.',
      examples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
    }),
    reply: ReplySchema,
  },
  { ref: 'ReplyMentionEventContent', description: 'Content for a mention in a comment reply.' },
)

export type ReplyMentionEventContent = Static<typeof ReplyMentionEventContentSchema>

export const MentionEventContentSchema = Type.Union(
  [
    Type.Intersect([
      ThreadMentionEventContentSchema,
      Type.Object({ type: Type.Literal('thread') }),
    ]),
    Type.Intersect([ReplyMentionEventContentSchema, Type.Object({ type: Type.Literal('reply') })]),
  ],
  {
    ref: 'MentionEventContent',
    description:
      'The type of mention event content, along with additional type-specific properties.',
  },
)

export type MentionEventContent = Static<typeof MentionEventContentSchema>

export const MentionCommentEventSchema = Type.Object(
  { type: Type.Literal('mention'), content: MentionEventContentSchema },
  {
    ref: 'MentionCommentEvent',
    description: 'Event type for a mention in a comment thread or reply.',
  },
)

export type MentionCommentEvent = Static<typeof MentionCommentEventSchema>

export const CommentEventSchema = Type.Union(
  [
    Type.Intersect([NewCommentEventSchema, Type.Object({ type: Type.Literal('new') })]),
    Type.Intersect([AssignedCommentEventSchema, Type.Object({ type: Type.Literal('assigned') })]),
    Type.Intersect([ResolvedCommentEventSchema, Type.Object({ type: Type.Literal('resolved') })]),
    Type.Intersect([ReplyCommentEventSchema, Type.Object({ type: Type.Literal('reply') })]),
    Type.Intersect([MentionCommentEventSchema, Type.Object({ type: Type.Literal('mention') })]),
  ],
  {
    ref: 'CommentEvent',
    description: 'The type of comment event, including additional type-specific properties.',
  },
)

export type CommentEvent = Static<typeof CommentEventSchema>

export const ListRepliesResponseSchema = Type.Object(
  {
    continuation: Type.Optional(
      Type.String({
        description:
          'If the success response contains a continuation token, the list contains more items\nyou can list. You can use this token as a query parameter and retrieve more items\nfrom the list, for example `?continuation={continuation}`.\n\nTo retrieve all items, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      }),
    ),
    items: Type.Array(ReplySchema),
  },
  { ref: 'ListRepliesResponse', description: 'Successful response from a `listReplies` request.' },
)

export type ListRepliesResponse = Static<typeof ListRepliesResponseSchema>

export const NewSuggestionEventTypeSchema = Type.Object(
  {
    type: Type.Literal('new'),
    suggestion_url: Type.String({
      description: 'A URL to the design, focused on the suggestion.',
      examples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
    }),
    suggestion: ThreadSchema,
  },
  { ref: 'NewSuggestionEventType', description: 'Event type for a new suggestion.' },
)

export type NewSuggestionEventType = Static<typeof NewSuggestionEventTypeSchema>

export const AcceptedSuggestionEventTypeSchema = Type.Object(
  {
    type: Type.Literal('accepted'),
    suggestion_url: Type.String({
      description: 'A URL to the design, focused on the suggestion.',
      examples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
    }),
    suggestion: ThreadSchema,
  },
  {
    ref: 'AcceptedSuggestionEventType',
    description: 'Event type for a suggestion that has been accepted.',
  },
)

export type AcceptedSuggestionEventType = Static<typeof AcceptedSuggestionEventTypeSchema>

export const RejectedSuggestionEventTypeSchema = Type.Object(
  {
    type: Type.Literal('rejected'),
    suggestion_url: Type.String({
      description: 'A URL to the design, focused on the suggestion.',
      examples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
    }),
    suggestion: ThreadSchema,
  },
  {
    ref: 'RejectedSuggestionEventType',
    description: 'Event type for a suggestion that has been rejected.',
  },
)

export type RejectedSuggestionEventType = Static<typeof RejectedSuggestionEventTypeSchema>

export const ReplySuggestionEventTypeSchema = Type.Object(
  {
    type: Type.Literal('reply'),
    reply_url: Type.String({
      description: 'A URL to the design, focused on the suggestion reply.',
      examples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
    }),
    reply: ReplySchema,
  },
  { ref: 'ReplySuggestionEventType', description: 'Event type for a reply to a suggestion.' },
)

export type ReplySuggestionEventType = Static<typeof ReplySuggestionEventTypeSchema>

export const MentionSuggestionEventTypeSchema = Type.Object(
  {
    type: Type.Literal('mention'),
    reply_url: Type.String({
      description: 'A URL to the design, focused on the suggestion reply.',
      examples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
    }),
    reply: ReplySchema,
  },
  {
    ref: 'MentionSuggestionEventType',
    description: 'Event type for a mention in a reply to a suggestion.',
  },
)

export type MentionSuggestionEventType = Static<typeof MentionSuggestionEventTypeSchema>

export const SuggestionEventTypeSchema = Type.Union(
  [
    Type.Intersect([NewSuggestionEventTypeSchema, Type.Object({ type: Type.Literal('new') })]),
    Type.Intersect([
      AcceptedSuggestionEventTypeSchema,
      Type.Object({ type: Type.Literal('accepted') }),
    ]),
    Type.Intersect([
      RejectedSuggestionEventTypeSchema,
      Type.Object({ type: Type.Literal('rejected') }),
    ]),
    Type.Intersect([ReplySuggestionEventTypeSchema, Type.Object({ type: Type.Literal('reply') })]),
    Type.Intersect([
      MentionSuggestionEventTypeSchema,
      Type.Object({ type: Type.Literal('mention') }),
    ]),
  ],
  {
    ref: 'SuggestionEventType',
    description: 'The type of suggestion event, along with additional type-specific properties.',
  },
)

export type SuggestionEventType = Static<typeof SuggestionEventTypeSchema>

export const UserMentionsSchema = Type.Record(Type.String(), UserMentionSchema, {
  ref: 'UserMentions',
  description: 'The Canva users mentioned in the comment thread or reply.',
  examples: [
    {
      'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
        tag: 'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP',
        user: {
          user_id: 'oUnPjZ2k2yuhftbWF7873o',
          team_id: 'oBpVhLW22VrqtwKgaayRbP',
          display_name: 'John Doe',
        },
      },
    },
  ],
})

export type UserMentions = Static<typeof UserMentionsSchema>

export const EdDsaJwkSchema = Type.Object(
  {
    kid: Type.String({
      description:
        'The `kid` (key ID) is a unique identifier for a public key. When the keys used\nto sign webhooks are rotated, you can use this ID to select the correct key\nwithin a JWK Set during the key rollover. The `kid` value is case-sensitive.',
    }),
    kty: Type.String({
      description:
        'The `kty` (key type) identifies the cryptographic algorithm family used with\nthe key, such as "RSA" or "EC". Only Octet Key Pairs\n(`OKPs`) are supported.\nThe `kty` value is case-sensitive. For more information on the `kty` property\nand OKPs, see [RFC-8037 — "kty" (Key Type)\nParameter](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
    }),
    crv: Type.String({
      description:
        'The `crv` (curve) property identifies the curve used for elliptical curve\nencryptions. Only "Ed25519" is supported. For more information on the `crv`\nproperty, see [RFC-8037 — Key Type\n"OKP"](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
    }),
    x: Type.String({
      description:
        'The `x` property is the public key of an elliptical curve encryption. The key\nis Base64urlUInt-encoded. For more information on the `x` property, see\n[RFC-8037 — "x" (X Coordinate)\nParameter](https://www.rfc-editor.org/rfc/rfc8037#section-2).',
    }),
  },
  {
    ref: 'EdDsaJwk',
    description:
      'A JSON Web Key Set (JWKS) using the Edwards-curve Digital Signature Algorithm (EdDSA), as\ndescribed in [RFC-8037](https://www.rfc-editor.org/rfc/rfc8037.html#appendix-A).',
  },
)

export type EdDsaJwk = Static<typeof EdDsaJwkSchema>

export const GetSigningPublicKeysResponseSchema = Type.Object(
  {
    keys: Type.Array(EdDsaJwkSchema, {
      description:
        'A Json Web Key Set (JWKS) with public keys used for signing webhooks. You can use this JWKS\nto verify that a webhook was sent from Canva.',
      examples: [
        [
          {
            kid: 'a418dc7d-ecc5-5c4b-85ce-e1104a8addbe',
            kty: 'OKP',
            crv: 'Ed25519',
            x: 'aIQtqd0nDfB-ug0DrzZbwTum-1ITdXvKxGFak_1VB2j',
          },
          {
            kid: 'c8de5bec1-1b88-4ddaae04acc-ce415-5d7',
            kty: 'OKP',
            crv: 'Ed25519',
            x: 'm2d1FT-gfBXxIzKwdQVTra0D-aBq_ubZ1jI0GuvkDtn',
          },
        ],
      ],
    }),
  },
  { ref: 'GetSigningPublicKeysResponse' },
)

export type GetSigningPublicKeysResponse = Static<typeof GetSigningPublicKeysResponseSchema>

export const SortByTypeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('relevance'),
      Type.Literal('modified_descending'),
      Type.Literal('modified_ascending'),
      Type.Literal('title_descending'),
      Type.Literal('title_ascending'),
    ],
    { ref: 'SortByType', default: 'relevance' },
  ),
)

export type SortByType = Static<typeof SortByTypeSchema>

export const OwnershipTypeSchema = Type.Optional(
  Type.Union([Type.Literal('any'), Type.Literal('owned'), Type.Literal('shared')], {
    ref: 'OwnershipType',
    default: 'any',
  }),
)

export type OwnershipType = Static<typeof OwnershipTypeSchema>

export const DesignTypeOutputNameSchema = Type.Union(
  [
    Type.Literal('doc'),
    Type.Literal('email'),
    Type.Literal('presentation'),
    Type.Literal('sheet'),
    Type.Literal('whiteboard'),
    Type.Literal('custom'),
    Type.Literal('unknown'),
  ],
  {
    ref: 'DesignTypeOutputName',
    description:
      "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
    examples: ['presentation'],
  },
)

export type DesignTypeOutputName = Static<typeof DesignTypeOutputNameSchema>

export const DesignSchema = Type.Object(
  {
    id: Type.String({ description: 'The design ID.', examples: ['DAFVztcvd9z'] }),
    title: Type.Optional(
      Type.String({ description: 'The design title.', examples: ['My summer holiday'] }),
    ),
    owner: TeamUserSummarySchema,
    thumbnail: Type.Optional(ThumbnailSchema),
    urls: DesignLinksSchema,
    created_at: Type.Integer({
      description:
        'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      examples: [1377396000],
    }),
    updated_at: Type.Integer({
      description:
        'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      examples: [1692928800],
    }),
    page_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
        examples: [5],
      }),
    ),
    design_types: Type.Array(DesignTypeOutputNameSchema, {
      description:
        "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
      examples: [['presentation']],
    }),
  },
  { ref: 'Design', description: 'The design object, which contains metadata about the design.' },
)

export type Design = Static<typeof DesignSchema>

export const GetListDesignResponseSchema = Type.Object(
  {
    continuation: Type.Optional(
      Type.String({
        description:
          "A continuation token.\nIf the success response contains a continuation token, the list contains more designs\nyou can list. You can use this token as a query parameter and retrieve more\ndesigns from the list, for example\n`/v1/designs?continuation={continuation}`.\n\nTo retrieve all of a user's designs, you might need to make multiple requests.",
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      }),
    ),
    items: Type.Array(DesignSchema, { description: 'The list of designs.' }),
  },
  { ref: 'GetListDesignResponse' },
)

export type GetListDesignResponse = Static<typeof GetListDesignResponseSchema>

export const PresetDesignTypeNameSchema = Type.Union(
  [
    Type.Literal('doc'),
    Type.Literal('email'),
    Type.Literal('presentation'),
    Type.Literal('whiteboard'),
  ],
  { ref: 'PresetDesignTypeName', description: 'The name of the design type.' },
)

export type PresetDesignTypeName = Static<typeof PresetDesignTypeNameSchema>

export const PresetDesignTypeInputSchema = Type.Object(
  { type: Type.Literal('preset'), name: PresetDesignTypeNameSchema },
  { ref: 'PresetDesignTypeInput', description: 'Provide the common design type.' },
)

export type PresetDesignTypeInput = Static<typeof PresetDesignTypeInputSchema>

export const CustomDesignTypeInputSchema = Type.Object(
  {
    type: Type.Literal('custom'),
    width: Type.Integer({
      minimum: 40,
      maximum: 8000,
      description: 'The width of the design, in pixels.',
      examples: [320],
    }),
    height: Type.Integer({
      minimum: 40,
      maximum: 8000,
      description: 'The height of the design, in pixels.',
      examples: [200],
    }),
  },
  {
    ref: 'CustomDesignTypeInput',
    description:
      'Provide the width and height to define a custom design type.\n\nEach dimension must be between 40 and 8000 pixels, and the\ntotal area (width × height) must not exceed 25,000,000 pixels\nsquared. For example, a design with a width of 8000 pixels can\nhave a maximum height of 3125 pixels.',
  },
)

export type CustomDesignTypeInput = Static<typeof CustomDesignTypeInputSchema>

export const DesignTypeInputSchema = Type.Union(
  [
    Type.Intersect([PresetDesignTypeInputSchema, Type.Object({ type: Type.Literal('preset') })]),
    Type.Intersect([CustomDesignTypeInputSchema, Type.Object({ type: Type.Literal('custom') })]),
  ],
  { ref: 'DesignTypeInput', description: 'The desired design type.' },
)

export type DesignTypeInput = Static<typeof DesignTypeInputSchema>

export const DesignTypeCreateDesignRequestSchema = Type.Object(
  {
    type: Type.Literal('type_and_asset', {
      description:
        "For backward compatibility, if `type` isn't specified in the request, the request type will be assumed to be `type_and_asset`.",
    }),
    design_type: Type.Optional(DesignTypeInputSchema),
    asset_id: Type.Optional(
      Type.String({
        description:
          'The ID of an asset to insert into the created design. Currently, this only supports image assets.',
        examples: ['Msd59349ff'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'The name of the design.',
        examples: ['My Holiday Presentation'],
      }),
    ),
  },
  {
    ref: 'DesignTypeCreateDesignRequest',
    description:
      'Create a design by specifying the design type and/or an asset.\nAt least one of `design_type` or `asset_id` must be defined.',
  },
)

export type DesignTypeCreateDesignRequest = Static<typeof DesignTypeCreateDesignRequestSchema>

export const DesignCreateDesignRequestSchema = Type.Object(
  {
    type: Type.Literal('design'),
    design_id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'The ID of the design to copy.',
      examples: ['DAFVztcvetc'],
    }),
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        minItems: 1,
        description:
          'The pages to copy from the source design. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
      }),
    ),
  },
  {
    ref: 'DesignCreateDesignRequest',
    description:
      "<Warning>\n\nCreating a copy of an existing design is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy of an existing design.",
  },
)

export type DesignCreateDesignRequest = Static<typeof DesignCreateDesignRequestSchema>

export const BrandTemplateCreateDesignRequestSchema = Type.Object(
  {
    type: Type.Literal('brand_template'),
    brand_template_id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'The ID of the brand template used to create a design copy.',
      examples: ['EDMzWSwy3BI'],
    }),
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        minItems: 1,
        description:
          'The pages to copy from the brand template. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
      }),
    ),
  },
  {
    ref: 'BrandTemplateCreateDesignRequest',
    description:
      "<Warning>\n\nCreating a copy from a brand template is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy from a brand template.",
  },
)

export type BrandTemplateCreateDesignRequest = Static<typeof BrandTemplateCreateDesignRequestSchema>

export const CreateDesignRequestSchema = Type.Union(
  [
    Type.Intersect([
      DesignTypeCreateDesignRequestSchema,
      Type.Object({ type: Type.Literal('type_and_asset') }),
    ]),
    Type.Intersect([
      DesignCreateDesignRequestSchema,
      Type.Object({ type: Type.Literal('design') }),
    ]),
    Type.Intersect([
      BrandTemplateCreateDesignRequestSchema,
      Type.Object({ type: Type.Literal('brand_template') }),
    ]),
  ],
  {
    ref: 'CreateDesignRequest',
    description:
      "Body parameters for creating a new design. Use the `type` discriminator to choose the creation mode:\n\n- Use `type_and_asset` to create a design by specifying the design type and/or an asset.\n- Use `design` to create a copy of an existing design (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n- Use `brand_template` to create a design from a brand template (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type will be assumed to be `type_and_asset`.",
  },
)

export type CreateDesignRequest = Static<typeof CreateDesignRequestSchema>

export const CreateDesignResponseSchema = Type.Object(
  { design: DesignSchema },
  { ref: 'CreateDesignResponse', description: 'Details about the new design.' },
)

export type CreateDesignResponse = Static<typeof CreateDesignResponseSchema>

export const PrintPartnerDesignDimensionsUnitsSchema = Type.Union(
  [Type.Literal('in'), Type.Literal('cm'), Type.Literal('mm')],
  { ref: 'PrintPartnerDesignDimensionsUnits', description: 'The units of the dimensions.' },
)

export type PrintPartnerDesignDimensionsUnits = Static<
  typeof PrintPartnerDesignDimensionsUnitsSchema
>

export const PrintPartnerDesignDimensionsSchema = Type.Object(
  {
    width: Type.Number({ minimum: 1, description: 'The width of the design.', examples: [595] }),
    height: Type.Number({ minimum: 1, description: 'The height of the design.', examples: [1295] }),
    units: PrintPartnerDesignDimensionsUnitsSchema,
  },
  {
    ref: 'PrintPartnerDesignDimensions',
    description:
      'Dimensions of the design. Used to match a product type, or to create a custom-size design if\nno product matches.\n\nWhen no matching product is found, the dimensions of each side, converted to pixels, must be\nbetween 40 and 8000, and the total area (width × height) must not exceed 25,000,000 pixels\nsquared.',
  },
)

export type PrintPartnerDesignDimensions = Static<typeof PrintPartnerDesignDimensionsSchema>

export const PrintPartnerDimensionsDesignSourceSchema = Type.Object(
  {
    type: Type.Literal('dimensions'),
    dimensions: PrintPartnerDesignDimensionsSchema,
    product_type: Type.Optional(
      Type.String({
        description:
          "The product type is used alongside your dimensions to find a matching product in Canva Print's product catalogue, and templates for that product are recommended. If no match is found, only dimensions are used, so templates may include unrelated product types.",
        examples: ['tshirt'],
      }),
    ),
  },
  {
    ref: 'PrintPartnerDimensionsDesignSource',
    description:
      'Creates a design that matches your dimensions. Add a product type for more precise template matches.',
  },
)

export type PrintPartnerDimensionsDesignSource = Static<
  typeof PrintPartnerDimensionsDesignSourceSchema
>

export const PrintPartnerProductIdDesignSourceSchema = Type.Object(
  {
    type: Type.Literal('partner_product_id'),
    partner_product_id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'The ID of the partner-defined product.',
      examples: ['CVAFDC1091'],
    }),
  },
  {
    ref: 'PrintPartnerProductIdDesignSource',
    description: 'Creates a design using an external partner product ID.',
  },
)

export type PrintPartnerProductIdDesignSource = Static<
  typeof PrintPartnerProductIdDesignSourceSchema
>

export const PrintPartnerDesignSourceSchema = Type.Union(
  [
    Type.Intersect([
      PrintPartnerDimensionsDesignSourceSchema,
      Type.Object({ type: Type.Literal('dimensions') }),
    ]),
    Type.Intersect([
      PrintPartnerProductIdDesignSourceSchema,
      Type.Object({ type: Type.Literal('partner_product_id') }),
    ]),
  ],
  { ref: 'PrintPartnerDesignSource', description: 'The desired source for the design creation.' },
)

export type PrintPartnerDesignSource = Static<typeof PrintPartnerDesignSourceSchema>

export const CreatePrintPartnerDesignRequestSchema = Type.Object(
  {
    design_source: PrintPartnerDesignSourceSchema,
    title: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'The name of the design.',
        examples: ['My Holiday Presentation'],
      }),
    ),
    bleed: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 150000,
        description:
          'Bleed in microns to apply around the design in the editor. Bleed is the area\noutside the trim line used to avoid white edges after cutting. Use 0 for no bleed. If bleed is not\nspecified, a default of 3000 microns is used.',
        default: 3000,
      }),
    ),
    min_pages: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 500,
        description:
          'Minimum number of pages the design must have in the editor. The user cannot\nreduce the page count below this value. If both min_pages and max_pages are\nprovided, min_pages must be less than or equal to max_pages.',
      }),
    ),
    max_pages: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 500,
        description:
          'Maximum number of pages the design can have in the editor. The user cannot\nadd pages beyond this value. If both min_pages and max_pages are provided,\nmin_pages must be less than or equal to max_pages.',
      }),
    ),
  },
  {
    ref: 'CreatePrintPartnerDesignRequest',
    description: 'Body parameters for creating a new design for a Print Partner.',
  },
)

export type CreatePrintPartnerDesignRequest = Static<typeof CreatePrintPartnerDesignRequestSchema>

export const CreatePrintPartnerDesignResponseSchema = Type.Object(
  { design: DesignSchema },
  { ref: 'CreatePrintPartnerDesignResponse', description: 'Details about the new design.' },
)

export type CreatePrintPartnerDesignResponse = Static<typeof CreatePrintPartnerDesignResponseSchema>

export const GetDesignResponseSchema = Type.Object(
  { design: DesignSchema },
  { ref: 'GetDesignResponse', description: 'Successful response from a `getDesign` request.' },
)

export type GetDesignResponse = Static<typeof GetDesignResponseSchema>

export const GetPrintPartnerDesignResponseSchema = Type.Object(
  { design: DesignSchema },
  {
    ref: 'GetPrintPartnerDesignResponse',
    description: 'Successful response from a `getPrintPartnerDesign` request.',
  },
)

export type GetPrintPartnerDesignResponse = Static<typeof GetPrintPartnerDesignResponseSchema>

export const PageDimensionsSchema = Type.Object(
  {
    width: Type.Number({ description: 'The width of the design page in pixels.', examples: [595] }),
    height: Type.Number({
      description: 'The height of the design page in pixels.',
      examples: [1295],
    }),
  },
  {
    ref: 'PageDimensions',
    description:
      'The dimensions of a design page, if it is bounded. Design pages for non-bounded designs like Whiteboards and Docs will not include this property.',
  },
)

export type PageDimensions = Static<typeof PageDimensionsSchema>

export const DesignPageSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the page. This ID is unique within the design and can be used to\ncorrelate a page with per-page data from other APIs.\n\nSome designs might not have page IDs, in which case this property is omitted.',
        examples: ['PB2NFQ9W78kLDFCK'],
      }),
    ),
    index: Type.Integer({
      minimum: 1,
      maximum: 500,
      description:
        'WARNING: This property is deprecated. Use `page_number` instead, which returns an identical value.\n\nThe index of the page in the design. The first page in a design has the index value `1`.',
      deprecated: true,
    }),
    page_number: Type.Integer({
      minimum: 1,
      maximum: 500,
      description:
        'The 1-based page number within the design. The first page in a design has the value `1`.',
      examples: [1],
    }),
    dimensions: Type.Optional(PageDimensionsSchema),
    thumbnail: Type.Optional(ThumbnailSchema),
    design_type: DesignTypeOutputNameSchema,
  },
  {
    ref: 'DesignPage',
    description: 'Basic details about a page in a design, such as the page number and thumbnail.',
  },
)

export type DesignPage = Static<typeof DesignPageSchema>

export const GetDesignPagesResponseSchema = Type.Object(
  { items: Type.Array(DesignPageSchema, { description: 'The list of pages.' }) },
  {
    ref: 'GetDesignPagesResponse',
    description: 'Successful response from a `getDesignPages` request.',
  },
)

export type GetDesignPagesResponse = Static<typeof GetDesignPagesResponseSchema>

export const PdfExportFormatOptionSchema = Type.Object(
  {
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      }),
    ),
  },
  { ref: 'PdfExportFormatOption', description: 'Whether the design can be exported as a PDF.' },
)

export type PdfExportFormatOption = Static<typeof PdfExportFormatOptionSchema>

export const JpgExportFormatOptionSchema = Type.Object(
  {
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      }),
    ),
  },
  { ref: 'JpgExportFormatOption', description: 'Whether the design can be exported as a JPEG.' },
)

export type JpgExportFormatOption = Static<typeof JpgExportFormatOptionSchema>

export const PngExportFormatOptionSchema = Type.Object(
  {
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      }),
    ),
  },
  { ref: 'PngExportFormatOption', description: 'Whether the design can be exported as a PNG.' },
)

export type PngExportFormatOption = Static<typeof PngExportFormatOptionSchema>

export const SvgExportFormatOptionSchema = Type.Object(
  {
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      }),
    ),
  },
  { ref: 'SvgExportFormatOption', description: 'Whether the design can be exported as an SVG.' },
)

export type SvgExportFormatOption = Static<typeof SvgExportFormatOptionSchema>

export const PptxExportFormatOptionSchema = Type.Object(
  {
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      }),
    ),
  },
  { ref: 'PptxExportFormatOption', description: 'Whether the design can be exported as a PPTX.' },
)

export type PptxExportFormatOption = Static<typeof PptxExportFormatOptionSchema>

export const GifExportFormatOptionSchema = Type.Object(
  {
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      }),
    ),
  },
  { ref: 'GifExportFormatOption', description: 'Whether the design can be exported as a GIF.' },
)

export type GifExportFormatOption = Static<typeof GifExportFormatOptionSchema>

export const Mp4ExportFormatOptionSchema = Type.Object(
  {
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      }),
    ),
  },
  { ref: 'Mp4ExportFormatOption', description: 'Whether the design can be exported as an MP4.' },
)

export type Mp4ExportFormatOption = Static<typeof Mp4ExportFormatOptionSchema>

export const HtmlBundleExportFormatOptionSchema = Type.Object(
  {
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      }),
    ),
  },
  {
    ref: 'HtmlBundleExportFormatOption',
    description: 'Whether the design can be exported as an HTML bundle.',
  },
)

export type HtmlBundleExportFormatOption = Static<typeof HtmlBundleExportFormatOptionSchema>

export const HtmlStandaloneExportFormatOptionSchema = Type.Object(
  {
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      }),
    ),
  },
  {
    ref: 'HtmlStandaloneExportFormatOption',
    description: 'Whether the design can be exported as an standalone HTML file.',
  },
)

export type HtmlStandaloneExportFormatOption = Static<typeof HtmlStandaloneExportFormatOptionSchema>

export const CsvExportFormatOptionSchema = Type.Object(
  {
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      }),
    ),
  },
  {
    ref: 'CsvExportFormatOption',
    description: 'Whether the design can be exported as a CSV file.',
  },
)

export type CsvExportFormatOption = Static<typeof CsvExportFormatOptionSchema>

export const ExportFormatOptionsSchema = Type.Object(
  {
    pdf: Type.Optional(PdfExportFormatOptionSchema),
    jpg: Type.Optional(JpgExportFormatOptionSchema),
    png: Type.Optional(PngExportFormatOptionSchema),
    svg: Type.Optional(SvgExportFormatOptionSchema),
    pptx: Type.Optional(PptxExportFormatOptionSchema),
    gif: Type.Optional(GifExportFormatOptionSchema),
    mp4: Type.Optional(Mp4ExportFormatOptionSchema),
    html_bundle: Type.Optional(HtmlBundleExportFormatOptionSchema),
    html_standalone: Type.Optional(HtmlStandaloneExportFormatOptionSchema),
    csv: Type.Optional(CsvExportFormatOptionSchema),
  },
  {
    ref: 'ExportFormatOptions',
    description: 'The available file formats for exporting the design.',
  },
)

export type ExportFormatOptions = Static<typeof ExportFormatOptionsSchema>

export const GetDesignExportFormatsResponseSchema = Type.Object(
  { formats: ExportFormatOptionsSchema },
  {
    ref: 'GetDesignExportFormatsResponse',
    description: 'Successful response from a `getDesignExportFormats` request.',
  },
)

export type GetDesignExportFormatsResponse = Static<typeof GetDesignExportFormatsResponseSchema>

export const PageNumberSchema = Type.Integer({
  ref: 'PageNumber',
  minimum: 1,
  maximum: 500,
  description:
    'The 1-based page number within the design. The first page in a design has the value `1`.',
  examples: [1],
})

export type PageNumber = Static<typeof PageNumberSchema>

export const GetDesignDatasetResponseSchema = Type.Object(
  {
    dataset: Type.Optional(
      Type.Record(Type.String(), DataFieldSchema, {
        description:
          'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
        examples: [
          {
            cute_pet_image_of_the_day: { type: 'image' },
            cute_pet_witty_pet_says: { type: 'text' },
            cute_pet_sales_chart: { type: 'chart' },
          },
        ],
      }),
    ),
  },
  {
    ref: 'GetDesignDatasetResponse',
    description: 'Successful response from a `getDesignDataset` request.',
  },
)

export type GetDesignDatasetResponse = Static<typeof GetDesignDatasetResponseSchema>

export const DatasetDefinitionSchema = Type.Record(Type.String(), DataFieldSchema, {
  ref: 'DatasetDefinition',
  description:
    'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
  examples: [
    {
      cute_pet_image_of_the_day: { type: 'image' },
      cute_pet_witty_pet_says: { type: 'text' },
      cute_pet_sales_chart: { type: 'chart' },
    },
  ],
})

export type DatasetDefinition = Static<typeof DatasetDefinitionSchema>

export const DesignGenerationDesignTypeV2Schema = Type.Literal('preset', {
  ref: 'DesignGenerationDesignTypeV2',
  description: 'The kind of design type to generate.',
})

export type DesignGenerationDesignTypeV2 = Static<typeof DesignGenerationDesignTypeV2Schema>

export const DesignGenerationDesignTypeNameV2Schema = Type.Union(
  [Type.Literal('doc'), Type.Literal('presentation')],
  {
    ref: 'DesignGenerationDesignTypeNameV2',
    description: 'The name of the design type to generate.',
  },
)

export type DesignGenerationDesignTypeNameV2 = Static<typeof DesignGenerationDesignTypeNameV2Schema>

export const DesignGenerationDesignTypeInputV2Schema = Type.Object(
  { type: DesignGenerationDesignTypeV2Schema, name: DesignGenerationDesignTypeNameV2Schema },
  {
    ref: 'DesignGenerationDesignTypeInputV2',
    description: 'The preset Canva design type to generate.',
  },
)

export type DesignGenerationDesignTypeInputV2 = Static<
  typeof DesignGenerationDesignTypeInputV2Schema
>

export const DesignGenerationOutlineSectionV2Schema = Type.Object(
  {
    title: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'The slide title.',
      examples: ['The problem'],
    }),
    description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2000,
        description: 'A short description of what the slide should cover.',
        examples: ['Rooftop solar installations still take more than six weeks to quote.'],
      }),
    ),
    points: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 1000 }), {
        maxItems: 50,
        description: 'Optional individual points the slide should make.',
      }),
    ),
  },
  { ref: 'DesignGenerationOutlineSectionV2', description: 'One slide in a presentation outline.' },
)

export type DesignGenerationOutlineSectionV2 = Static<typeof DesignGenerationOutlineSectionV2Schema>

export const DesignGenerationOutlineV2Schema = Type.Object(
  { sections: Type.Array(DesignGenerationOutlineSectionV2Schema, { minItems: 1, maxItems: 100 }) },
  {
    ref: 'DesignGenerationOutlineV2',
    description: 'The ordered slide structure for a generated presentation.',
  },
)

export type DesignGenerationOutlineV2 = Static<typeof DesignGenerationOutlineV2Schema>

export const CreateDesignGenerationJobRequestV2Schema = Type.Object(
  {
    brief: Type.String({
      minLength: 1,
      maxLength: 5000,
      description:
        'A description of the design to generate, including its subject, purpose,\nrequired wording, tone, and visual direction.',
      examples: [
        'A 3-slide pitch deck for a solar-panel startup with an energetic, modern, blue-and-white visual direction.',
      ],
    }),
    design_type: DesignGenerationDesignTypeInputV2Schema,
    outline: Type.Optional(DesignGenerationOutlineV2Schema),
  },
  {
    ref: 'CreateDesignGenerationJobRequestV2',
    description: 'The brief, design type, and optional presentation outline for generation.',
  },
)

export type CreateDesignGenerationJobRequestV2 = Static<
  typeof CreateDesignGenerationJobRequestV2Schema
>

export const DesignGenerationJobStatusV2Schema = Type.Union(
  [Type.Literal('failed'), Type.Literal('in_progress'), Type.Literal('success')],
  {
    ref: 'DesignGenerationJobStatusV2',
    description:
      'The public status of the job. `result` is present only for `success`, and\n`error` is present only for `failed`.',
  },
)

export type DesignGenerationJobStatusV2 = Static<typeof DesignGenerationJobStatusV2Schema>

export const DesignGenerationJobResultV2Schema = Type.Object(
  { design: DesignSummarySchema },
  {
    ref: 'DesignGenerationJobResultV2',
    description: 'Present only when the job status is `success`.',
  },
)

export type DesignGenerationJobResultV2 = Static<typeof DesignGenerationJobResultV2Schema>

export const DesignGenerationJobErrorCodeV2Schema = Type.Union(
  [Type.Literal('content_not_allowed'), Type.Literal('generation_failed')],
  {
    ref: 'DesignGenerationJobErrorCodeV2',
    description: 'The reason the design generation job failed.',
  },
)

export type DesignGenerationJobErrorCodeV2 = Static<typeof DesignGenerationJobErrorCodeV2Schema>

export const DesignGenerationJobErrorV2Schema = Type.Object(
  {
    code: DesignGenerationJobErrorCodeV2Schema,
    message: Type.String({ description: 'A human-readable description of what went wrong.' }),
  },
  {
    ref: 'DesignGenerationJobErrorV2',
    description: 'Details about a failed design generation job.',
  },
)

export type DesignGenerationJobErrorV2 = Static<typeof DesignGenerationJobErrorV2Schema>

export const DesignGenerationJobV2Schema = Type.Object(
  {
    id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'The public design generation job ID.',
      examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
    }),
    status: DesignGenerationJobStatusV2Schema,
    result: Type.Optional(DesignGenerationJobResultV2Schema),
    error: Type.Optional(DesignGenerationJobErrorV2Schema),
  },
  {
    ref: 'DesignGenerationJobV2',
    description: 'The status and result of a public design generation job.',
  },
)

export type DesignGenerationJobV2 = Static<typeof DesignGenerationJobV2Schema>

export const CreateDesignGenerationJobResponseV2Schema = Type.Object(
  { job: DesignGenerationJobV2Schema },
  { ref: 'CreateDesignGenerationJobResponseV2' },
)

export type CreateDesignGenerationJobResponseV2 = Static<
  typeof CreateDesignGenerationJobResponseV2Schema
>

export const GetDesignGenerationJobResponseV2Schema = Type.Object(
  { job: DesignGenerationJobV2Schema },
  { ref: 'GetDesignGenerationJobResponseV2' },
)

export type GetDesignGenerationJobResponseV2 = Static<typeof GetDesignGenerationJobResponseV2Schema>

export const DesignImportMetadataSchema = Type.Object(
  {
    title_base64: Type.String({
      minLength: 1,
      description:
        'The design\'s title, encoded in Base64.\n\nThe maximum length of a design title in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows titles containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Design 😍" Base64 encoded\nis `TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ==`.',
      examples: ['TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ=='],
    }),
    mime_type: Type.Optional(
      Type.String({
        description:
          'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
        examples: ['application/pdf'],
      }),
    ),
  },
  {
    ref: 'DesignImportMetadata',
    description:
      'Metadata about the design that you include as a header parameter when importing a design.',
  },
)

export type DesignImportMetadata = Static<typeof DesignImportMetadataSchema>

export const DesignImportStatusSchema = Type.Union(
  [Type.Literal('failed'), Type.Literal('in_progress'), Type.Literal('success')],
  {
    ref: 'DesignImportStatus',
    description: 'The status of the design import job.',
    examples: ['success'],
  },
)

export type DesignImportStatus = Static<typeof DesignImportStatusSchema>

export const DesignImportJobResultSchema = Type.Object(
  {
    designs: Type.Array(DesignSummarySchema, {
      description:
        'A list of designs imported from the external file. It usually contains one item.\nImports with a large number of pages or assets are split into multiple designs.',
    }),
  },
  { ref: 'DesignImportJobResult' },
)

export type DesignImportJobResult = Static<typeof DesignImportJobResultSchema>

export const DesignImportErrorCodeSchema = Type.Union(
  [
    Type.Literal('design_creation_throttled'),
    Type.Literal('design_import_throttled'),
    Type.Literal('duplicate_import'),
    Type.Literal('internal_error'),
    Type.Literal('invalid_file'),
    Type.Literal('fetch_failed'),
  ],
  {
    ref: 'DesignImportErrorCode',
    description:
      'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
    examples: ['design_creation_throttled'],
  },
)

export type DesignImportErrorCode = Static<typeof DesignImportErrorCodeSchema>

export const DesignImportErrorSchema = Type.Object(
  {
    code: DesignImportErrorCodeSchema,
    message: Type.String({
      description: 'A human-readable description of what went wrong.',
      examples: ["We're sorry, but the file upload quota has exceeded. Please try again later."],
    }),
  },
  {
    ref: 'DesignImportError',
    description: 'If the import job fails, this object provides details about the error.',
  },
)

export type DesignImportError = Static<typeof DesignImportErrorSchema>

export const DesignImportJobSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'The ID of the design import job.',
      examples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'],
    }),
    status: DesignImportStatusSchema,
    result: Type.Optional(DesignImportJobResultSchema),
    error: Type.Optional(DesignImportErrorSchema),
  },
  { ref: 'DesignImportJob', description: 'The status of the design import job.' },
)

export type DesignImportJob = Static<typeof DesignImportJobSchema>

export const CreateDesignImportJobResponseSchema = Type.Object(
  { job: DesignImportJobSchema },
  { ref: 'CreateDesignImportJobResponse' },
)

export type CreateDesignImportJobResponse = Static<typeof CreateDesignImportJobResponseSchema>

export const GetDesignImportJobResponseSchema = Type.Object(
  { job: DesignImportJobSchema },
  { ref: 'GetDesignImportJobResponse' },
)

export type GetDesignImportJobResponse = Static<typeof GetDesignImportJobResponseSchema>

export const CreateUrlImportJobRequestSchema = Type.Object(
  {
    title: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'A title for the design.',
      examples: ['My Awesome Design'],
    }),
    url: Type.String({
      minLength: 1,
      maxLength: 2048,
      description:
        'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
    }),
    mime_type: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 100,
        description:
          'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
        examples: ['application/vnd.apple.keynote'],
      }),
    ),
  },
  { ref: 'CreateUrlImportJobRequest' },
)

export type CreateUrlImportJobRequest = Static<typeof CreateUrlImportJobRequestSchema>

export const CreateUrlImportJobResponseSchema = Type.Object(
  { job: DesignImportJobSchema },
  { ref: 'CreateUrlImportJobResponse' },
)

export type CreateUrlImportJobResponse = Static<typeof CreateUrlImportJobResponseSchema>

export const GetUrlImportJobResponseSchema = Type.Object(
  { job: DesignImportJobSchema },
  { ref: 'GetUrlImportJobResponse' },
)

export type GetUrlImportJobResponse = Static<typeof GetUrlImportJobResponseSchema>

export const ImageSourceSchema = Type.Object(
  {
    asset_id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description:
        "The ID of an image asset in the user's Canva account.\n\nThe asset must be one of the following image types: `png`, `jpeg`, `gif`,\n`webp`, `heic`, `heif`, `avif`, `tiff`, `jp2`, `jpx`, `jpm`, or `jxr`. Video\nassets are not supported.",
      examples: ['Msd59349ff'],
    }),
  },
  { ref: 'ImageSource', description: 'The image to convert into a design.' },
)

export type ImageSource = Static<typeof ImageSourceSchema>

export const CreateImageToDesignImportJobRequestSchema = Type.Object(
  {
    image: ImageSourceSchema,
    title: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'A title for the created design. If not provided, Canva generates a title.',
        examples: ['My Image Design'],
      }),
    ),
  },
  { ref: 'CreateImageToDesignImportJobRequest' },
)

export type CreateImageToDesignImportJobRequest = Static<
  typeof CreateImageToDesignImportJobRequestSchema
>

export const ImageToDesignImportJobResultSchema = Type.Object(
  { design: DesignSummarySchema },
  { ref: 'ImageToDesignImportJobResult' },
)

export type ImageToDesignImportJobResult = Static<typeof ImageToDesignImportJobResultSchema>

export const ImageToDesignImportErrorCodeSchema = Type.Union(
  [
    Type.Literal('bad_input'),
    Type.Literal('moderation_error'),
    Type.Literal('quota_exceeded'),
    Type.Literal('design_creation_throttled'),
    Type.Literal('internal_error'),
  ],
  {
    ref: 'ImageToDesignImportErrorCode',
    description:
      'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
    examples: ['bad_input'],
  },
)

export type ImageToDesignImportErrorCode = Static<typeof ImageToDesignImportErrorCodeSchema>

export const ImageToDesignImportErrorSchema = Type.Object(
  {
    code: ImageToDesignImportErrorCodeSchema,
    message: Type.String({
      description: 'A human-readable description of what went wrong.',
      examples: ['The image could not be converted into a design.'],
    }),
  },
  {
    ref: 'ImageToDesignImportError',
    description: 'If the import job fails, this object provides details about the error.',
  },
)

export type ImageToDesignImportError = Static<typeof ImageToDesignImportErrorSchema>

export const ImageToDesignImportJobSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'The ID of the image-to-design import job.',
      examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
    }),
    status: DesignImportStatusSchema,
    result: Type.Optional(ImageToDesignImportJobResultSchema),
    error: Type.Optional(ImageToDesignImportErrorSchema),
  },
  {
    ref: 'ImageToDesignImportJob',
    description: 'The status and result of an image-to-design import job.',
  },
)

export type ImageToDesignImportJob = Static<typeof ImageToDesignImportJobSchema>

export const CreateImageToDesignImportJobResponseSchema = Type.Object(
  { job: ImageToDesignImportJobSchema },
  { ref: 'CreateImageToDesignImportJobResponse' },
)

export type CreateImageToDesignImportJobResponse = Static<
  typeof CreateImageToDesignImportJobResponseSchema
>

export const GetImageToDesignImportJobResponseSchema = Type.Object(
  { job: ImageToDesignImportJobSchema },
  { ref: 'GetImageToDesignImportJobResponse' },
)

export type GetImageToDesignImportJobResponse = Static<
  typeof GetImageToDesignImportJobResponseSchema
>

export const FeatureQuotaExceededErrorSchema = Type.Intersect(
  [
    ErrorSchema,
    Type.Object({
      upsell_url: Type.String({
        description: 'URL to redirect users to upgrade their Canva account and reset their quota.',
      }),
    }),
  ],
  { ref: 'FeatureQuotaExceededError', description: 'Feature quota exceeded' },
)

export type FeatureQuotaExceededError = Static<typeof FeatureQuotaExceededErrorSchema>

export const OauthErrorSchema = Type.Object(
  {
    error: ErrorCodeSchema,
    error_description: Type.String({
      description: 'A human-readable description of what went wrong.',
    }),
  },
  { ref: 'OauthError' },
)

export type OauthError = Static<typeof OauthErrorSchema>

export const ExportQualitySchema = Type.Optional(
  Type.Union([Type.Literal('regular'), Type.Literal('pro')], {
    ref: 'ExportQuality',
    description: 'Specifies the export quality of the design.',
    default: 'regular',
  }),
)

export type ExportQuality = Static<typeof ExportQualitySchema>

export const ExportPageSizeSchema = Type.Optional(
  Type.Union(
    [Type.Literal('a4'), Type.Literal('a3'), Type.Literal('letter'), Type.Literal('legal')],
    {
      ref: 'ExportPageSize',
      description:
        'The paper size of the export PDF file. The `size` attribute is only supported for Documents (Canva Docs).',
      examples: ['a4'],
      default: 'a4',
    },
  ),
)

export type ExportPageSize = Static<typeof ExportPageSizeSchema>

export const PdfExportFormatSchema = Type.Object(
  {
    type: Type.Literal('pdf'),
    export_quality: Type.Optional(ExportQualitySchema),
    size: Type.Optional(ExportPageSizeSchema),
    pages: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      }),
    ),
  },
  {
    ref: 'PdfExportFormat',
    description: 'Export the design as a PDF. Providing a paper size is optional.',
  },
)

export type PdfExportFormat = Static<typeof PdfExportFormatSchema>

export const JpgExportFormatSchema = Type.Object(
  {
    type: Type.Literal('jpg'),
    export_quality: Type.Optional(ExportQualitySchema),
    quality: Type.Integer({
      minimum: 1,
      maximum: 100,
      description:
        'For the `jpg` type, the `quality` of the exported JPEG determines how compressed the exported file should be. A _low_ `quality` value will create a file with a smaller file size, but the resulting file will have pixelated artifacts when compared to a file created with a _high_ `quality` value.',
      examples: [80],
    }),
    height: Type.Optional(
      Type.Integer({
        minimum: 40,
        maximum: 25000,
        description:
          "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        examples: [400],
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        minimum: 40,
        maximum: 25000,
        description:
          "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        examples: [400],
      }),
    ),
    pages: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      }),
    ),
  },
  {
    ref: 'JpgExportFormat',
    description:
      "Export the design as a JPEG. Compression quality must be provided. Height or width (or both)\nmay be specified, otherwise the file will be exported at it's default size.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
  },
)

export type JpgExportFormat = Static<typeof JpgExportFormatSchema>

export const PngExportFormatSchema = Type.Object(
  {
    type: Type.Literal('png'),
    export_quality: Type.Optional(ExportQualitySchema),
    height: Type.Optional(
      Type.Integer({
        minimum: 40,
        maximum: 25000,
        description:
          "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        examples: [400],
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        minimum: 40,
        maximum: 25000,
        description:
          "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        examples: [400],
      }),
    ),
    lossless: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true` (default), the PNG is exported without compression.\n\nIf set to `false`, the PNG is compressed using a lossy compression algorithm.\n\nAVAILABILITY: Lossy PNG compression is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `false`, the export operation will fail.',
        default: true,
      }),
    ),
    transparent_background: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true`, the PNG is exported with a transparent background.\n\nAVAILABILITY: This option is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `true`, the export operation will fail.',
        default: false,
      }),
    ),
    as_single_image: Type.Optional(
      Type.Boolean({
        description:
          'When `true`, multi-page designs are merged into a single image.\nWhen `false` (default), each page is exported as a separate image.',
        default: false,
      }),
    ),
    pages: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      }),
    ),
  },
  {
    ref: 'PngExportFormat',
    description:
      "Export the design as a PNG. Height or width (or both) may be specified, otherwise\nthe file will be exported at it's default size. You may also specify whether to export the\nfile losslessly, and whether to export a multi-page design as a single image.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
  },
)

export type PngExportFormat = Static<typeof PngExportFormatSchema>

export const PptxExportFormatSchema = Type.Object(
  {
    type: Type.Literal('pptx'),
    pages: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      }),
    ),
  },
  { ref: 'PptxExportFormat', description: 'Export the design as a PPTX.' },
)

export type PptxExportFormat = Static<typeof PptxExportFormatSchema>

export const GifExportFormatSchema = Type.Object(
  {
    type: Type.Literal('gif'),
    export_quality: Type.Optional(ExportQualitySchema),
    height: Type.Optional(
      Type.Integer({
        minimum: 40,
        maximum: 25000,
        description:
          "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        examples: [400],
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        minimum: 40,
        maximum: 25000,
        description:
          "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        examples: [400],
      }),
    ),
    pages: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      }),
    ),
  },
  {
    ref: 'GifExportFormat',
    description:
      "Export the design as a GIF. Height or width (or both) may be specified, otherwise the file\nwill be exported at it's default size. Large designs will be scaled down, and aspect ratio\nwill always be maintained.",
  },
)

export type GifExportFormat = Static<typeof GifExportFormatSchema>

export const Mp4ExportQualitySchema = Type.Union(
  [
    Type.Literal('horizontal_480p'),
    Type.Literal('horizontal_720p'),
    Type.Literal('horizontal_1080p'),
    Type.Literal('horizontal_4k'),
    Type.Literal('vertical_480p'),
    Type.Literal('vertical_720p'),
    Type.Literal('vertical_1080p'),
    Type.Literal('vertical_4k'),
  ],
  {
    ref: 'Mp4ExportQuality',
    description:
      "The resolution of the exported video, as a target number of pixels. The resolution is one of\n`480p`, `720p`, `1080p` or `4k`.\n\nThe exported video always has the same aspect ratio as the design, which matches creating a\ndownload from the Canva editor. The resolution sets how many pixels to target, and the\ndesign's aspect ratio decides how they're split between width and height, so the\n`horizontal` and `vertical` values of a given resolution produce the same output:\n\n- A 2160x3840 portrait design exported as `horizontal_4k` is 2160x3840, not 3840x2160. The\n  orientation in the value's name doesn't rotate or crop the design.\n- A 1000x2000 design exported as `horizontal_720p` is 678x1357, the 1:2 size closest to the\n  921,600 pixels of 1280x720. Aspect ratios that don't match a standard video size aren't\n  rounded to one.\n- A square design exported as `horizontal_4k` or `vertical_4k` is 2880x2880, the square with\n  the same number of pixels as 3840x2160.",
  },
)

export type Mp4ExportQuality = Static<typeof Mp4ExportQualitySchema>

export const Mp4ExportFormatSchema = Type.Object(
  {
    type: Type.Literal('mp4'),
    export_quality: Type.Optional(ExportQualitySchema),
    quality: Mp4ExportQualitySchema,
    pages: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      }),
    ),
  },
  {
    ref: 'Mp4ExportFormat',
    description: 'Export the design as an MP4. You must specify the quality of the exported video.',
  },
)

export type Mp4ExportFormat = Static<typeof Mp4ExportFormatSchema>

export const HtmlBundleExportFormatSchema = Type.Object(
  {
    type: Type.Literal('html_bundle'),
    pages: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        minItems: 1,
        maxItems: 1,
        description:
          'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
        examples: [[1]],
      }),
    ),
  },
  {
    ref: 'HtmlBundleExportFormat',
    description:
      'Export the email design as an HTML bundle. An HTML bundle is a zip file that contains an HTML file and the associated assets.',
  },
)

export type HtmlBundleExportFormat = Static<typeof HtmlBundleExportFormatSchema>

export const HtmlStandaloneExportFormatSchema = Type.Object(
  {
    type: Type.Literal('html_standalone'),
    pages: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        minItems: 1,
        maxItems: 1,
        description:
          'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
        examples: [[1]],
      }),
    ),
  },
  {
    ref: 'HtmlStandaloneExportFormat',
    description: 'Export the email design as a standalone HTML file with hosted assets.',
  },
)

export type HtmlStandaloneExportFormat = Static<typeof HtmlStandaloneExportFormatSchema>

export const CsvExportFormatSchema = Type.Object(
  {
    type: Type.Literal('csv'),
    pages: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      }),
    ),
  },
  {
    ref: 'CsvExportFormat',
    description:
      'Export the design as a CSV file. CSV export is only available for designs that contain\ntabular data, such as Canva Sheets.',
  },
)

export type CsvExportFormat = Static<typeof CsvExportFormatSchema>

export const ExportFormatSchema = Type.Union(
  [
    Type.Intersect([PdfExportFormatSchema, Type.Object({ type: Type.Literal('pdf') })]),
    Type.Intersect([JpgExportFormatSchema, Type.Object({ type: Type.Literal('jpg') })]),
    Type.Intersect([PngExportFormatSchema, Type.Object({ type: Type.Literal('png') })]),
    Type.Intersect([PptxExportFormatSchema, Type.Object({ type: Type.Literal('pptx') })]),
    Type.Intersect([GifExportFormatSchema, Type.Object({ type: Type.Literal('gif') })]),
    Type.Intersect([Mp4ExportFormatSchema, Type.Object({ type: Type.Literal('mp4') })]),
    Type.Intersect([
      HtmlBundleExportFormatSchema,
      Type.Object({ type: Type.Literal('html_bundle') }),
    ]),
    Type.Intersect([
      HtmlStandaloneExportFormatSchema,
      Type.Object({ type: Type.Literal('html_standalone') }),
    ]),
    Type.Intersect([CsvExportFormatSchema, Type.Object({ type: Type.Literal('csv') })]),
  ],
  { ref: 'ExportFormat', description: 'Details about the desired export format.' },
)

export type ExportFormat = Static<typeof ExportFormatSchema>

export const CreateDesignExportJobRequestSchema = Type.Object(
  { design_id: Type.String({ description: 'The design ID.' }), format: ExportFormatSchema },
  {
    ref: 'CreateDesignExportJobRequest',
    description:
      'Body parameters for starting an export job for a design.\nIt must include a design ID, and one of the supported export formats.',
    examples: [{ design_id: 'DAVZr1z5464', format: { type: 'pdf', size: 'a4', pages: [2, 3, 4] } }],
  },
)

export type CreateDesignExportJobRequest = Static<typeof CreateDesignExportJobRequestSchema>

export const DesignExportStatusSchema = Type.Union(
  [Type.Literal('failed'), Type.Literal('in_progress'), Type.Literal('success')],
  {
    ref: 'DesignExportStatus',
    description:
      'The export status of the job. A newly created job will be `in_progress` and will eventually\nbecome `success` or `failed`.',
  },
)

export type DesignExportStatus = Static<typeof DesignExportStatusSchema>

export const ExportErrorCodeSchema = Type.Union(
  [
    Type.Literal('license_required'),
    Type.Literal('approval_required'),
    Type.Literal('internal_failure'),
  ],
  {
    ref: 'ExportErrorCode',
    description: 'If the export failed, this specifies the reason why it failed.',
  },
)

export type ExportErrorCode = Static<typeof ExportErrorCodeSchema>

export const ExportErrorSchema = Type.Object(
  {
    code: ExportErrorCodeSchema,
    message: Type.String({ description: 'A human-readable description of what went wrong.' }),
  },
  {
    ref: 'ExportError',
    description: 'If the export fails, this object provides details about the error.',
  },
)

export type ExportError = Static<typeof ExportErrorSchema>

export const ExportJobSchema = Type.Object(
  {
    id: Type.String({
      description: 'The export job ID.',
      examples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'],
    }),
    status: DesignExportStatusSchema,
    urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Download URL(s) for the completed export job. These URLs expire after 24 hours.\n\nDepending on the design type and export format, there is a download URL for each page in the design. The list is sorted by page order.',
        examples: [['https://export-download.canva.com/...']],
      }),
    ),
    error: Type.Optional(ExportErrorSchema),
  },
  { ref: 'ExportJob', description: 'The status of the export job.' },
)

export type ExportJob = Static<typeof ExportJobSchema>

export const CreateDesignExportJobResponseSchema = Type.Object(
  { job: ExportJobSchema },
  { ref: 'CreateDesignExportJobResponse' },
)

export type CreateDesignExportJobResponse = Static<typeof CreateDesignExportJobResponseSchema>

export const PrintPartnerExportDimensionsUnitsSchema = Type.Optional(
  Type.Union([Type.Literal('px'), Type.Literal('in'), Type.Literal('cm'), Type.Literal('mm')], {
    ref: 'PrintPartnerExportDimensionsUnits',
    description: 'The units of the dimensions. If no units are specified, pixels are used.',
    default: 'px',
  }),
)

export type PrintPartnerExportDimensionsUnits = Static<
  typeof PrintPartnerExportDimensionsUnitsSchema
>

export const PrintPartnerExportDimensionsSchema = Type.Object(
  {
    width: Type.Optional(
      Type.Number({
        minimum: 1,
        description:
          "The width of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      }),
    ),
    height: Type.Optional(
      Type.Number({
        minimum: 1,
        description:
          "The height of the exported image.  Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      }),
    ),
    units: Type.Optional(PrintPartnerExportDimensionsUnitsSchema),
  },
  {
    ref: 'PrintPartnerExportDimensions',
    description:
      'Dimensions of the export in the specified units. The design dimensions must be\nwithin a scale factor of 0.3 and 3 of the requested export dimensions.',
  },
)

export type PrintPartnerExportDimensions = Static<typeof PrintPartnerExportDimensionsSchema>

export const PrintPartnerPdfExportFormatSchema = Type.Object(
  {
    type: Type.Literal('pdf'),
    bleed: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 150000,
        description:
          'The size of the bleed that should be added to the design. The units of the bleed must be microns. This should match the bleed value used when creating the design with the [Create print partner design API](https://www.canva.dev/docs/apps/rest-apis/reference/print-partner/create-print-partner-design/). Use 0 for no bleed. If bleed is not specified, a default of 3000 microns is used.',
        default: 3000,
      }),
    ),
    crop_marks: Type.Optional(
      Type.Boolean({
        description: 'Whether crop marks should be added to the image.',
        default: false,
      }),
    ),
    cmyk: Type.Optional(
      Type.Boolean({
        description: 'Whether the PDF color space should be converted to CMYK.',
        default: false,
      }),
    ),
    pdfx: Type.Optional(
      Type.Boolean({
        description:
          'Whether the PDF standard should be updated to PDF/X, a printer friendly\nstandard.',
        default: false,
      }),
    ),
  },
  { ref: 'PrintPartnerPdfExportFormat', description: 'Export the design as a Print-quality PDF.' },
)

export type PrintPartnerPdfExportFormat = Static<typeof PrintPartnerPdfExportFormatSchema>

export const PrintPartnerJpgExportFormatSchema = Type.Object(
  { type: Type.Literal('jpg') },
  { ref: 'PrintPartnerJpgExportFormat', description: 'Export the design as a print-quality JPEG.' },
)

export type PrintPartnerJpgExportFormat = Static<typeof PrintPartnerJpgExportFormatSchema>

export const PrintPartnerPngExportFormatSchema = Type.Object(
  { type: Type.Literal('png') },
  { ref: 'PrintPartnerPngExportFormat', description: 'Export the design as a print-quality PNG.' },
)

export type PrintPartnerPngExportFormat = Static<typeof PrintPartnerPngExportFormatSchema>

export const PrintPartnerExportFormatSchema = Type.Union(
  [
    Type.Intersect([PrintPartnerPdfExportFormatSchema, Type.Object({ type: Type.Literal('pdf') })]),
    Type.Intersect([PrintPartnerJpgExportFormatSchema, Type.Object({ type: Type.Literal('jpg') })]),
    Type.Intersect([PrintPartnerPngExportFormatSchema, Type.Object({ type: Type.Literal('png') })]),
  ],
  { ref: 'PrintPartnerExportFormat', description: 'Details about the desired export format.' },
)

export type PrintPartnerExportFormat = Static<typeof PrintPartnerExportFormatSchema>

export const CreatePrintPartnerDesignExportJobRequestSchema = Type.Object(
  {
    design_id: Type.String({ description: 'The design ID.' }),
    dimensions: Type.Optional(PrintPartnerExportDimensionsSchema),
    format: PrintPartnerExportFormatSchema,
    pages: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        description:
          "To specify which pages to export in a multi-page design, provide the page\nnumbers as an array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      }),
    ),
  },
  {
    ref: 'CreatePrintPartnerDesignExportJobRequest',
    description:
      'Body parameters for starting a Print Partner export job for a design.\nIt must include a design ID. Canva Docs are not supported for export.',
    examples: [
      {
        design_id: 'DAVZr1z5464',
        format: { type: 'pdf' },
        pages: [2, 3, 4],
        dimensions: { width: 200, height: 300, units: 'px' },
      },
    ],
  },
)

export type CreatePrintPartnerDesignExportJobRequest = Static<
  typeof CreatePrintPartnerDesignExportJobRequestSchema
>

export const CreatePrintPartnerDesignExportJobResponseSchema = Type.Object(
  { job: ExportJobSchema },
  { ref: 'CreatePrintPartnerDesignExportJobResponse' },
)

export type CreatePrintPartnerDesignExportJobResponse = Static<
  typeof CreatePrintPartnerDesignExportJobResponseSchema
>

export const GetDesignExportJobResponseSchema = Type.Object(
  { job: ExportJobSchema },
  { ref: 'GetDesignExportJobResponse' },
)

export type GetDesignExportJobResponse = Static<typeof GetDesignExportJobResponseSchema>

export const ExportHeightSchema = Type.Integer({
  ref: 'ExportHeight',
  minimum: 40,
  maximum: 25000,
  description:
    "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  examples: [400],
})

export type ExportHeight = Static<typeof ExportHeightSchema>

export const ExportWidthSchema = Type.Integer({
  ref: 'ExportWidth',
  minimum: 40,
  maximum: 25000,
  description:
    "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  examples: [400],
})

export type ExportWidth = Static<typeof ExportWidthSchema>

export const FolderItemSortBySchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('created_ascending'),
      Type.Literal('created_descending'),
      Type.Literal('modified_ascending'),
      Type.Literal('modified_descending'),
      Type.Literal('title_ascending'),
      Type.Literal('title_descending'),
    ],
    { ref: 'FolderItemSortBy', default: 'modified_descending' },
  ),
)

export type FolderItemSortBy = Static<typeof FolderItemSortBySchema>

export const FolderItemTypeSchema = Type.Union(
  [
    Type.Literal('design'),
    Type.Literal('folder'),
    Type.Literal('image'),
    Type.Literal('brand_template'),
  ],
  { ref: 'FolderItemType' },
)

export type FolderItemType = Static<typeof FolderItemTypeSchema>

export const FolderItemPinStatusSchema = Type.Optional(
  Type.Union([Type.Literal('any'), Type.Literal('pinned')], {
    ref: 'FolderItemPinStatus',
    description: 'Filter folder items by their pinned status.',
    default: 'any',
  }),
)

export type FolderItemPinStatus = Static<typeof FolderItemPinStatusSchema>

export const FolderSchema = Type.Object(
  {
    id: Type.String({ description: 'The folder ID.', examples: ['FAF2lZtloor'] }),
    name: Type.String({ description: 'The folder name.', examples: ['My awesome holiday'] }),
    created_at: Type.Integer({
      description:
        'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      examples: [1377396000],
    }),
    updated_at: Type.Integer({
      description:
        'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      examples: [1692928800],
    }),
    thumbnail: Type.Optional(ThumbnailSchema),
  },
  { ref: 'Folder', description: 'The folder object, which contains metadata about the folder.' },
)

export type Folder = Static<typeof FolderSchema>

export const GetFolderResponseSchema = Type.Object(
  { folder: FolderSchema },
  { ref: 'GetFolderResponse', description: 'The folder ID.' },
)

export type GetFolderResponse = Static<typeof GetFolderResponseSchema>

export const CreateFolderRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'The name of the folder.',
      examples: ['My awesome holiday'],
    }),
    parent_folder_id: Type.String({
      minLength: 1,
      maxLength: 50,
      description:
        "The folder ID of the parent folder. To create a new folder at the top level of a user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.\nTo create it in their Uploads folder, use `uploads`.",
      examples: ['FAF2lZtloor'],
    }),
  },
  { ref: 'CreateFolderRequest', description: 'Body parameters for creating a new folder.' },
)

export type CreateFolderRequest = Static<typeof CreateFolderRequestSchema>

export const CreateFolderResponseSchema = Type.Object(
  { folder: Type.Optional(FolderSchema) },
  { ref: 'CreateFolderResponse', description: 'Details about the new folder.' },
)

export type CreateFolderResponse = Static<typeof CreateFolderResponseSchema>

export const UpdateFolderRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'The folder name, as shown in the Canva UI.',
      examples: ['My awesome holiday'],
    }),
  },
  { ref: 'UpdateFolderRequest', description: "Body parameters for updating the folder's details." },
)

export type UpdateFolderRequest = Static<typeof UpdateFolderRequestSchema>

export const UpdateFolderResponseSchema = Type.Object(
  { folder: Type.Optional(FolderSchema) },
  { ref: 'UpdateFolderResponse', description: 'Details about the updated folder.' },
)

export type UpdateFolderResponse = Static<typeof UpdateFolderResponseSchema>

export const FolderItemSchema = Type.Object(
  { type: Type.Literal('folder'), folder: FolderSchema },
  { ref: 'FolderItem', description: 'Details about the folder.' },
)

export type FolderItem = Static<typeof FolderItemSchema>

export const DesignItemSchema = Type.Object(
  { type: Type.Literal('design'), design: DesignSummarySchema },
  { ref: 'DesignItem', description: 'Details about the design.' },
)

export type DesignItem = Static<typeof DesignItemSchema>

export const ImageItemSchema = Type.Object(
  { type: Type.Literal('image'), image: AssetSummarySchema },
  { ref: 'ImageItem', description: 'Details about the image asset.' },
)

export type ImageItem = Static<typeof ImageItemSchema>

export const BrandTemplateItemSchema = Type.Object(
  { type: Type.Literal('brand_template'), brand_template: BrandTemplateSummarySchema },
  { ref: 'BrandTemplateItem', description: 'Details about the brand template.' },
)

export type BrandTemplateItem = Static<typeof BrandTemplateItemSchema>

export const FolderItemSummarySchema = Type.Union(
  [
    Type.Intersect([FolderItemSchema, Type.Object({ type: Type.Literal('folder') })]),
    Type.Intersect([DesignItemSchema, Type.Object({ type: Type.Literal('design') })]),
    Type.Intersect([ImageItemSchema, Type.Object({ type: Type.Literal('image') })]),
    Type.Intersect([
      BrandTemplateItemSchema,
      Type.Object({ type: Type.Literal('brand_template') }),
    ]),
  ],
  { ref: 'FolderItemSummary', description: 'Details about the folder item.' },
)

export type FolderItemSummary = Static<typeof FolderItemSummarySchema>

export const ListFolderItemsResponseSchema = Type.Object(
  {
    items: Type.Array(FolderItemSummarySchema, { description: 'An array of items in the folder.' }),
    continuation: Type.Optional(
      Type.String({
        description:
          'If the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      }),
    ),
  },
  {
    ref: 'ListFolderItemsResponse',
    description:
      'A list of the items in a folder.\nIf the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
  },
)

export type ListFolderItemsResponse = Static<typeof ListFolderItemsResponseSchema>

export const MoveFolderItemRequestSchema = Type.Object(
  {
    to_folder_id: Type.String({
      minLength: 1,
      maxLength: 50,
      description:
        "The ID of the folder you want to move the item to (the destination folder).\nIf you want to move the item to the top level of a Canva user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.",
      examples: ['FAF2lZtloor'],
    }),
    item_id: Type.String({
      minLength: 1,
      maxLength: 50,
      description:
        'The ID of the item you want to move. Currently, video assets are not supported.',
      examples: ['Msd59349ff'],
    }),
  },
  { ref: 'MoveFolderItemRequest', description: 'Body parameters for moving the folder.' },
)

export type MoveFolderItemRequest = Static<typeof MoveFolderItemRequestSchema>

export const FolderSummarySchema = Type.Object(
  {
    id: Type.String({ description: 'The folder ID.', examples: ['FAF2lZtloor'] }),
    title: Type.Optional(
      Type.String({
        description:
          'The folder name, as shown in the Canva UI. This property is deprecated, so you should\nuse the `name` property instead.',
        examples: ['My awesome holiday'],
        deprecated: true,
      }),
    ),
    name: Type.String({
      description: 'The folder name, as shown in the Canva UI.',
      examples: ['My awesome holiday'],
    }),
    created_at: Type.Integer({
      description:
        'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      examples: [1377396000],
    }),
    updated_at: Type.Integer({
      description:
        'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      examples: [1692928800],
    }),
    url: Type.Optional(
      Type.String({
        description: 'The folder URL.',
        examples: ['https://www.canva.com/folder/FAF2lZtloor'],
      }),
    ),
  },
  {
    ref: 'FolderSummary',
    description:
      'This object contains some folder metadata. You can retrieve additional metadata\nusing the folder ID and the `/v1/folders/{folderId}` endpoint.',
  },
)

export type FolderSummary = Static<typeof FolderSummarySchema>

export const GroupSchema = Type.Object(
  {
    id: Type.String({
      description: 'The ID of the group with permissions to access the design.',
      examples: ['dl9n9SoWoExMsw6Ri1iTg'],
    }),
    display_name: Type.Optional(
      Type.String({ description: 'The display name of the group.', examples: ['Sales team'] }),
    ),
    external: Type.Boolean({
      description:
        "Is the user making the API call (the authenticated user) and the Canva Group\nfrom different Canva Teams?\n\n- When `true`, the user and the group aren't in the same Canva Team.\n- When `false`, the user and the group are in the same Canva Team.",
    }),
  },
  {
    ref: 'Group',
    description:
      "Metadata for the Canva Group, consisting of the Group ID,\ndisplay name, and whether it's an external Canva Group.",
  },
)

export type Group = Static<typeof GroupSchema>

export const ImageGenerationAspectRatioSchema = Type.Union(
  [
    Type.Literal('square'),
    Type.Literal('landscape'),
    Type.Literal('portrait'),
    Type.Literal('landscape_3_2'),
    Type.Literal('portrait_2_3'),
    Type.Literal('portrait_4_5'),
    Type.Literal('landscape_4_3'),
    Type.Literal('portrait_3_4'),
    Type.Literal('landscape_5_4'),
    Type.Literal('landscape_2_1'),
    Type.Literal('portrait_1_2'),
  ],
  {
    ref: 'ImageGenerationAspectRatio',
    description:
      "The aspect ratio of the generated image. Every aspect ratio is supported by every model\nyou can select with `model`, so the choice of model never limits the aspect ratios you\ncan use. The pixel dimensions of the output depend on the model. The job result reports\nthe actual `width` and `height`. If you omit the aspect ratio, Canva chooses one for the\nimage. Don't rely on a specific default: set the aspect ratio when the shape matters.",
  },
)

export type ImageGenerationAspectRatio = Static<typeof ImageGenerationAspectRatioSchema>

export const ImageGenerationModelSchema = Type.Union(
  [Type.Literal('craft_v1_2k'), Type.Literal('lucid_origin'), Type.Literal('z_image_turbo')],
  {
    ref: 'ImageGenerationModel',
    description:
      "The model to use for image generation. We recommend omitting this parameter: Canva\nthen selects the best available model for the request and falls back to another\nmodel if one is temporarily unavailable. Set it only if you need a specific model's\noutput. If the requested model can't serve the request, the job fails. Canva never\nuses a different model to serve the request.\n\nThe model strengths below are based on Canva's evaluations. Results vary by\nprompt, so test with your own prompts before pinning a model.",
  },
)

export type ImageGenerationModel = Static<typeof ImageGenerationModelSchema>

export const NoneImageGenerationAssetUploadSchema = Type.Object(
  { type: Type.Literal('none') },
  {
    ref: 'NoneImageGenerationAssetUpload',
    description: "Don't save the generated image. The result contains only its download URL.",
  },
)

export type NoneImageGenerationAssetUpload = Static<typeof NoneImageGenerationAssetUploadSchema>

export const UploadImageGenerationAssetUploadSchema = Type.Object(
  {
    type: Type.Literal('upload'),
    asset_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          "A name for the image asset. Canva doesn't localize this value, so provide a name in\nthe user's language. If omitted, Canva generates a name for the asset.",
        examples: ['Red apple on a wooden table'],
      }),
    ),
  },
  {
    ref: 'UploadImageGenerationAssetUpload',
    description:
      "Save the generated image as an image asset in the user's Canva account. The asset appears\nin the user's Uploads, and the generated image in the result includes the `asset`\nalongside its download `url`.",
  },
)

export type UploadImageGenerationAssetUpload = Static<typeof UploadImageGenerationAssetUploadSchema>

export const ImageGenerationAssetUploadSchema = Type.Union(
  [
    Type.Intersect([
      NoneImageGenerationAssetUploadSchema,
      Type.Object({ type: Type.Literal('none') }),
    ]),
    Type.Intersect([
      UploadImageGenerationAssetUploadSchema,
      Type.Object({ type: Type.Literal('upload') }),
    ]),
  ],
  {
    ref: 'ImageGenerationAssetUpload',
    description:
      "Whether to save the generated image as an image asset in the user's Canva account.\nOmitting `asset_upload` (or using `type: none`) returns only a download URL.\n\nSaving the asset (`type: upload`) requires a user access token.",
  },
)

export type ImageGenerationAssetUpload = Static<typeof ImageGenerationAssetUploadSchema>

export const CreateImageGenerationJobRequestSchema = Type.Object(
  {
    prompt: Type.String({
      minLength: 1,
      maxLength: 10000,
      description: 'A plain-text description of the image to generate.',
    }),
    aspect_ratio: Type.Optional(ImageGenerationAspectRatioSchema),
    model: Type.Optional(ImageGenerationModelSchema),
    idempotency_key: Type.String({
      format: 'uuid',
      description:
        'A key to make create requests idempotent. Retrying with the same key returns the\noriginal job without creating a duplicate, even if the other request parameters\ndiffer. Keys are held for 24 hours from job creation.',
      examples: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
    asset_upload: Type.Optional(ImageGenerationAssetUploadSchema),
  },
  { ref: 'CreateImageGenerationJobRequest' },
)

export type CreateImageGenerationJobRequest = Static<typeof CreateImageGenerationJobRequestSchema>

export const ImageGenerationJobStatusSchema = Type.Union(
  [Type.Literal('failed'), Type.Literal('in_progress'), Type.Literal('success')],
  {
    ref: 'ImageGenerationJobStatus',
    description:
      "The status of the image generation job. A newly created job will be `in_progress` and\nwill eventually become `success` or `failed`. If the status is `success`, the job's\n`result` is present.",
  },
)

export type ImageGenerationJobStatus = Static<typeof ImageGenerationJobStatusSchema>

export const GeneratedImageSchema = Type.Object(
  {
    url: Type.String({
      description:
        'A download URL for the generated image. The download URL is only valid for 24\nhours.',
    }),
    asset: Type.Optional(AssetSummarySchema),
    width: Type.Integer({
      description: 'The width of the generated image in pixels.',
      examples: [1024],
    }),
    height: Type.Integer({
      description: 'The height of the generated image in pixels.',
      examples: [1024],
    }),
  },
  { ref: 'GeneratedImage', description: 'A generated image.' },
)

export type GeneratedImage = Static<typeof GeneratedImageSchema>

export const ImageGenerationJobResultSchema = Type.Object(
  { image: GeneratedImageSchema },
  {
    ref: 'ImageGenerationJobResult',
    description: 'Result of the image generation job. Only present if job status is `success`.',
  },
)

export type ImageGenerationJobResult = Static<typeof ImageGenerationJobResultSchema>

export const ImageGenerationErrorCodeSchema = Type.Union(
  [
    Type.Literal('unsafe_input'),
    Type.Literal('timeout'),
    Type.Literal('model_not_available'),
    Type.Literal('model_retired'),
    Type.Literal('internal_error'),
  ],
  {
    ref: 'ImageGenerationErrorCode',
    description: 'Error code indicating what went wrong with the image generation.',
  },
)

export type ImageGenerationErrorCode = Static<typeof ImageGenerationErrorCodeSchema>

export const ImageGenerationErrorSchema = Type.Object(
  {
    code: ImageGenerationErrorCodeSchema,
    message: Type.String({ description: 'A human-readable description of what went wrong.' }),
  },
  {
    ref: 'ImageGenerationError',
    description:
      'If the image generation job fails, this object provides details about the error. Only present if status is `failed`.',
  },
)

export type ImageGenerationError = Static<typeof ImageGenerationErrorSchema>

export const ImageGenerationJobSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'The image generation job ID.',
    }),
    status: ImageGenerationJobStatusSchema,
    result: Type.Optional(ImageGenerationJobResultSchema),
    error: Type.Optional(ImageGenerationErrorSchema),
  },
  {
    ref: 'ImageGenerationJob',
    description:
      "Details about the image generation job. If the job status is `success`, the job's\n`result` is present.",
  },
)

export type ImageGenerationJob = Static<typeof ImageGenerationJobSchema>

export const ImageGenerationModelExpirySchema = Type.Object(
  {
    model: ImageGenerationModelSchema,
    expires_at: Type.Integer({
      description:
        'When the model stops being available, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      examples: [1798761600],
    }),
  },
  {
    ref: 'ImageGenerationModelExpiry',
    description:
      "Notice that the `model` requested is scheduled for retirement. Only present when the\nrequest pins a model that has an expiry time. From the expiry time, new jobs that pin the\nmodel fail with the `model_retired` error code and don't include this notice. Canva doesn't\nguarantee a minimum notice period, so handle this notice as soon as it appears: switch to a\ndifferent model, or omit `model` to let Canva select one.",
  },
)

export type ImageGenerationModelExpiry = Static<typeof ImageGenerationModelExpirySchema>

export const CreateImageGenerationJobResponseSchema = Type.Object(
  { job: ImageGenerationJobSchema, model_expiry: Type.Optional(ImageGenerationModelExpirySchema) },
  { ref: 'CreateImageGenerationJobResponse' },
)

export type CreateImageGenerationJobResponse = Static<typeof CreateImageGenerationJobResponseSchema>

export const GetImageGenerationJobResponseSchema = Type.Object(
  { job: ImageGenerationJobSchema },
  { ref: 'GetImageGenerationJobResponse' },
)

export type GetImageGenerationJobResponse = Static<typeof GetImageGenerationJobResponseSchema>

export const BackgroundRemovalImageTransformationSchema = Type.Object(
  {
    type: Type.Literal('background_removal', {
      description:
        'The type of transformation to apply. Currently, the only supported value is\n`background_removal`.',
      examples: ['background_removal'],
    }),
  },
  {
    ref: 'BackgroundRemovalImageTransformation',
    description:
      'Removes the background from an image, keeping the foreground subject. The resulting\nimage has a transparent background. This transformation takes no parameters.\n\nThe output image is limited to a maximum of 25 megapixels. If the source image is\nlarger, the output image is scaled down to stay within this limit.\n\nRequires the user to have the `background_removal` capability. To check this before\ncreating a job, use the\n[Get user capabilities API](https://www.canva.dev/docs/apps/rest-apis/reference/users/get-user-capabilities/).',
  },
)

export type BackgroundRemovalImageTransformation = Static<
  typeof BackgroundRemovalImageTransformationSchema
>

export const ImageTransformationTypeSchema = Type.Union(
  [
    Type.Intersect([
      BackgroundRemovalImageTransformationSchema,
      Type.Object({ type: Type.Literal('background_removal') }),
    ]),
  ],
  {
    ref: 'ImageTransformationType',
    description:
      'A transformation to apply to the image asset. Each transformation type is identified\nby its `type` value and declares its own parameters; `background_removal` takes no\nparameters.',
  },
)

export type ImageTransformationType = Static<typeof ImageTransformationTypeSchema>

export const CreateImageTransformationJobRequestSchema = Type.Object(
  {
    asset_id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description:
        "The ID of the source asset to transform. The asset must be an image asset;\nreferencing any other asset type (such as a video) fails with an\n`unsupported_content_type` error.\n\nThe asset must also have finished uploading. An asset that is still uploading has no\nimage to transform yet and fails with an `asset_not_ready` error. If you've just\ncreated the asset, poll its upload job — for example with the\n[Get asset upload job](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-asset-upload-job/)\nendpoint — until it returns a `success` status before starting a transformation.",
      examples: ['Msd59349ff'],
    }),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          "A name for the new image asset that the job produces. Canva doesn't localize this\nvalue, so provide a name in the user's language. When omitted, the new asset inherits\nthe name of the source asset.",
        examples: ['My Awesome Upload with the background removed'],
      }),
    ),
    transformations: Type.Array(ImageTransformationTypeSchema, {
      minItems: 1,
      maxItems: 20,
      description:
        "The transformations to apply, in order. Must contain at least one transformation.\nEach transformation is stacked on the result of the previous one. The job's result\nis a single new image asset with all of the transformations applied; intermediate\nresults are not returned.",
    }),
    idempotency_key: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "A key that makes the request idempotent. If you retry a request with the same key,\nthe API returns the original job instead of starting a new transformation, even if\nthe other request parameters differ. Canva keeps each key for 24 hours after the job\nis created. If you don't specify a key, each request starts a new job.",
        examples: ['550e8400-e29b-41d4-a716-446655440000'],
      }),
    ),
  },
  { ref: 'CreateImageTransformationJobRequest' },
)

export type CreateImageTransformationJobRequest = Static<
  typeof CreateImageTransformationJobRequestSchema
>

export const ImageTransformationJobStatusSchema = Type.Union(
  [Type.Literal('failed'), Type.Literal('in_progress'), Type.Literal('success')],
  {
    ref: 'ImageTransformationJobStatus',
    description:
      "The status of the image transformation job. A newly created job will be `in_progress`\nand will eventually become `success` or `failed`. A job may also complete\nimmediately, returning `success` or `failed` from job creation. If the status is\n`success`, the job's `result` is present.",
  },
)

export type ImageTransformationJobStatus = Static<typeof ImageTransformationJobStatusSchema>

export const ImageTransformationJobResultSchema = Type.Object(
  {
    asset: AssetSchema,
    url: Type.Optional(
      Type.String({
        description:
          "A URL for retrieving the transformed image at full resolution.\nThis URL is temporary and includes a query string that's required for retrieving the\nimage. To get a new URL, call the\n[Get image transformation job](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/)\nAPI again.\n\nOnly present if the user is allowed to access the transformed image at full\nresolution. For example, it's omitted if the source asset contains premium content\nthat the user doesn't have a license for.",
        examples: ['https://media-private.canva.com/Vczz9/zF9vzVtdADc/1/p.png?<query-string>'],
      }),
    ),
  },
  {
    ref: 'ImageTransformationJobResult',
    description:
      'Result of the image transformation job. Only present if the job status is `success`.',
  },
)

export type ImageTransformationJobResult = Static<typeof ImageTransformationJobResultSchema>

export const ImageTransformationErrorCodeSchema = Type.Union(
  [
    Type.Literal('no_foreground_found'),
    Type.Literal('quota_exceeded'),
    Type.Literal('internal_error'),
  ],
  {
    ref: 'ImageTransformationErrorCode',
    description: 'Error code indicating what went wrong with the image transformation.',
  },
)

export type ImageTransformationErrorCode = Static<typeof ImageTransformationErrorCodeSchema>

export const ImageTransformationErrorSchema = Type.Object(
  {
    code: ImageTransformationErrorCodeSchema,
    message: Type.String({ description: 'A human-readable description of what went wrong.' }),
  },
  {
    ref: 'ImageTransformationError',
    description:
      'If the image transformation job fails, this object provides details about the error.\nOnly present if the job status is `failed`.',
  },
)

export type ImageTransformationError = Static<typeof ImageTransformationErrorSchema>

export const ImageTransformationJobSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9_-]{1,50}$',
        description:
          'The image transformation job ID. Only present if the job status is `in_progress`.\nA job that completes immediately returns its `result` or `error` directly and has\nno ID to poll.',
      }),
    ),
    status: ImageTransformationJobStatusSchema,
    result: Type.Optional(ImageTransformationJobResultSchema),
    error: Type.Optional(ImageTransformationErrorSchema),
  },
  {
    ref: 'ImageTransformationJob',
    description:
      "Details about the image transformation job. If the job status is `success`, the job's\n`result` is present.",
  },
)

export type ImageTransformationJob = Static<typeof ImageTransformationJobSchema>

export const CreateImageTransformationJobResponseSchema = Type.Object(
  { job: ImageTransformationJobSchema },
  { ref: 'CreateImageTransformationJobResponse' },
)

export type CreateImageTransformationJobResponse = Static<
  typeof CreateImageTransformationJobResponseSchema
>

export const GetImageTransformationJobResponseSchema = Type.Object(
  { job: ImageTransformationJobSchema },
  { ref: 'GetImageTransformationJobResponse' },
)

export type GetImageTransformationJobResponse = Static<
  typeof GetImageTransformationJobResponseSchema
>

export const JsonWebKeySetSchema = Type.Object(
  {
    keys: Type.Array(JsonWebKeySchema, {
      description: 'An array of JSON Web Key values. The order of keys has no meaning.',
    }),
  },
  { ref: 'JsonWebKeySet' },
)

export type JsonWebKeySet = Static<typeof JsonWebKeySetSchema>

export const DesignMergeSourceForInsertPagesOperationSchema = Type.Object(
  {
    type: Type.Literal('design', {
      description: 'The type of source to insert pages from.',
      examples: ['design'],
    }),
    design_id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'The ID of the source design.',
      examples: ['DAFVztcvd9z'],
    }),
    page_numbers: Type.Optional(
      Type.Array(Type.Integer({ minimum: 1 }), {
        minItems: 1,
        description:
          'One-based page numbers to insert from the source design. If omitted, all pages from the design are inserted.',
        examples: [[1, 2]],
      }),
    ),
  },
  {
    ref: 'DesignMergeSourceForInsertPagesOperation',
    description: 'A design source from which pages are inserted.',
  },
)

export type DesignMergeSourceForInsertPagesOperation = Static<
  typeof DesignMergeSourceForInsertPagesOperationSchema
>

export const MergeSourceForInsertPagesOperationSchema = Type.Union(
  [
    Type.Intersect([
      DesignMergeSourceForInsertPagesOperationSchema,
      Type.Object({ type: Type.Literal('design') }),
    ]),
  ],
  { ref: 'MergeSourceForInsertPagesOperation' },
)

export type MergeSourceForInsertPagesOperation = Static<
  typeof MergeSourceForInsertPagesOperationSchema
>

export const InsertPagesDesignMergeOperationSchema = Type.Object(
  {
    type: Type.Literal('insert_pages', {
      description: 'The type of merge operation.',
      examples: ['insert_pages'],
    }),
    source: MergeSourceForInsertPagesOperationSchema,
    after_page_number: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Insert after this one-based page number in the evolving target layout. Use 0 to insert at the beginning, and the default is inserting at the end (append).\n',
        examples: [2],
      }),
    ),
  },
  {
    ref: 'InsertPagesDesignMergeOperation',
    description: 'Inserts pages from a source design into the target design.',
  },
)

export type InsertPagesDesignMergeOperation = Static<typeof InsertPagesDesignMergeOperationSchema>

export const MovePagesDesignMergeOperationSchema = Type.Object(
  {
    type: Type.Literal('move_pages', {
      description: 'The type of merge operation.',
      examples: ['move_pages'],
    }),
    from_page_numbers: Type.Array(Type.Integer({ minimum: 1 }), {
      minItems: 1,
      description:
        'One-based number of the pages to move (evaluated at the time this operation runs). Pages are moved in order.',
      examples: [[1, 3]],
    }),
    to_after_page_number: Type.Integer({
      minimum: 0,
      description:
        'Destination position: insert the moved pages after this one-based page number. Use 0 to move to the beginning.\n',
      examples: [2],
    }),
  },
  {
    ref: 'MovePagesDesignMergeOperation',
    description: 'Moves pages within the target design to a new position.',
  },
)

export type MovePagesDesignMergeOperation = Static<typeof MovePagesDesignMergeOperationSchema>

export const DeletePagesDesignMergeOperationSchema = Type.Object(
  {
    type: Type.Literal('delete_pages', {
      description: 'The type of merge operation.',
      examples: ['delete_pages'],
    }),
    page_numbers: Type.Array(Type.Integer({ minimum: 1 }), {
      minItems: 1,
      description:
        'One-based numbers of the pages to delete (evaluated at the time this operation runs). Pages are deleted in reverse order to maintain page numbers.',
      examples: [[2, 4]],
    }),
  },
  { ref: 'DeletePagesDesignMergeOperation', description: 'Deletes pages from the target design.' },
)

export type DeletePagesDesignMergeOperation = Static<typeof DeletePagesDesignMergeOperationSchema>

export const DesignMergeOperationSchema = Type.Union(
  [
    Type.Intersect([
      InsertPagesDesignMergeOperationSchema,
      Type.Object({ type: Type.Literal('insert_pages') }),
    ]),
    Type.Intersect([
      MovePagesDesignMergeOperationSchema,
      Type.Object({ type: Type.Literal('move_pages') }),
    ]),
    Type.Intersect([
      DeletePagesDesignMergeOperationSchema,
      Type.Object({ type: Type.Literal('delete_pages') }),
    ]),
  ],
  { ref: 'DesignMergeOperation' },
)

export type DesignMergeOperation = Static<typeof DesignMergeOperationSchema>

export const NewDesignCreateDesignMergeJobRequestSchema = Type.Object(
  {
    type: Type.Literal('create_new_design', {
      description: 'The type of merge job to create.',
      examples: ['create_new_design'],
    }),
    operations: Type.Array(DesignMergeOperationSchema, {
      minItems: 1,
      maxItems: 500,
      description: 'For this job type, only insert operations are supported.',
    }),
    title: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'Title for the new design.',
      examples: ['My merged design'],
    }),
  },
  {
    ref: 'NewDesignCreateDesignMergeJobRequest',
    description: 'Creates a new design by inserting pages from other designs.',
  },
)

export type NewDesignCreateDesignMergeJobRequest = Static<
  typeof NewDesignCreateDesignMergeJobRequestSchema
>

export const ModifyDesignCreateDesignMergeJobRequestSchema = Type.Object(
  {
    type: Type.Literal('modify_existing_design', {
      description: 'The type of merge job to create.',
      examples: ['modify_existing_design'],
    }),
    design_id: Type.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      description: 'The ID of the design to modify.',
      examples: ['DAFVztcvd9z'],
    }),
    operations: Type.Array(DesignMergeOperationSchema, {
      minItems: 1,
      maxItems: 500,
      description: 'Supports insert, move, and delete operations.',
    }),
    title: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'Optional new title for the design.',
        examples: ['My updated design'],
      }),
    ),
  },
  {
    ref: 'ModifyDesignCreateDesignMergeJobRequest',
    description: 'Modifies an existing design by inserting, moving, or deleting pages.',
  },
)

export type ModifyDesignCreateDesignMergeJobRequest = Static<
  typeof ModifyDesignCreateDesignMergeJobRequestSchema
>

export const CreateDesignMergeJobRequestSchema = Type.Union(
  [
    Type.Intersect([
      NewDesignCreateDesignMergeJobRequestSchema,
      Type.Object({ type: Type.Literal('create_new_design') }),
    ]),
    Type.Intersect([
      ModifyDesignCreateDesignMergeJobRequestSchema,
      Type.Object({ type: Type.Literal('modify_existing_design') }),
    ]),
  ],
  { ref: 'CreateDesignMergeJobRequest' },
)

export type CreateDesignMergeJobRequest = Static<typeof CreateDesignMergeJobRequestSchema>

export const DesignMergeJobStatusSchema = Type.Union(
  [Type.Literal('in_progress'), Type.Literal('success'), Type.Literal('failed')],
  { ref: 'DesignMergeJobStatus' },
)

export type DesignMergeJobStatus = Static<typeof DesignMergeJobStatusSchema>

export const DesignMergeJobResultSchema = Type.Object(
  { design: DesignSummarySchema },
  { ref: 'DesignMergeJobResult' },
)

export type DesignMergeJobResult = Static<typeof DesignMergeJobResultSchema>

export const DesignMergeErrorCodeSchema = Type.Union(
  [
    Type.Literal('thumbnail_generation_error'),
    Type.Literal('merge_error'),
    Type.Literal('create_design_error'),
    Type.Literal('modify_design_error'),
  ],
  { ref: 'DesignMergeErrorCode' },
)

export type DesignMergeErrorCode = Static<typeof DesignMergeErrorCodeSchema>

export const DesignMergeErrorSchema = Type.Object(
  {
    code: DesignMergeErrorCodeSchema,
    message: Type.String({
      description: 'A human-readable description of what went wrong.',
      examples: ['The merge job failed due to an internal error.'],
    }),
  },
  {
    ref: 'DesignMergeError',
    description: 'If the merge job fails, this object provides details about the error.',
  },
)

export type DesignMergeError = Static<typeof DesignMergeErrorSchema>

export const DesignMergeJobSchema = Type.Object(
  {
    id: Type.String({
      description: 'The ID of the design merge job.',
      examples: ['a7by3wd-abc123'],
    }),
    status: DesignMergeJobStatusSchema,
    result: Type.Optional(DesignMergeJobResultSchema),
    error: Type.Optional(DesignMergeErrorSchema),
  },
  { ref: 'DesignMergeJob', description: 'The details of a design merge job.' },
)

export type DesignMergeJob = Static<typeof DesignMergeJobSchema>

export const CreateDesignMergeJobResponseSchema = Type.Object(
  { job: DesignMergeJobSchema },
  { ref: 'CreateDesignMergeJobResponse' },
)

export type CreateDesignMergeJobResponse = Static<typeof CreateDesignMergeJobResponseSchema>

export const GetDesignMergeJobResponseSchema = Type.Object(
  { job: DesignMergeJobSchema },
  { ref: 'GetDesignMergeJobResponse' },
)

export type GetDesignMergeJobResponse = Static<typeof GetDesignMergeJobResponseSchema>

export const ExchangeAuthCodeRequestSchema = Type.Object(
  {
    grant_type: Type.Literal('authorization_code', {
      description: 'For exchanging an authorization code for an access token.',
      examples: ['authorization_code'],
    }),
    code_verifier: Type.String({
      description:
        'The `code_verifier` value that you generated when creating the user authorization URL.',
      examples: ['i541qdcfkb4htnork0w92lnu43en99ls5a48ittv6udqgiflqon8vusojojakbq4'],
    }),
    code: Type.String({
      description: 'The authorization code you received after the user authorized the app.',
      examples: [
        'kp8nnroja7qnx00.opyc1p76rcbyflsxbycjqfp3ub8vzsvltpzwafy9q5l45dn5fxzhe7i7a6mg1i2t8jpsa6sebdeumkzzhicskabgevrxsssec4dvjwfvhq4gs3ugghguar0voiqpfb7axsapiojoter8v3w2s5s3st84jpv2l06h667iw241xngy9c8=vu1tnjp7sz',
      ],
    }),
    client_id: Type.Optional(
      Type.String({
        description:
          "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        examples: ['OC-FAB12-AbCdEf'],
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description:
          "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        examples: ['cnvcaAbcdefg12345_hijklm6789'],
      }),
    ),
    redirect_uri: Type.Optional(
      Type.String({
        description:
          'Only required if a redirect URL was supplied when you [created the user authorization URL](https://www.canva.dev/docs/apps/rest-apis/authentication/#create-the-authorization-url).\n\nMust be one of those already specified by the client. If not supplied, the first redirect_uri defined for the client will be used by default.\n',
        examples: ['https://example.com/process-auth'],
      }),
    ),
  },
  { ref: 'ExchangeAuthCodeRequest' },
)

export type ExchangeAuthCodeRequest = Static<typeof ExchangeAuthCodeRequestSchema>

export const ExchangeRefreshTokenRequestSchema = Type.Object(
  {
    grant_type: Type.Literal('refresh_token', {
      description: 'For generating an access token using a refresh token.',
      examples: ['refresh_token'],
    }),
    client_id: Type.Optional(
      Type.String({
        description:
          "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        examples: ['OC-FAB12-AbCdEf'],
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description:
          "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        examples: ['cnvcaAbcdefg12345_hijklm6789'],
      }),
    ),
    refresh_token: Type.String({
      description:
        'The refresh token to be exchanged. You can copy this value from the successful response received when generating an access token.',
      examples: [
        'JABix5nolsk9k8n2r0f8nq1gw4zjo40ht6sb4i573wgdzmkwdmiy6muh897hp0bxyab276wtgqkvtob2mg9aidt5d6rcltcbcgs101',
      ],
    }),
    scope: Type.Optional(
      Type.String({
        description:
          'Optional scope value when refreshing an access token. Separate multiple [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) with a single space between each scope.\n\nThe requested scope cannot include any permissions not already granted, so this parameter allows you to limit the scope when refreshing a token. If omitted, the scope for the token remains unchanged.\n',
        examples: ['design:meta:read'],
      }),
    ),
  },
  { ref: 'ExchangeRefreshTokenRequest' },
)

export type ExchangeRefreshTokenRequest = Static<typeof ExchangeRefreshTokenRequestSchema>

export const ExchangeClientCredentialsRequestSchema = Type.Object(
  {
    grant_type: Type.Literal('client_credentials', {
      description:
        "For generating an access token using your app's client credentials. Only service apps can use this grant type.",
      examples: ['client_credentials'],
    }),
    client_id: Type.Optional(
      Type.String({
        description:
          "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        examples: ['OC-FAB12-AbCdEf'],
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description:
          "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        examples: ['cnvcaAbcdefg12345_hijklm6789'],
      }),
    ),
    scope: Type.Optional(
      Type.String({
        description:
          'Optional scope value when generating an access token using client credentials. Separate multiple [scopes for service apps](https://www.canva.dev/docs/apps/rest-apis/scopes/#scopes-for-service-apps) with a single space between each scope.\n\nThe requested scopes must be enabled for your app in the Developer Portal. If omitted, the token is granted all the scopes that are enabled for your app.\n',
        examples: ['service:design:meta:read'],
      }),
    ),
  },
  { ref: 'ExchangeClientCredentialsRequest' },
)

export type ExchangeClientCredentialsRequest = Static<typeof ExchangeClientCredentialsRequestSchema>

export const ExchangeAccessTokenRequestSchema = Type.Union(
  [
    Type.Intersect([
      ExchangeAuthCodeRequestSchema,
      Type.Object({ grant_type: Type.Literal('authorization_code') }),
    ]),
    Type.Intersect([
      ExchangeRefreshTokenRequestSchema,
      Type.Object({ grant_type: Type.Literal('refresh_token') }),
    ]),
    Type.Intersect([
      ExchangeClientCredentialsRequestSchema,
      Type.Object({ grant_type: Type.Literal('client_credentials') }),
    ]),
  ],
  { ref: 'ExchangeAccessTokenRequest' },
)

export type ExchangeAccessTokenRequest = Static<typeof ExchangeAccessTokenRequestSchema>

export const ExchangeAccessTokenResponseSchema = Type.Object(
  {
    access_token: Type.String({
      description:
        'The bearer access token to use to authenticate to Canva REST API endpoints. If requested using `authorization_code` or `refresh_token`, this allows you to act on behalf of a user. If requested using `client_credentials`, this allows your service app to act on its own behalf.',
      examples: [
        'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
      ],
    }),
    refresh_token: Type.String({
      description:
        "The token that you can use to refresh the access token.\n\nThis is only returned when the access token was requested using `authorization_code` or `refresh_token`. Access tokens requested using `client_credentials` don't have a refresh token, so service apps generate a new access token instead.\n",
      examples: [
        'JABix5nolsk9k8n2r0f8nq1gw4zjo40ht6sb4i573wgdzmkwdmiy6muh897hp0bxyab276wtgqkvtob2mg9aidt5d6rcltcbcgs101',
      ],
    }),
    token_type: Type.String({
      description: 'The token type returned. This is always `Bearer`.',
      examples: ['Bearer'],
    }),
    expires_in: Type.Integer({
      description: 'The expiry time (in seconds) for the access token.',
      examples: [14400],
    }),
    scope: Type.Optional(
      Type.String({
        description:
          'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
        examples: ['asset:read design:meta:read design:permission:read folder:read'],
      }),
    ),
  },
  { ref: 'ExchangeAccessTokenResponse', description: 'Exchange auth token to access token.' },
)

export type ExchangeAccessTokenResponse = Static<typeof ExchangeAccessTokenResponseSchema>

export const IntrospectTokenRequestSchema = Type.Object(
  {
    token: Type.String({
      description: 'The token to introspect.',
      examples: [
        'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
      ],
    }),
    client_id: Type.Optional(
      Type.String({
        description:
          "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        examples: ['OC-FAB12-AbCdEf'],
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description:
          "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        examples: ['cnvcaAbcdefg12345_hijklm6789'],
      }),
    ),
  },
  { ref: 'IntrospectTokenRequest' },
)

export type IntrospectTokenRequest = Static<typeof IntrospectTokenRequestSchema>

export const IntrospectTokenResponseSchema = Type.Object(
  {
    active: Type.Boolean({
      description:
        'Whether the access token is active.\n\nIf `true`, the access token is valid and active. If `false`, the access token is invalid.\n',
      examples: [true],
    }),
    scope: Type.Optional(
      Type.String({
        description:
          'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
        examples: ['asset:read design:meta:read design:permission:read folder:read'],
      }),
    ),
    client: Type.Optional(
      Type.String({
        description: 'The ID of the client that requested the token.',
        examples: ['OC-FAB12-AbCdEf'],
      }),
    ),
    exp: Type.Optional(
      Type.Integer({
        description:
          'The expiration time of the token, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        examples: [1712216144],
      }),
    ),
    iat: Type.Optional(
      Type.Integer({
        description:
          'When the token was issued, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        examples: [1712201744],
      }),
    ),
    nbf: Type.Optional(
      Type.Integer({
        description:
          'The "not before" time of the token, which specifies the time before which the access token most not be accepted, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        examples: [1712201744],
      }),
    ),
    jti: Type.Optional(
      Type.String({
        description: 'A unique ID for the access token.',
        examples: ['AbC1d-efgHIJKLMN2oPqrS'],
      }),
    ),
    sub: Type.Optional(
      Type.String({
        description:
          'The subject of the claim. This is the ID of the Canva user that the access token acts on behalf of.\n\nThis is an obfuscated value, so a single user has a unique ID for each app. If the same user authorizes another app, their ID in that other app is different.\n',
        examples: ['oBCdEF1Gh2i3jkLmno-pq'],
      }),
    ),
  },
  {
    ref: 'IntrospectTokenResponse',
    description: 'Introspection result of access or refresh tokens',
  },
)

export type IntrospectTokenResponse = Static<typeof IntrospectTokenResponseSchema>

export const RevokeTokensRequestSchema = Type.Object(
  {
    token: Type.String({
      description: 'The token to revoke.',
      examples: [
        'agALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
      ],
    }),
    client_id: Type.Optional(
      Type.String({
        description:
          "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        examples: ['OC-FAB12-AbCdEf'],
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description:
          "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        examples: ['cnvcaAbcdefg12345_hijklm6789'],
      }),
    ),
  },
  {
    ref: 'RevokeTokensRequest',
    description: 'Supply an access token or refresh token to have its lineage revoked.',
  },
)

export type RevokeTokensRequest = Static<typeof RevokeTokensRequestSchema>

export const RevokeTokensResponseSchema = Type.Object(
  {},
  { ref: 'RevokeTokensResponse', description: 'The response on a successful token revocation.' },
)

export type RevokeTokensResponse = Static<typeof RevokeTokensResponseSchema>

export const ScopeResponseSchema = Type.String({
  ref: 'scope_response',
  description:
    'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
  examples: ['asset:read design:meta:read design:permission:read folder:read'],
})

export type ScopeResponse = Static<typeof ScopeResponseSchema>

export const ClientIdSchema = Type.String({
  ref: 'client_id',
  description:
    "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  examples: ['OC-FAB12-AbCdEf'],
})

export type ClientId = Static<typeof ClientIdSchema>

export const ClientSecretSchema = Type.String({
  ref: 'client_secret',
  description:
    "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  examples: ['cnvcaAbcdefg12345_hijklm6789'],
})

export type ClientSecret = Static<typeof ClientSecretSchema>

export const UserInfoResponseSchema = Type.Object(
  {
    sub: Type.String({ description: 'Identifier for the End-User at the Issuer.' }),
    name: Type.Optional(
      Type.String({
        description:
          "End-User's full name in displayable form including all name parts, possibly including\ntitles and suffixes, ordered according to the End-User's locale and preferences.",
      }),
    ),
    given_name: Type.Optional(
      Type.String({
        description:
          'Given name(s) or first name(s) of the End-User. Note that in some cultures, people can\nhave multiple given names; all can be present, with the names being separated by space\ncharacters.',
      }),
    ),
    family_name: Type.Optional(
      Type.String({
        description:
          'Surname(s) or last name(s) of the End-User. Note that in some cultures, people can have\nmultiple family names or no family name; all can be present, with the names being\nseparated by space characters.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description:
          "End-User's preferred e-mail address. Its value MUST conform to the RFC 5322 [RFC5322]\naddr-spec syntax. The RP MUST NOT rely upon this value being unique, as discussed in\nSection 5.7.",
      }),
    ),
    email_verified: Type.Optional(
      Type.Boolean({
        description:
          "True if the End-User's e-mail address has been verified; otherwise false. When this\nClaim Value is true, this means that the OP took affirmative steps to ensure that this\ne-mail address was controlled by the End-User at the time the verification was\nperformed. The means by which an e-mail address is verified is context specific,\nand dependent upon the trust framework or contractual agreements within which the\nparties are operating.",
      }),
    ),
  },
  {
    ref: 'UserInfoResponse',
    examples: [
      {
        sub: 'UAAAAAAAAA',
        name: 'Alice Person',
        given_name: 'Alice',
        family_name: 'Person',
        email: 'alice.person@example.com',
        email_verified: true,
      },
    ],
  },
)

export type UserInfoResponse = Static<typeof UserInfoResponseSchema>

export const IntervalSchema = Type.Union(
  [
    Type.Literal('day'),
    Type.Literal('week'),
    Type.Literal('month'),
    Type.Literal('year'),
    Type.Literal('never'),
  ],
  {
    ref: 'Interval',
    description:
      "The interval at which the usage resets. 'never' means lifetime quota that never resets.",
  },
)

export type Interval = Static<typeof IntervalSchema>

export const FeatureIdSchema = Type.String({
  ref: 'FeatureId',
  pattern: '^[a-z0-9-]+\\.[a-z0-9-]+$',
  description:
    'Unique identification string for the feature. Need to be in `{application-id}.{feature-name}` pattern',
  examples: ['ingredient-generation.generate-image'],
})

export type FeatureId = Static<typeof FeatureIdSchema>

export const FeatureQuotaLimitSchema = Type.Integer({
  ref: 'FeatureQuotaLimit',
  minimum: 1,
  description:
    'The quota limit set by the caller for this feature. This limit is used to determine if usage exceeds the customer-defined threshold.\nIf not provided, we assume the usage is unlimited.\n',
})

export type FeatureQuotaLimit = Static<typeof FeatureQuotaLimitSchema>

export const CreateDesignResizeJobRequestSchema = Type.Object(
  { design_id: Type.String({ description: 'The design ID.' }), design_type: DesignTypeInputSchema },
  {
    ref: 'CreateDesignResizeJobRequest',
    description:
      'Body parameters for starting a resize job for a design.\nIt must include a design ID, and one of the supported design type.',
  },
)

export type CreateDesignResizeJobRequest = Static<typeof CreateDesignResizeJobRequestSchema>

export const DesignResizeStatusSchema = Type.Union(
  [Type.Literal('in_progress'), Type.Literal('success'), Type.Literal('failed')],
  {
    ref: 'DesignResizeStatus',
    description: 'Status of the design resize job.',
    examples: ['success'],
  },
)

export type DesignResizeStatus = Static<typeof DesignResizeStatusSchema>

export const TrialInformationSchema = Type.Object(
  {
    uses_remaining: Type.Integer({
      minimum: 0,
      description: 'The number of uses remaining in the free trial.',
      examples: [0],
    }),
    upgrade_url: Type.String({
      description: 'The URL for a user to upgrade their Canva account.',
      examples: ['https://www.canva.com/?tailoringUpsellDialog=GENERIC_C4W'],
    }),
  },
  {
    ref: 'TrialInformation',
    description:
      "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for non-qualifying users. Non-qualifying users have a limited number of\nresize uses. Once the trial is exhausted, users must upgrade to a Canva plan with premium\nfeatures (such as Canva Pro) to continue using the Resize API.",
  },
)

export type TrialInformation = Static<typeof TrialInformationSchema>

export const DesignResizeJobResultSchema = Type.Object(
  { design: DesignSummarySchema, trial_information: Type.Optional(TrialInformationSchema) },
  {
    ref: 'DesignResizeJobResult',
    description:
      "Design has been created and saved to user's root\n([projects](https://www.canva.com/help/find-designs-and-folders/)) folder.",
  },
)

export type DesignResizeJobResult = Static<typeof DesignResizeJobResultSchema>

export const DesignResizeErrorCodeSchema = Type.Union(
  [
    Type.Literal('thumbnail_generation_error'),
    Type.Literal('design_resize_error'),
    Type.Literal('create_design_error'),
    Type.Literal('trial_quota_exceeded'),
  ],
  { ref: 'DesignResizeErrorCode' },
)

export type DesignResizeErrorCode = Static<typeof DesignResizeErrorCodeSchema>

export const DesignResizeErrorSchema = Type.Object(
  {
    code: DesignResizeErrorCodeSchema,
    message: Type.String({ description: 'A human-readable description of what went wrong.' }),
  },
  {
    ref: 'DesignResizeError',
    description: 'If the design resize job fails, this object provides details about the error.',
  },
)

export type DesignResizeError = Static<typeof DesignResizeErrorSchema>

export const DesignResizeJobSchema = Type.Object(
  {
    id: Type.String({
      description: 'The design resize job ID.',
      examples: ['bbd8dfcd-ead1-4871-81d5-962bfec82274'],
    }),
    status: DesignResizeStatusSchema,
    result: Type.Optional(DesignResizeJobResultSchema),
    error: Type.Optional(DesignResizeErrorSchema),
  },
  { ref: 'DesignResizeJob', description: 'Details about the design resize job.' },
)

export type DesignResizeJob = Static<typeof DesignResizeJobSchema>

export const CreateDesignResizeJobResponseSchema = Type.Object(
  { job: DesignResizeJobSchema },
  { ref: 'CreateDesignResizeJobResponse' },
)

export type CreateDesignResizeJobResponse = Static<typeof CreateDesignResizeJobResponseSchema>

export const GetDesignResizeJobResponseSchema = Type.Object(
  { job: DesignResizeJobSchema },
  { ref: 'GetDesignResizeJobResponse' },
)

export type GetDesignResizeJobResponse = Static<typeof GetDesignResizeJobResponseSchema>

export const TeamSchema = Type.Object(
  {
    id: Type.String({
      description: 'The ID of the Canva Team.',
      examples: ['Oi2RJILTrKk0KRhRUZozX'],
    }),
    display_name: Type.String({
      description: 'The name of the Canva Team as shown in the Canva UI.',
      examples: ['Acme Corporation'],
    }),
    external: Type.Boolean({
      description:
        "Is the user making the API call (the authenticated user) from the Canva Team shown?\n\n- When `true`, the user isn't in the Canva Team shown.\n- When `false`, the user is in the Canva Team shown.",
    }),
  },
  {
    ref: 'Team',
    description:
      "Metadata for the Canva Team, consisting of the Team ID,\ndisplay name, and whether it's an external Canva Team.",
  },
)

export type Team = Static<typeof TeamSchema>

export const UserProfileSchema = Type.Object(
  {
    display_name: Type.Optional(
      Type.String({
        description: 'The name of the user as shown in the Canva UI.',
        examples: ['Jane Doe'],
      }),
    ),
  },
  {
    ref: 'UserProfile',
    description: 'Profile for the user, consisting of the display name and other attributes.',
  },
)

export type UserProfile = Static<typeof UserProfileSchema>

export const UsersMeResponseSchema = Type.Object(
  { team_user: TeamUserSummarySchema },
  { ref: 'UsersMeResponse' },
)

export type UsersMeResponse = Static<typeof UsersMeResponseSchema>

export const UserProfileResponseSchema = Type.Object(
  { profile: UserProfileSchema },
  { ref: 'UserProfileResponse' },
)

export type UserProfileResponse = Static<typeof UserProfileResponseSchema>

export const GetUserCapabilitiesResponseSchema = Type.Object(
  { capabilities: Type.Optional(Type.Array(CapabilitySchema)) },
  { ref: 'GetUserCapabilitiesResponse' },
)

export type GetUserCapabilitiesResponse = Static<typeof GetUserCapabilitiesResponseSchema>

export const ShareActionSchema = Type.Object(
  {
    message: Type.String({
      description:
        'The optional message users can include when sharing something with another\nuser using the Canva UI.',
      examples: ['Check this out!'],
    }),
  },
  { ref: 'ShareAction', description: 'Metadata about the share event.' },
)

export type ShareAction = Static<typeof ShareActionSchema>

export const ShareDesignNotificationContentSchema = Type.Object(
  {
    type: Type.Literal('share_design', { examples: ['share_design'] }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    share_url: Type.String({
      description:
        'A URL that the user who receives the notification can use to access the shared design.',
      examples: [
        'https://www.canva.com/api/action?token=zWiz3GqRaWVkolwSgfBa9sKbsKgfHAoxv_mjs-mlX2M',
      ],
    }),
    share: Type.Optional(ShareActionSchema),
  },
  {
    ref: 'ShareDesignNotificationContent',
    description: 'The notification content for when someone shares a design.',
  },
)

export type ShareDesignNotificationContent = Static<typeof ShareDesignNotificationContentSchema>

export const ShareFolderNotificationContentSchema = Type.Object(
  {
    type: Type.Literal('share_folder', { examples: ['share_folder'] }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    folder: FolderSummarySchema,
    share: Type.Optional(ShareActionSchema),
  },
  {
    ref: 'ShareFolderNotificationContent',
    description: 'The notification content for when someone shares a folder.',
  },
)

export type ShareFolderNotificationContent = Static<typeof ShareFolderNotificationContentSchema>

export const CommentNotificationContentSchema = Type.Object(
  {
    type: Type.Literal('comment', { examples: ['comment'] }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    comment_url: Type.Optional(
      Type.String({
        description:
          'A URL to the design, focused on the new comment.\n\nThe `comment_url` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
        deprecated: true,
      }),
    ),
    comment: Type.Optional(CommentEventDeprecatedSchema),
    comment_event: Type.Optional(CommentEventSchema),
  },
  {
    ref: 'CommentNotificationContent',
    description: 'The notification content for when someone comments on a design.',
  },
)

export type CommentNotificationContent = Static<typeof CommentNotificationContentSchema>

export const DesignAccessRequestedNotificationContentSchema = Type.Object(
  {
    type: Type.Literal('design_access_requested', { examples: ['design_access_requested'] }),
    triggering_user: TeamUserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    grant_access_url: Type.String({
      description:
        'A URL, which is scoped only to the user that can grant the requested access to the\ndesign, that approves the requested access.',
      examples: [
        'https://www.canva.com/api/action?token=OosRN8M_eO2-QbLpUmP5JCwTMSXWfadtQYWuj9WKzoE',
      ],
    }),
  },
  {
    ref: 'DesignAccessRequestedNotificationContent',
    description: 'The notification content for when someone requests access to a design.',
  },
)

export type DesignAccessRequestedNotificationContent = Static<
  typeof DesignAccessRequestedNotificationContentSchema
>

export const ApprovalRequestActionSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'The message included by the user when requesting a design approval.',
        examples: ['LGTM!'],
      }),
    ),
  },
  { ref: 'ApprovalRequestAction', description: 'Metadata about the design approval request.' },
)

export type ApprovalRequestAction = Static<typeof ApprovalRequestActionSchema>

export const DesignApprovalRequestedNotificationContentSchema = Type.Object(
  {
    type: Type.Literal('design_approval_requested', { examples: ['design_approval_requested'] }),
    triggering_user: UserSchema,
    initial_requesting_user: TeamUserSchema,
    receiving_team_user: TeamUserSchema,
    requested_groups: Type.Array(GroupSchema),
    design: DesignSummarySchema,
    approve_url: Type.String({
      description:
        'A URL, which is scoped only to the user requested to review the design, that links to\nthe design with the approval UI opened.',
      examples: ['https://canva.com/api/action?token=HZb0lLHaEhNkT1qQrAwoe0-8SqyXUgJ4vnHGvN2rLZ0'],
    }),
    approval_request: ApprovalRequestActionSchema,
  },
  {
    ref: 'DesignApprovalRequestedNotificationContent',
    description:
      'The notification content for when someone requests a user to\n[approve a design](https://www.canva.com/help/get-approval/).',
  },
)

export type DesignApprovalRequestedNotificationContent = Static<
  typeof DesignApprovalRequestedNotificationContentSchema
>

export const ApprovalResponseActionSchema = Type.Object(
  {
    approved: Type.Boolean({
      description:
        'Whether the design was approved. When `true`, the reviewer has approved\nthe design.',
    }),
    ready_to_publish: Type.Optional(
      Type.Boolean({
        description:
          'Whether the design is ready to publish. When `true`, the design has been approved\nby all reviewers and can be published.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'The message included by a user responding to a design approval request.',
      }),
    ),
  },
  { ref: 'ApprovalResponseAction', description: 'Metadata about the design approval response.' },
)

export type ApprovalResponseAction = Static<typeof ApprovalResponseActionSchema>

export const DesignApprovalResponseNotificationContentSchema = Type.Object(
  {
    type: Type.Literal('design_approval_response', { examples: ['design_approval_response'] }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    initial_requesting_user: TeamUserSchema,
    responding_groups: Type.Array(GroupSchema),
    design: DesignSummarySchema,
    approval_response: ApprovalResponseActionSchema,
  },
  {
    ref: 'DesignApprovalResponseNotificationContent',
    description: 'The notification content for when someone approves a design or gives feedback.',
  },
)

export type DesignApprovalResponseNotificationContent = Static<
  typeof DesignApprovalResponseNotificationContentSchema
>

export const DesignApprovalReviewerInvalidatedNotificationContentSchema = Type.Object(
  {
    type: Type.Literal('design_approval_reviewer_invalidated', {
      examples: ['design_approval_reviewer_invalidated'],
    }),
    receiving_team_user: TeamUserSummarySchema,
    design: DesignSummarySchema,
  },
  {
    ref: 'DesignApprovalReviewerInvalidatedNotificationContent',
    description: 'The notification content for when a reviewer in a design is invalidated.',
  },
)

export type DesignApprovalReviewerInvalidatedNotificationContent = Static<
  typeof DesignApprovalReviewerInvalidatedNotificationContentSchema
>

export const DesignMentionNotificationContentSchema = Type.Object(
  {
    type: Type.Literal('design_mention', { examples: ['design_mention'] }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
  },
  {
    ref: 'DesignMentionNotificationContent',
    description:
      'The notification content for when someone mentions a user in a design.\n\nThe link to the design in this notification is valid for 30 days, and can only be opened by\nthe recipient of the notification.',
  },
)

export type DesignMentionNotificationContent = Static<typeof DesignMentionNotificationContentSchema>

export const TeamInviteNotificationContentSchema = Type.Object(
  {
    type: Type.Literal('team_invite', { examples: ['team_invite'] }),
    triggering_user: UserSchema,
    receiving_user: UserSchema,
    inviting_team: TeamSchema,
  },
  {
    ref: 'TeamInviteNotificationContent',
    description:
      'The notification content for when someone is invited to a\n[Canva team](https://www.canva.com/help/about-canva-for-teams/).',
  },
)

export type TeamInviteNotificationContent = Static<typeof TeamInviteNotificationContentSchema>

export const FolderAccessRequestedNotificationContentSchema = Type.Object(
  {
    type: Type.Literal('folder_access_requested', { examples: ['folder_access_requested'] }),
    triggering_user: TeamUserSchema,
    receiving_team_user: TeamUserSchema,
    folder: FolderSummarySchema,
  },
  {
    ref: 'FolderAccessRequestedNotificationContent',
    description: 'The notification content for when someone requests access to a folder.',
  },
)

export type FolderAccessRequestedNotificationContent = Static<
  typeof FolderAccessRequestedNotificationContentSchema
>

export const SuggestionNotificationContentSchema = Type.Object(
  {
    type: Type.Literal('suggestion'),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    suggestion_event_type: SuggestionEventTypeSchema,
  },
  {
    ref: 'SuggestionNotificationContent',
    description:
      'The notification content when someone does one of the following actions:\n\n - Suggests edits to a design.\n - Applies or rejects a suggestion.\n - Replies to a suggestion.\n - Mentions a user in a reply to a suggestion.',
  },
)

export type SuggestionNotificationContent = Static<typeof SuggestionNotificationContentSchema>

export const NotificationContentSchema = Type.Union(
  [
    Type.Intersect([
      ShareDesignNotificationContentSchema,
      Type.Object({ type: Type.Literal('share_design') }),
    ]),
    Type.Intersect([
      ShareFolderNotificationContentSchema,
      Type.Object({ type: Type.Literal('share_folder') }),
    ]),
    Type.Intersect([
      CommentNotificationContentSchema,
      Type.Object({ type: Type.Literal('comment') }),
    ]),
    Type.Intersect([
      DesignAccessRequestedNotificationContentSchema,
      Type.Object({ type: Type.Literal('design_access_requested') }),
    ]),
    Type.Intersect([
      DesignApprovalRequestedNotificationContentSchema,
      Type.Object({ type: Type.Literal('design_approval_requested') }),
    ]),
    Type.Intersect([
      DesignApprovalResponseNotificationContentSchema,
      Type.Object({ type: Type.Literal('design_approval_response') }),
    ]),
    Type.Intersect([
      DesignApprovalReviewerInvalidatedNotificationContentSchema,
      Type.Object({ type: Type.Literal('design_approval_reviewer_invalidated') }),
    ]),
    Type.Intersect([
      DesignMentionNotificationContentSchema,
      Type.Object({ type: Type.Literal('design_mention') }),
    ]),
    Type.Intersect([
      TeamInviteNotificationContentSchema,
      Type.Object({ type: Type.Literal('team_invite') }),
    ]),
    Type.Intersect([
      FolderAccessRequestedNotificationContentSchema,
      Type.Object({ type: Type.Literal('folder_access_requested') }),
    ]),
    Type.Intersect([
      SuggestionNotificationContentSchema,
      Type.Object({ type: Type.Literal('suggestion') }),
    ]),
  ],
  {
    ref: 'NotificationContent',
    description: 'The notification content object, which contains metadata about the event.',
  },
)

export type NotificationContent = Static<typeof NotificationContentSchema>

export const NotificationSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the notification.',
      examples: ['eb595730'],
    }),
    created_at: Type.Integer({
      description:
        'When the notification was created, as a UNIX timestamp (in seconds\nsince the UNIX epoch).',
      examples: [1377396000],
    }),
    content: NotificationContentSchema,
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const AppIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })),
)
export const BrandTemplateIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })),
)
export const ThreadIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })),
)
export const ReplyIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })),
)
export const DesignIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })),
)
export const TransactionIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })),
)
export const PageIndicesParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 500,
          () => 'must be <= 500',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      { maxItems: 4, examples: [[2, 3, 4]] },
    ),
  ),
)
export const ExportIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })),
)
export const FileIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })),
)
export const FolderIdParameterParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' })),
)
export const FeatureIdParamsSchema = resolver(toStandardSchemaV1(FeatureIdSchema))
export const FeatureQuotaLimitParamsSchema = resolver(toStandardSchemaV1(FeatureQuotaLimitSchema))
export const IntervalParamsSchema = resolver(toStandardSchemaV1(IntervalSchema))

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const OauthClientCredentialsSecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: {
        'service:design:content:write': "Create designs on the app's behalf.",
        'service:design:content:read': "View the contents of the app's designs.",
        'service:design:meta:read': "View the metadata of the app's designs.",
        'service:folder:write':
          "Move designs, assets, and folders between folders on the app's behalf.",
        'service:asset:write': "Upload assets on the app's behalf.",
        'service:asset:read': "View the metadata for the app's assets, such as uploaded images.",
        'service:brandtemplate:meta:read':
          "View the metadata of the brand templates associated with the developer's brand.",
        'service:brandtemplate:content:read':
          "Read the content of the brand templates associated with the developer's brand.",
      },
      tokenUrl: 'https://api.canva.com/auth/v1/oauth/token',
    },
  },
  type: 'oauth2',
}
export const OauthAuthCodeSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://www.canva.com/api/oauth/authorize',
      scopes: {
        'design:content:read': "View the contents of the user's designs.",
        'design:meta:read': "View the metadata of the user's designs.",
        'design:content:write': "Create designs on the user's behalf.",
        'folder:read':
          "View the metadata and contents of the user's folders, including their **Projects**\nfolder.",
        'folder:write':
          "Add, move, or remove the user's folders. It also lets you edit folder metadata,\nsuch as the folder's name.",
        'folder:permission:write':
          "Set, update, or remove permissions assigned to the user's folders.",
        'asset:read': "View the metadata for the user's assets, such as uploaded images.",
        'asset:write': "Upload, update, or delete assets on the user's behalf.",
        'comment:read': "View the comments on the user's designs, and the associated metadata.",
        'comment:write': "Create comments and replies on the user's designs.",
        'collaboration:event': 'Receive webhook notifications about events relevant to the user.',
        'brandtemplate:meta:read':
          "View the metadata of the brand templates associated with the user's brand.",
        'brandtemplate:content:read':
          "Read the content of the brand templates associated with the user's brand.",
        'brandtemplate:content:write': "Publish brand templates associated with the user's brand.",
        'profile:read': "Read a user's profile and account information.",
        openid: 'Read user information through Open ID Connect (OIDC).',
        profile: 'Read user profile information through OIDC.',
        email: 'Read user email address through OIDC.',
      },
      tokenUrl: 'https://api.canva.com/rest/v1/oauth/token',
    },
  },
  type: 'oauth2',
}

export const CommonCreditQuotaErrorResponse = {
  content: {
    'application/json': {
      examples: {
        credit_quota_exceeded: { $ref: '#/components/examples/CreditQuotaExceededError' },
        credit_quota_cooldown: { $ref: '#/components/examples/CreditQuotaCooldownError' },
      },
      schema: resolver(toStandardSchemaV1(CreditQuotaErrorSchema)),
    },
  },
  description: 'Credit Quota Exceeded',
  'x-http-status-code': 429,
}
export const CommonPaymentRequiredErrorResponse = {
  content: {
    'application/json': {
      examples: {
        user_payment_required: { $ref: '#/components/examples/UserPaymentRequiredError' },
        app_payment_required: { $ref: '#/components/examples/AppPaymentRequiredError' },
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Payment Required',
  'x-http-status-code': 402,
}
export const CommonBadRequestResponse = {
  content: {
    'application/json': {
      examples: {
        BadRequestFieldError: { $ref: '#/components/examples/BadRequestFieldError' },
        MissingRequiredHeaderError: { $ref: '#/components/examples/MissingRequiredHeaderError' },
        MissingAccessTokenError: { $ref: '#/components/examples/MissingAccessTokenError' },
        MissingClientCredentialsError: {
          $ref: '#/components/examples/MissingClientCredentialsError',
        },
        ContentTypeHeaderValueMissing: {
          $ref: '#/components/examples/ContentTypeHeaderValueMissing',
        },
        ContentTypeHeaderValueInvalid: {
          $ref: '#/components/examples/ContentTypeHeaderValueInvalid',
        },
        ValidatingClientFailed: { $ref: '#/components/examples/ValidatingClientFailed' },
        ValidatingClientFailedWithCode: {
          $ref: '#/components/examples/ValidatingClientFailedWithCode',
        },
        ClientSecretInvalidError: { $ref: '#/components/examples/ClientSecretInvalidError' },
        InvalidClientCredentialsValue: {
          $ref: '#/components/examples/InvalidClientCredentialsValue',
        },
        InvalidClientCredentialsBase64Encoding: {
          $ref: '#/components/examples/InvalidClientCredentialsBase64Encoding',
        },
        FailedToReadRequestBody: { $ref: '#/components/examples/FailedToReadRequestBody' },
        ExpectedIntegerQueryParam: { $ref: '#/components/examples/ExpectedIntegerQueryParam' },
        ExpectedLongQueryParam: { $ref: '#/components/examples/ExpectedLongQueryParam' },
        ExpectedLongListQueryParam: { $ref: '#/components/examples/ExpectedLongListQueryParam' },
        TooManyQueryParamValues: { $ref: '#/components/examples/TooManyQueryParamValues' },
        MissingRequiredQueryParam: { $ref: '#/components/examples/MissingRequiredQueryParam' },
        ConfidentialClientCorsError: { $ref: '#/components/examples/ConfidentialClientCorsError' },
        InvalidUriError: { $ref: '#/components/examples/InvalidUriError' },
        InvalidOriginError: { $ref: '#/components/examples/InvalidOriginError' },
        InvalidIdsError: { $ref: '#/components/examples/InvalidIdsError' },
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Bad Request',
  'x-http-status-code': 400,
}
export const CommonUnauthorizedResponse = {
  content: {
    'application/json': {
      examples: {
        InvalidClientError: { $ref: '#/components/examples/InvalidClientError' },
        InvalidAccessToken: { $ref: '#/components/examples/InvalidAccessToken' },
        MissingClientCredentialsOrBodyAuthError: {
          $ref: '#/components/examples/MissingClientCredentialsOrBodyAuthError',
        },
        MalformedAuthorizationHeaderComponents: {
          $ref: '#/components/examples/MalformedAuthorizationHeaderComponents',
        },
        MalformedAuthorizationHeaderMode: {
          $ref: '#/components/examples/MalformedAuthorizationHeaderMode',
        },
        TokenIntrospectionFailed: { $ref: '#/components/examples/TokenIntrospectionFailed' },
        RevokedAccessToken: { $ref: '#/components/examples/RevokedAccessToken' },
        MissingAuthorizationHeader: { $ref: '#/components/examples/MissingAuthorizationHeader' },
        MalformedAuthorizationHeader: {
          $ref: '#/components/examples/MalformedAuthorizationHeader',
        },
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Unauthorized',
  'x-http-status-code': 401,
}
export const CommonForbiddenResponse = {
  content: {
    'application/json': {
      examples: {
        MissingScopeError: { $ref: '#/components/examples/MissingScopeError' },
        UserRoleRequiredError: { $ref: '#/components/examples/UserRoleRequiredError' },
        IntegrationAccessDeniedError: {
          $ref: '#/components/examples/IntegrationAccessDeniedError',
        },
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Forbidden',
  'x-http-status-code': 403,
}
export const CommonNotFoundResponse = {
  content: {
    'application/json': {
      examples: { EndpointNotFoundError: { $ref: '#/components/examples/EndpointNotFoundError' } },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Not Found',
  'x-http-status-code': 404,
}
export const CommonGoneResponse = {
  content: {
    'application/json': {
      examples: {
        EndpointNoLongerAvailableError: {
          $ref: '#/components/examples/EndpointNoLongerAvailableError',
        },
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Gone',
  'x-http-status-code': 410,
}
export const CommonTooManyRequestsResponse = {
  content: {
    'application/json': {
      examples: {
        TooManyRequestsError: { $ref: '#/components/examples/TooManyRequestsError' },
        ThrottledTooManyRequests: { $ref: '#/components/examples/ThrottledTooManyRequests' },
      },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Too Many Requests',
  'x-http-status-code': 429,
}

export const UserPaymentRequiredErrorExample = {
  summary: 'User has reached their credit quota limit',
  value: { code: 'credit_quota_exceeded', message: 'User has exceeded their credit quota' },
}
export const AppPaymentRequiredErrorExample = {
  summary: 'App has reached its credit quota limit',
  value: { code: 'app_credit_quota_exceeded', message: 'App has exceeded its credit quota' },
}
export const CreditQuotaExceededErrorExample = {
  summary: 'User has reached their credit quota limit',
  value: {
    code: 'credit_quota_exceeded',
    message: 'User has exceeded their credit quota',
    quota_usage: {
      used_percentage: 100,
      resets_at: 1735689600,
      using_bonus_credits: false,
      upgrade_url: 'https://www.canva.com/upgrade',
      is_admin: false,
      generation_pending: false,
    },
  },
}
export const CreditQuotaCooldownErrorExample = {
  summary: 'User is in a cooldown period after heavy credit usage',
  value: {
    code: 'credit_quota_cooldown',
    message: 'Credit quota cooldown is active',
    quota_usage: {
      used_percentage: 100,
      resets_at: 1735689600,
      using_bonus_credits: false,
      upgrade_url: 'https://www.canva.com/upgrade',
      cooldown_ends_at: 1767182400,
      is_admin: false,
      generation_pending: true,
    },
  },
}
export const AnalyticsInvalidDesignIdErrorExample = {
  summary: 'The design ID does not match the expected format.',
  value: { code: 'invalid_field', message: 'designId does not match expected format' },
}
export const AnalyticsPermissionDeniedErrorExample = {
  summary: 'The caller is not allowed to access design analytics.',
  value: { code: 'permission_denied', message: 'Not allowed to access analytics for this design' },
}
export const AnalyticsDesignNotFoundErrorExample = {
  summary: 'The design was not found, or analytics are unavailable.',
  value: {
    code: 'design_not_found',
    message: 'Design not found or analytics are not available for this design',
  },
}
export const AnalyticsInvalidContinuationErrorExample = {
  summary: 'The continuation token is invalid or expired.',
  value: { code: 'invalid_field', message: 'Invalid continuation token' },
}
export const AnalyticsInvalidTimeRangeErrorExample = {
  summary: 'The requested time range is invalid.',
  value: { code: 'invalid_field', message: 'start_time must be before end_time' },
}
export const AnalyticsInvalidTimezoneErrorExample = {
  summary: 'The timezone value is invalid.',
  value: { code: 'invalid_field', message: 'timezone is not a valid UTC offset' },
}
export const AnalyticsInvalidPageViewsFilterErrorExample = {
  summary: 'The page views filter is invalid.',
  value: {
    code: 'bad_request_body',
    message: 'filter must include a valid type discriminator and required fields',
  },
}
export const AuthKeysNotFoundErrorExample = {
  summary: 'No auth keys exist for the specified app.',
  value: { code: 'app_not_found', message: 'Auth keys not found for app {appId}' },
}
export const InProgressAssetUploadJobExampleExample = {
  summary: 'In progress job',
  value: { job: { id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8', status: 'in_progress' } },
}
export const SuccessAssetUploadJobExampleExample = {
  summary: 'Successfully completed job',
  value: {
    job: {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'success',
      asset: {
        id: 'Msd59349ff',
        type: 'image',
        name: 'My Awesome Upload',
        tags: ['image', 'holiday', 'best day ever'],
        owner: { user_id: 'oU123456AbCdE', team_id: 'oB123456AbCdE' },
        created_at: 1377396000,
        updated_at: 1692928800,
        thumbnail: {
          width: 595,
          height: 335,
          url: 'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
        },
      },
    },
  },
}
export const FailedAssetUploadJobExampleExample = {
  summary: 'Failed job',
  value: {
    job: {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'failed',
      error: { code: 'file_too_big', message: 'Failed to import because the file is too big' },
    },
  },
}
export const AssetNotFoundErrorExample = {
  summary: 'The asset was not found',
  value: { code: 'asset_not_found', message: 'Asset not found' },
}
export const AssetAccessNotAllowedErrorExample = {
  summary: 'Not allowed to access the asset',
  value: { code: 'permission_denied', message: 'Not allowed to access this asset' },
}
export const AssetUpdateNotAllowedErrorExample = {
  summary: 'Not allowed to update the asset',
  value: { code: 'permission_denied', message: 'Not allowed to update this asset' },
}
export const AssetDeleteNotAllowedErrorExample = {
  summary: 'Not allowed to delete the asset',
  value: { code: 'permission_denied', message: 'Not allowed to delete this asset' },
}
export const AssetUploadJobNotFoundErrorExample = {
  summary: 'Asset upload job not found',
  value: { code: 'not_found', message: 'Asset upload job with ID {jobId} not found' },
}
export const AssetUploadJobNotCreatorErrorExample = {
  summary: 'Calling user was not the creator of the asset upload job',
  value: {
    code: 'permission_denied',
    message: 'Calling user was not the creator of the asset upload job',
  },
}
export const AssetJobIdNotFoundErrorExample = {
  summary: 'Job ID not found',
  value: { code: 'not_found', message: 'Job ID {jobId} not found' },
}
export const AssetJobNotFoundErrorExample = {
  summary: 'Job not found',
  value: { code: 'not_found', message: 'Job {jobId} not found' },
}
export const AssetJobWithIdNotFoundErrorExample = {
  summary: 'Job with ID not found',
  value: { code: 'not_found', message: 'Job with Id {jobId} not found' },
}
export const AssetUrlInvalidErrorExample = {
  summary: 'The provided URL is invalid',
  value: { code: 'invalid_field', message: "'url' provided is invalid." },
}
export const AssetUploadAlreadyExistsErrorExample = {
  summary: 'An asset upload for the URL already exists',
  value: { code: 'invalid_request', message: 'Asset Upload for url {url} already exists' },
}
export const GetThisJobStatusNotAllowedErrorExample = {
  summary: 'Not allowed to get this job status',
  value: { code: 'permission_denied', message: 'Not allowed to get this job status' },
}
export const InProgressAutofillJobExampleExample = {
  summary: 'In progress job',
  value: { job: { id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72', status: 'in_progress' } },
}
export const SuccessAutofillJobExampleExample = {
  summary: 'Successfully completed job',
  value: {
    job: {
      id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72',
      status: 'success',
      result: {
        type: 'create_design',
        design: {
          id: 'DAFVztcvd9z',
          title: 'My summer holiday',
          url: 'https://www.canva.com/design/DAFVztcvd9z/edit',
          urls: {
            edit_url: 'https://www.canva.com/api/ekimus8HTvsdf&/edit',
            view_url: 'https://www.canva.com/api/eylPinTv358hYb8n1U4/view',
          },
          thumbnail: {
            width: 595,
            height: 335,
            url: 'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
          },
          created_at: 1586734043,
          updated_at: 1586734043,
        },
        trial_information: { uses_remaining: 2, upgrade_url: 'https://www.canva.com/pro/' },
      },
    },
  },
}
export const FailedAutofillJobExampleExample = {
  summary: 'Failed job',
  value: {
    job: {
      id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72',
      status: 'failed',
      error: { code: 'autofill_error', message: 'Error autofilling design from brand template' },
    },
  },
}
export const BrandTemplateNotFoundErrorExample = {
  summary: 'A brand template with the ID specified in the request could not be found.',
  value: { code: 'not_found', message: "Brand template with id '{brandTemplateId}' not found" },
}
export const BrandTemplateForbiddenErrorExample = {
  summary:
    'The user does not have permission to access the brand template with the ID\nspecified in the request.',
  value: {
    code: 'permission_denied',
    message: "Not allowed to access brand template with id '{brandTemplateId}'",
  },
}
export const AutofillDesignNotFoundErrorExample = {
  summary: 'A design with the ID specified in the request could not be found.',
  value: { code: 'not_found', message: "Design with id '{designId}' not found" },
}
export const AutofillDesignForbiddenErrorExample = {
  summary:
    'The user does not have permission to access the design with the ID\nspecified in the request.',
  value: {
    code: 'permission_denied',
    message: "Not allowed to access design with id '{designId}'",
  },
}
export const AutofillFeatureForbiddenErrorExample = {
  summary: "The user's plan does not include access to the autofill feature.",
  value: {
    code: 'permission_denied',
    message:
      'Access the autofill feature and other powerful design tools by upgrading your Canva plan here: {upgradeUrl}',
  },
}
export const DesignTitleInvalidErrorExample = {
  summary: 'The design title specified in the request is not valid.',
  value: { code: 'bad_request_params', message: 'Design title invalid' },
}
export const DesignAutofillJobNotFoundErrorExample = {
  summary: 'A design autofill job with the ID specified in the request could not be found.',
  value: { code: 'not_found', message: 'Job {jobId} not found' },
}
export const DesignAutofillJobForbiddenErrorExample = {
  summary:
    'The user does not have permission to access the design autofill job with the ID\nspecified in the request.',
  value: {
    code: 'permission_denied',
    message: 'Calling user was not the creator of the autofill job',
  },
}
export const ChartDataProcessingUnsupportedErrorExample = {
  summary: 'The chart_data_processing field value is not yet supported.',
  value: {
    code: 'bad_request_params',
    message: 'The chart_data_processing field is not yet supported',
  },
}
export const InvalidBrandTemplateIdErrorExample = {
  summary: 'The brand template ID specified in the request is not a valid ID format.',
  value: { code: 'bad_request_params', message: 'Invalid brand template ID {brandTemplateId}' },
}
export const DesignNotFillableErrorExample = {
  summary: 'The specified brand template does not contain any autofill capable elements.',
  value: {
    code: 'design_not_fillable',
    message: 'Design does not have any autofill capable elements',
  },
}
export const AutofillDataInvalidErrorExample = {
  summary: 'The provided autofill data is not valid for the specified brand template.',
  value: { code: 'autofill_data_invalid', message: '{message}' },
}
export const AutofillFeatureQuotaExceededErrorExample = {
  summary: 'Feature quota exceeded',
  value: {
    code: 'quota_exceeded',
    message:
      'Free autofill quota has been exceeded. Present the `upsell_url` to the user and prompt them to upgrade their Canva account to continue using the autofill feature.',
    upsell_url: '{upsellUrl}',
  },
}
export const PublishBrandTemplateSuccessExampleExample = {
  description:
    'Response from successfully publishing a brand template. Note that the thumbnail might be null initially and will be available after async processing completes.',
  summary: 'Successful brand template publishing',
  value: {
    brand_template: {
      id: 'EABCtemplate789',
      title: 'My Brand Template',
      view_url: 'https://www.canva.com/design/EABCtemplate789/view',
      create_url: 'https://www.canva.com/design/EABCtemplate789/remix',
      created_at: 1704110400,
      updated_at: 1704110400,
    },
  },
}
export const ResourceLimitExceededErrorExample = {
  summary: 'Validation error - resource limit exceeded',
  value: {
    code: 'bad_request_params',
    message:
      'Design contains {count} {resource_name}, but brand templates can only contain up to {max}. Reduce the number and try again.',
  },
}
export const InvalidDesignIdErrorExample = {
  summary: 'The design ID format is invalid',
  value: { code: 'bad_request_params', message: "Design ID '{designId}' is not valid" },
}
export const PublishBrandTemplateDesignNotFoundErrorExample = {
  summary: 'The design was not found',
  value: { code: 'not_found', message: 'Design with id {designId} not found' },
}
export const PublishPermissionDeniedErrorExample = {
  summary: 'User does not have permission to publish the design as a brand template',
  value: {
    code: 'permission_denied',
    message: 'User does not have permission to publish design {designId} as a brand template',
  },
}
export const FindBrandTemplatesForbiddenErrorExample = {
  summary: 'Not allowed to find metadata for brand templates',
  value: { code: 'permission_denied', message: 'Not allowed to find metadata for brand templates' },
}
export const GetBrandTemplateNotFoundErrorExample = {
  summary: 'Brand template not found',
  value: { code: 'not_found', message: "Brand template with id '{brandTemplateId}' not found" },
}
export const GetBrandTemplatePermissionDeniedErrorExample = {
  summary: 'Not allowed to access the brand template',
  value: {
    code: 'permission_denied',
    message: "Not allowed to access brand template with id '{brandTemplateId}'",
  },
}
export const GetBrandTemplateDatasetNotFoundErrorExample = {
  summary: 'Brand template not found',
  value: { code: 'not_found', message: "Brand template with id '{brandTemplateId}' not found" },
}
export const GetBrandTemplateDatasetPermissionDeniedErrorExample = {
  summary: 'Not allowed to access the brand template',
  value: {
    code: 'permission_denied',
    message: "User does not have permission to access brand template with id '{brandTemplateId}'",
  },
}
export const InvalidMentionIdsErrorExample = {
  summary: 'Mentions with non-obfuscated IDs are not allowed for this client',
  value: { code: 'invalid_field', message: 'Invalid IDs' },
}
export const MentionedUserNotFoundErrorExample = {
  summary: 'A mentioned user could not be found',
  value: { code: 'user_not_found', message: 'Invalid user ID' },
}
export const MentionedTeamNotFoundErrorExample = {
  summary: "A mentioned user's team could not be found",
  value: { code: 'team_not_found', message: 'Invalid brand ID' },
}
export const AssigneeNotMentionedErrorExample = {
  summary: 'Assignee must be mentioned in comment content',
  value: { code: 'bad_request_body', message: 'Assignee must be mentioned in comment content' },
}
export const MessageTooLongErrorExample = {
  summary: 'Message is too long',
  value: { code: 'message_too_long', message: 'Message is too long' },
}
export const TooManyCommentsErrorExample = {
  summary: 'Design already has the maximum number of allowed comments',
  value: {
    code: 'too_many_comments',
    message: 'Design already has the maximum number of allowed comments',
  },
}
export const NotAllowedToCommentErrorExample = {
  summary: 'Not allowed to comment on this design',
  value: { code: 'permission_denied', message: 'Not allowed to comment on this design' },
}
export const DesignNotFoundErrorExample = {
  summary: 'Design not found',
  value: { code: 'design_not_found', message: 'Design not found' },
}
export const TooManyRepliesErrorExample = {
  summary: 'This comment thread already has the maximum number of allowed replies',
  value: {
    code: 'too_many_replies',
    message: 'This comment thread already has the maximum number of allowed replies',
  },
}
export const NotAllowedToReplyErrorExample = {
  summary: 'Not allowed to reply on this design',
  value: { code: 'permission_denied', message: 'Not allowed to reply on this design' },
}
export const DesignOrCommentNotFoundForReplyErrorExample = {
  summary: 'Design or comment not found',
  value: { code: 'design_not_found', message: 'Design or comment not found' },
}
export const NotAllowedToFetchRepliesErrorExample = {
  summary: 'Not allowed to fetch replies',
  value: { code: 'permission_denied', message: 'Not allowed to fetch replies' },
}
export const DesignOrThreadNotFoundErrorExample = {
  summary: 'Design or comment not found',
  value: { code: 'design_or_thread_not_found', message: 'Design or comment not found' },
}
export const NotAllowedToFetchCommentErrorExample = {
  summary: 'Not allowed to fetch this comment',
  value: { code: 'permission_denied', message: 'Not allowed to fetch this comment' },
}
export const NotAllowedToFetchSuggestionErrorExample = {
  summary: 'Not allowed to fetch this suggestion',
  value: { code: 'permission_denied', message: 'Not allowed to fetch this suggestion' },
}
export const ThreadNotFoundErrorExample = {
  summary: 'No thread with ID found',
  value: { code: 'thread_not_found', message: 'No thread with ID {threadId} found' },
}
export const ThreadNotAttachedToDesignErrorExample = {
  summary: 'Thread not attached to design',
  value: {
    code: 'thread_not_found',
    message: 'Thread with ID {threadId} is not attached to design {designId}, or design not found',
  },
}
export const SuggestionNotFoundErrorExample = {
  summary: 'No suggestion thread with ID found',
  value: { code: 'thread_not_found', message: 'Suggestion with ID {threadId} not found' },
}
export const NotAllowedToFetchReplyErrorExample = {
  summary: 'Not allowed to fetch this reply',
  value: { code: 'permission_denied', message: 'Not allowed to fetch this reply' },
}
export const ReplyNotFoundErrorExample = {
  summary: 'Reply not found',
  value: { code: 'reply_not_found', message: 'Reply with ID {replyId} not found' },
}
export const SuggestionReplyNotFoundErrorExample = {
  summary: 'Suggestion reply not found',
  value: { code: 'reply_not_found', message: 'Suggestion reply with ID {replyId} not found' },
}
export const ProductSizeNotFoundErrorExample = {
  summary: 'Product size not found',
  value: { code: 'not_found', message: 'Product size not found for product {productId}' },
}
export const CreatePrintPartnerDesignForbiddenErrorExample = {
  summary: 'Client does not have permission to create a Print Partner design',
  value: {
    code: 'permission_denied',
    message: 'Client does not have permission to create a Print Partner design',
  },
}
export const GetPrintPartnerDesignForbiddenErrorExample = {
  summary: 'Client does not have permission to get a Print Partner design',
  value: {
    code: 'permission_denied',
    message: 'Client does not have permission to get a Print Partner design',
  },
}
export const CreateDesignNotFoundErrorExample = {
  summary: 'A design with the ID specified in the request could not be found.',
  value: { code: 'not_found', message: "Design with id '{designId}' not found" },
}
export const CreateBrandTemplateNotFoundErrorExample = {
  summary: 'A brand template with the ID specified in the request could not be found.',
  value: { code: 'not_found', message: "Brand template with id '{brandTemplateId}' not found" },
}
export const GetDesignDatasetDesignNotFoundErrorExample = {
  summary: 'Design not found',
  value: { code: 'not_found', message: "Design with id '{designId}' not found" },
}
export const GetDesignDatasetPermissionDeniedErrorExample = {
  summary: 'Not allowed to access the design',
  value: {
    code: 'permission_denied',
    message: "Not allowed to access design with id '{designId}'",
  },
}
export const DesignIdNotFoundErrorExample = {
  summary: 'The design was not found',
  value: { code: 'design_not_found', message: "Design with id '{designId}' not found" },
}
export const DesignAccessDeniedErrorExample = {
  summary: 'Not allowed to access the design',
  value: { code: 'permission_denied', message: 'Not allowed to access design with id {designId}' },
}
export const MissingDesignTypeOrAssetIdErrorExample = {
  summary: 'Neither design_type nor asset_id was provided',
  value: { code: 'invalid_field', message: "One of 'design_type' or 'asset_id' must be defined." },
}
export const BlankDesignIdErrorExample = {
  summary: 'The design_id must not be blank',
  value: { code: 'bad_request_body', message: 'design_id must not be blank' },
}
export const BlankBrandTemplateIdErrorExample = {
  summary: 'The brand_template_id must not be blank',
  value: { code: 'bad_request_body', message: 'brand_template_id must not be blank' },
}
export const CreateDesignBrandTemplateAccessDeniedErrorExample = {
  summary: 'Not allowed to access the brand template',
  value: {
    code: 'permission_denied',
    message: "Not allowed to access brand template with id '{brandTemplateId}'",
  },
}
export const AssetIdNotImageErrorExample = {
  summary: 'The asset_id does not belong to an image asset',
  value: { code: 'bad_request_params', message: '`asset_id` must belong to an image asset' },
}
export const InvalidDesignDimensionsErrorExample = {
  summary: 'The specified dimensions for the design are invalid',
  value: { code: 'invalid_field', message: 'The specified dimensions for the design are invalid.' },
}
export const RefDesignTypeNotFoundErrorExample = {
  summary: 'The design type was not found',
  value: { code: 'design_type_not_found', message: "Design type '{refDesignTypeId}' not found." },
}
export const CreateDesignThrottledErrorExample = {
  summary: 'Design creation throttling threshold reached',
  value: {
    code: 'too_many_requests',
    message: 'You have reached the design creation throttling threshold.',
  },
}
export const DesignHasNoPagesErrorExample = {
  summary: "Canva docs don't have pages",
  value: {
    code: 'page_not_found',
    message: "Design {designId} has no pages because it's a Canva doc.",
  },
}
export const DesignPagesOffsetTooLargeErrorExample = {
  summary: 'The offset is outside the range of pages in the design',
  value: {
    code: 'offset_too_large',
    message: 'Offset {offset} is outside range of [1, {pageCount}]',
  },
}
export const InvalidOwnershipErrorExample = {
  summary: 'The ownership value is invalid',
  value: { code: 'invalid_field', message: 'Invalid ownership' },
}
export const InvalidSortByErrorExample = {
  summary: 'The sort_by value is invalid',
  value: { code: 'invalid_field', message: 'Invalid sort by value: {sortBy}' },
}
export const InvalidContinuationErrorExample = {
  summary: 'The continuation token is invalid',
  value: { code: 'bad_query_params', message: 'Invalid continuation: {continuation}' },
}
export const DesignTypeNotAvailableErrorExample = {
  summary: 'The design_types filter contains an unavailable design type',
  value: {
    code: 'invalid_field',
    message: "'design_types' contains a design type that isn't available: {designType}.",
  },
}
export const ListDesignsForbiddenErrorExample = {
  summary: 'Not allowed to access the design list',
  value: { code: 'permission_denied', message: 'Not allowed to access design list' },
}
export const UnableToFetchDesignsErrorExample = {
  summary: 'Unable to fetch designs',
  value: { code: 'bad_query_params', message: 'Unable to fetch designs' },
}
export const FindDocumentsForbiddenErrorExample = {
  summary: 'Not allowed to find documents',
  value: { code: 'permission_denied', message: 'Not allowed to find documents' },
}
export const DesignAccessForbiddenErrorExample = {
  summary: 'Not allowed to access the design',
  value: { code: 'permission_denied', message: 'Not allowed to access design' },
}
export const InProgressDesignGenerationJobExampleV2Example = {
  summary: 'In-progress design generation job',
  value: { job: { id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17', status: 'in_progress' } },
}
export const SuccessDesignGenerationJobExampleV2Example = {
  summary: 'Successfully completed design generation job',
  value: {
    job: {
      id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
      status: 'success',
      result: {
        design: {
          id: 'DAFVztcvd9z',
          title: 'SolarNow Seed Pitch',
          urls: {
            edit_url: 'https://www.canva.com/api/design/example/edit',
            view_url: 'https://www.canva.com/api/design/example/view',
          },
          thumbnail: {
            width: 800,
            height: 450,
            url: 'https://document-export.canva.com/example/thumbnail/0001.png?signature=example',
          },
          created_at: 1788768000,
          updated_at: 1788768000,
          page_count: 3,
        },
      },
    },
  },
}
export const ContentNotAllowedDesignGenerationJobExampleV2Example = {
  summary: 'Design generation rejected by content-safety checks',
  value: {
    job: {
      id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
      status: 'failed',
      error: {
        code: 'content_not_allowed',
        message:
          "The design couldn't be generated because the request didn't meet Canva's content guidelines.",
      },
    },
  },
}
export const FailedDesignGenerationJobExampleV2Example = {
  summary: 'Design generation failed',
  value: {
    job: {
      id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
      status: 'failed',
      error: {
        code: 'generation_failed',
        message: "The design couldn't be generated. Please try again.",
      },
    },
  },
}
export const InvalidDesignGenerationRequestErrorV2Example = {
  summary: 'The request contains an invalid field',
  value: {
    code: 'invalid_field',
    message: 'The presentation outline can only be used with the presentation design type.',
  },
}
export const InvalidDesignGenerationInputErrorV2Example = {
  summary: 'An attachment is invalid or unsupported',
  value: {
    code: 'invalid_field',
    message: 'The specified attachment must identify a supported image or brand template.',
  },
}
export const TooManyDesignGenerationInputsErrorV2Example = {
  summary: 'Too many generation inputs',
  value: {
    code: 'invalid_field',
    message: 'At most 20 inputs are allowed across images and brand_templates combined.',
  },
}
export const UnsupportedDesignGenerationTypeErrorV2Example = {
  summary: "The design type isn't supported for generation",
  value: {
    code: 'invalid_field',
    message: 'Design generation supports doc, presentation, and whiteboard presets.',
  },
}
export const DesignGenerationNotAvailableErrorV2Example = {
  summary: "Design generation isn't available to the user",
  value: { code: 'permission_denied', message: "Design generation isn't available for this user." },
}
export const DesignGenerationInputForbiddenErrorV2Example = {
  summary: "The user can't access an attachment",
  value: {
    code: 'permission_denied',
    message: "The user doesn't have access to the specified attachment.",
  },
}
export const DesignGenerationInputNotFoundErrorV2Example = {
  summary: "An attachment wasn't found",
  value: { code: 'not_found', message: "The specified attachment wasn't found." },
}
export const InvalidDesignGenerationJobIdErrorV2Example = {
  summary: 'The job ID is invalid',
  value: { code: 'invalid_field', message: 'The design generation job ID is invalid.' },
}
export const DesignGenerationJobForbiddenErrorV2Example = {
  summary: "The caller didn't create this job",
  value: {
    code: 'permission_denied',
    message: "The user doesn't have access to this design generation job.",
  },
}
export const DesignGenerationJobNotFoundErrorV2Example = {
  summary: "The job wasn't found",
  value: { code: 'not_found', message: "The design generation job wasn't found." },
}
export const AcceptedDesignGenerationJobExampleV2Example = {
  summary: 'Accepted job',
  value: { job: { id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17', status: 'in_progress' } },
}
export const JobIdInvalidErrorExample = {
  summary: 'The job ID is invalid',
  value: { code: 'bad_request_params', message: 'The jobId is invalid.' },
}
export const JobNotCreatedViaConnectApiErrorExample = {
  summary: 'The job is not created via Connect API',
  value: { code: 'invalid_request', message: 'The job is not created via Connect API.' },
}
export const DesignImportJobNotCreatorErrorExample = {
  summary: 'Calling user was not the creator of the design import job',
  value: {
    code: 'permission_denied',
    message: 'Calling user was not the creator of the design import job',
  },
}
export const GetJobStatusNotAllowedErrorExample = {
  summary: 'Not allowed to get the job status',
  value: { code: 'permission_denied', message: 'Not allowed to get the job status.' },
}
export const JobIdNotFoundErrorExample = {
  summary: 'Job ID not found',
  value: { code: 'not_found', message: 'Job ID {jobId} not found' },
}
export const JobNotFoundErrorExample = {
  summary: 'Job not found',
  value: { code: 'not_found', message: 'Job {jobId} not found' },
}
export const JobWithIdNotFoundErrorExample = {
  summary: 'Job with ID not found',
  value: { code: 'not_found', message: 'Job with Id {jobId} not found' },
}
export const DesignImportAlreadyInProgressErrorExample = {
  summary: 'A design import for the URL is already in progress',
  value: { code: 'invalid_request', message: 'Design import for url {url} already in progress' },
}
export const JobNotCreatorErrorExample = {
  summary: 'Calling user was not the creator of the job',
  value: { code: 'permission_denied', message: 'Calling user was not the creator of the job' },
}
export const DesignCreationThrottledErrorExample = {
  summary: 'Design creation throttling threshold reached',
  value: {
    code: 'too_many_requests',
    message: 'You have reached the design creation throttling threshold.',
  },
}
export const InProgressDesignImportJobExampleExample = {
  summary: 'In progress job',
  value: { job: { id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8', status: 'in_progress' } },
}
export const SuccessDesignImportJobExampleExample = {
  summary: 'Successfully completed job',
  value: {
    job: {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'success',
      result: {
        designs: [
          {
            id: 'DAGQm2AkzOk',
            title: 'My Awesome Design',
            thumbnail: { width: 376, height: 531, url: 'https://document-export.canva.com/...' },
            urls: {
              edit_url: 'https://www.canva.com/api/design/...',
              view_url: 'https://www.canva.com/api/design/...',
            },
            created_at: 1726198998,
            updated_at: 1726199000,
          },
        ],
      },
    },
  },
}
export const FailedDesignImportJobExampleExample = {
  summary: 'Failed job',
  value: {
    job: {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'failed',
      error: {
        code: 'invalid_file',
        message: 'Document could not be imported because the file is corrupt.',
      },
    },
  },
}
export const InProgressImageToDesignImportJobExampleExample = {
  summary: 'In progress image-to-design import job',
  value: { job: { id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17', status: 'in_progress' } },
}
export const SuccessImageToDesignImportJobExampleExample = {
  summary: 'Successfully completed image-to-design import job',
  value: {
    job: {
      id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
      status: 'success',
      result: {
        design: {
          id: 'DAFVztcvd9z',
          title: 'My Image Design',
          thumbnail: { width: 800, height: 600, url: 'https://document-export.canva.com/...' },
          urls: {
            edit_url: 'https://www.canva.com/design/DAFVztcvd9z/edit',
            view_url: 'https://www.canva.com/design/DAFVztcvd9z/view',
          },
          created_at: 1726198998,
          updated_at: 1726199000,
        },
      },
    },
  },
}
export const FailedImageToDesignImportJobExampleExample = {
  summary: 'Failed image-to-design import job',
  value: {
    job: {
      id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
      status: 'failed',
      error: {
        code: 'internal_error',
        message: 'An unexpected error occurred while converting the image. Please try again.',
      },
    },
  },
}
export const UnsupportedAssetErrorExample = {
  summary: 'The provided asset is not a supported image type',
  value: {
    code: 'unsupported_asset',
    message:
      "'asset_id' must refer to an asset of one of the following types: png, jpeg, gif, webp, heic, heif, avif, tiff, jp2, jpx, jpm, jxr.",
  },
}
export const InvalidDesignTypeErrorExample = {
  summary: 'The requested preset design type is not available.',
  value: { code: 'bad_request_body', message: "Design type '{name}' is invalid." },
}
export const MissingAccessTokenErrorExample = {
  summary: 'Access token is missing from the request',
  value: { code: 'invalid_request', message: 'Access token is missing from the request.' },
}
export const MissingClientCredentialsErrorExample = {
  summary: 'Client credentials are missing from the request',
  value: { code: 'invalid_request', message: 'Client credentials are missing from the request.' },
}
export const MissingClientCredentialsOrBodyAuthErrorExample = {
  summary: 'Client credentials or body auth are missing from the request',
  value: {
    code: 'invalid_client',
    message: 'Client credentials or body auth are missing from the request.',
  },
}
export const UserRoleRequiredErrorExample = {
  summary: 'Request must be made on behalf of a user',
  value: { code: 'user_role_required', message: 'This request must be made on behalf of a user.' },
}
export const InvalidClientErrorExample = {
  summary: 'The OAuth client credentials are invalid',
  value: { code: 'invalid_client', message: 'Client {clientId} not available' },
}
export const MissingScopeErrorExample = {
  summary: 'The required OAuth scope is missing',
  value: { code: 'missing_scope', message: 'Missing scopes: {scopes}' },
}
export const TooManyRequestsErrorExample = {
  summary: 'Rate limit exceeded',
  value: { code: 'too_many_requests', message: 'Too many requests to {operation}' },
}
export const EndpointNotFoundErrorExample = {
  summary: 'The requested endpoint was not found',
  value: { code: 'endpoint_not_found', message: 'Unknown endpoint {method} {path}' },
}
export const BadRequestFieldErrorExample = {
  summary: 'The request field does not match expected format',
  value: {
    code: 'invalid_request',
    message: '{fieldValue} does not match expected format for {fieldName}',
  },
}
export const MissingRequiredHeaderErrorExample = {
  summary: 'A required header is missing',
  value: { code: 'invalid_request', message: 'missing required header {headerName}' },
}
export const ContentTypeHeaderValueMissingExample = {
  summary: 'Content-Type header is missing',
  value: { code: 'invalid_header_value', message: 'Content-Type header is missing for {path}' },
}
export const ContentTypeHeaderValueInvalidExample = {
  summary: 'Content-Type header is invalid',
  value: {
    code: 'invalid_header_value',
    message: 'Content-Type {contentType} is invalid for {path}',
  },
}
export const MalformedAuthorizationHeaderComponentsExample = {
  summary: 'Authorization header has wrong number of components',
  value: {
    code: 'invalid_access_token',
    message: 'Malformed Authorization header: wrong number of components',
  },
}
export const MalformedAuthorizationHeaderModeExample = {
  summary: 'Authorization header has invalid mode',
  value: { code: 'invalid_access_token', message: 'Malformed Authorization header: invalid mode' },
}
export const TokenIntrospectionFailedExample = {
  summary: "Token couldn't be introspected",
  value: { code: 'invalid_access_token', message: "Token couldn't be introspected" },
}
export const RevokedAccessTokenExample = {
  summary: 'Access token is revoked',
  value: { code: 'revoked_access_token', message: 'Access token is revoked' },
}
export const ValidatingClientFailedExample = {
  summary: 'Validating client failed',
  value: { code: 'unauthorized_client', message: 'Validating client failed for {clientAppId}' },
}
export const ValidatingClientFailedWithCodeExample = {
  summary: 'Validating client failed with error code',
  value: {
    code: 'unauthorized_client',
    message: 'Validating client failed for {clientAppId}: {errorCode}',
  },
}
export const ClientSecretInvalidErrorExample = {
  summary: 'Client secret is invalid',
  value: { code: 'invalid_client', message: 'Client secret is invalid for {clientAppId}' },
}
export const InvalidClientCredentialsBase64EncodingExample = {
  summary: 'Could not decode the base64 value for client credentials',
  value: { code: 'invalid_request', message: 'Credentials could not be decoded from base64' },
}
export const InvalidClientCredentialsValueExample = {
  summary: 'Number of column-separated components in the base64 value is not 2',
  value: { code: 'invalid_request', message: 'Malformed encoded client ID and secret' },
}
export const InvalidAccessTokenExample = {
  summary: 'Access token could not be decoded or signature could not be verified.',
  value: { code: 'invalid_access_token', message: 'Access token is invalid' },
}
export const MissingAuthorizationHeaderExample = {
  summary: 'Missing Authorization header',
  value: { code: 'invalid_access_token', message: 'Missing Authorization header' },
}
export const MalformedAuthorizationHeaderExample = {
  summary: 'Malformed Authorization header',
  value: { code: 'invalid_access_token', message: 'Malformed Authorization header' },
}
export const ThrottledTooManyRequestsExample = {
  summary: 'Throttled because too many requests',
  value: { code: 'too_many_requests', message: 'Throttled because too many requests' },
}
export const FailedToReadRequestBodyExample = {
  summary: 'Failed to read request body',
  value: { code: 'bad_request_body', message: 'Failed to read request body' },
}
export const ExpectedIntegerQueryParamExample = {
  summary: 'Expected integer for query parameter',
  value: {
    code: 'bad_query_params',
    message: 'Expected integer for query parameter `{key}` but found {value}',
  },
}
export const ExpectedLongQueryParamExample = {
  summary: 'Expected long for query parameter',
  value: {
    code: 'bad_query_params',
    message: 'Expected long for query parameter `{key}` but found {value}',
  },
}
export const ExpectedLongListQueryParamExample = {
  summary: 'Expected long list for query parameter',
  value: {
    code: 'bad_query_params',
    message: 'Expected long list for query parameter `{key}` but found {value}',
  },
}
export const TooManyQueryParamValuesExample = {
  summary: 'Expected 1 query parameter but found multiple',
  value: {
    code: 'bad_query_params',
    message: 'Expected 1 query parameter {key} but found {count}',
  },
}
export const MissingRequiredQueryParamExample = {
  summary: 'Missing required query parameter',
  value: { code: 'bad_query_params', message: 'Missing required query parameter: {key}' },
}
export const ConfidentialClientCorsErrorExample = {
  summary: 'Confidential clients must not authenticate via CORS requests',
  value: {
    code: 'unauthorized_client',
    message: 'Confidential clients must not authenticate via CORS requests',
  },
}
export const InvalidUriErrorExample = {
  summary: 'The request URI could not be parsed',
  value: { code: 'bad_request_params', message: 'Invalid URI: {uri}' },
}
export const InvalidOriginErrorExample = {
  summary: 'The Origin header could not be parsed',
  value: { code: 'bad_request_params', message: 'Invalid Origin: {origin}' },
}
export const InvalidIdsErrorExample = {
  summary: 'One or more IDs could not be deobfuscated',
  value: { code: 'invalid_field', message: 'Invalid Ids: {ids}' },
}
export const IntegrationAccessDeniedErrorExample = {
  summary: 'Not allowed to access the integration',
  value: {
    code: 'permission_denied',
    message: 'Not allowed to access integration with client id {clientId}',
  },
}
export const EndpointNoLongerAvailableErrorExample = {
  summary: 'This endpoint is no longer available',
  value: { code: 'endpoint_gone', message: 'This endpoint is no longer available' },
}
export const InProgressExportJobExampleExample = {
  summary: 'In progress job',
  value: { job: { id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8', status: 'in_progress' } },
}
export const SuccessExportJobExampleExample = {
  summary: 'Successfully completed job',
  value: {
    job: {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'success',
      urls: ['https://export-download.canva.com/...'],
    },
  },
}
export const FailedExportJobExampleExample = {
  summary: 'Failed job',
  value: {
    job: {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'failed',
      error: {
        code: 'license_required',
        message: "User doesn't have the required license to export in PRO quality.",
      },
    },
  },
}
export const ExportInvalidDesignIdErrorExample = {
  summary: 'Request design ID does not match expected format.',
  value: {
    code: 'invalid_request',
    message: '{designId} does not match expected format for designId',
  },
}
export const UnsupportedDesignTypeExample = {
  summary: 'Export not supported for this design type.',
  value: {
    code: 'bad_request_body',
    message: '{formatType} export not supported for this design type',
  },
}
export const SvgExportUnavailableErrorExample = {
  summary: 'SVG export is currently unavailable.',
  value: { code: 'feature_not_available', message: 'SVG Export is currently unavailable' },
}
export const ClientThrottleErrorExample = {
  summary: 'Too many requests for client.',
  value: { code: 'too_many_requests', message: 'Too many export requests for client' },
}
export const ClientDailyThrottleErrorExample = {
  summary: 'Too many daily requests for client.',
  value: { code: 'too_many_requests', message: 'Too many daily export requests for client' },
}
export const UserThrottleErrorExample = {
  summary: 'Too many requests for user.',
  value: { code: 'too_many_requests', message: 'Too many export requests for user' },
}
export const UserDailyThrottleErrorExample = {
  summary: 'Too many daily requests for user.',
  value: { code: 'too_many_requests', message: 'Too many daily export requests for user' },
}
export const DesignThrottleErrorExample = {
  summary: 'Too many requests for design.',
  value: { code: 'too_many_requests', message: 'Too many export requests for design' },
}
export const ExportJobPermissionDeniedErrorExample = {
  summary: 'Not allowed to access export job.',
  value: { code: 'permission_denied', message: 'Not allowed to access export job' },
}
export const ExportJobExpiredErrorExample = {
  summary: 'Export job result has expired.',
  value: { code: 'not_found', message: 'export job result has expired' },
}
export const ExportJobResultPermissionDeniedErrorExample = {
  summary: 'Not allowed to access export job result.',
  value: { code: 'permission_denied', message: 'Not allowed to access export job result' },
}
export const UnsupportedFormatErrorExample = {
  summary: 'Export format not supported for requested page(s).',
  value: {
    code: 'bad_request_body',
    message: '{formatType} export not supported for requested page(s) [{pageNumbers}]',
  },
}
export const InvalidPageRangeErrorExample = {
  summary: 'Requested invalid page range for design.',
  value: {
    code: 'bad_request_body',
    message: 'Requested page(s) [{badPageNumbers}] of a design with {maxPageNumber} page(s)',
  },
}
export const TransparentBackgroundNotAllowedErrorExample = {
  summary: "User's plan does not allow exporting PNGs with transparent background.",
  value: {
    code: 'bad_request_params',
    message: 'Users on the Canva Free plan can not export PNGs with transparent background.',
  },
}
export const LicenseRequiredErrorExample = {
  summary: "User doesn't have the required license to export in PRO quality.",
  value: {
    code: 'license_required',
    message: "User doesn't have the required license to export in PRO quality",
  },
}
export const ExportDesignNotFoundErrorExample = {
  summary: 'Design not found.',
  value: { code: 'design_not_found', message: "Design with id '{designId}' not found" },
}
export const DesignPermissionDeniedErrorExample = {
  summary: 'Not allowed to access design.',
  value: { code: 'permission_denied', message: 'Not allowed to access design with id {designId}' },
}
export const PrintPartnerUnsupportedDesignTypeErrorExample = {
  summary: 'Print partner export not supported for this design type.',
  value: {
    code: 'bad_request_body',
    message: 'Print partner export not supported for this design type',
  },
}
export const PrintPartnerUnsupportedDesignErrorExample = {
  summary: 'Print partner export not supported for this design.',
  value: {
    code: 'bad_request_body',
    message: 'Print partner export not supported for this design',
  },
}
export const PrintPartnerExportForbiddenExample = {
  summary: 'Client does not have permission to create a Print Partner export.',
  value: {
    code: 'permission_denied',
    message: 'Client does not have permission to create a Print Partner export',
  },
}
export const ExportScaleFactorOutsideRangeErrorExample = {
  summary: 'Requested dimensions exceed expected bounds.',
  value: { code: 'bad_request_body', message: 'Requested dimensions exceed expected bounds' },
}
export const ResourceUnavailableErrorExample = {
  summary: 'One or more of the resources in the design did not upload properly.',
  value: {
    code: 'permission_denied',
    message: 'One or more of the resources in the design did not upload properly',
  },
}
export const EmbeddedMediaErrorExample = {
  summary: 'The design contains embedded media that no longer work.',
  value: {
    code: 'permission_denied',
    message: 'The design contains embedded media that no longer work',
  },
}
export const InvalidItemIdErrorExample = {
  summary: 'The item ID does not match any known ID format.',
  value: { code: 'invalid_field', message: 'The item id `{value}` is invalid' },
}
export const InvalidFolderIdErrorExample = {
  summary: 'The provided ID is not a valid folder ID.',
  value: { code: 'invalid_field', message: 'The folder id `{value}` is invalid' },
}
export const FolderNotFoundErrorExample = {
  summary: 'The folder was not found',
  value: { code: 'folder_not_found', message: 'Folder not found' },
}
export const ParentFolderNotFoundErrorExample = {
  summary: 'The parent folder was not found',
  value: { code: 'folder_not_found', message: 'Parent folder not found' },
}
export const FolderAccessNotAllowedErrorExample = {
  summary: 'Not allowed to access the folder',
  value: { code: 'permission_denied', message: '{message}' },
}
export const TargetFolderSizeLimitReachedErrorExample = {
  summary: 'The target folder has reached its size limit',
  value: { code: 'quota_exceeded', message: 'Target folder has reached size limit' },
}
export const ListItemsInvalidContinuationErrorExample = {
  summary: 'The provided continuation token is invalid',
  value: { code: 'bad_query_params', message: '{message}' },
}
export const FolderInvalidRequestParametersErrorExample = {
  summary: 'The request parameters are invalid',
  value: { code: 'bad_request_body', message: 'Invalid request parameters' },
}
export const RootFolderNotSupportedErrorExample = {
  summary: 'The root ID is an alias, not a folder',
  value: {
    code: 'bad_request_params',
    message: "The 'root' ID is an alias to list items without a folder. It's not a folder.",
  },
}
export const UploadsFolderNotAllowedErrorExample = {
  summary: 'The operation is not allowed on the uploads folder',
  value: { code: 'permission_denied', message: "{method} is not allowed on the 'uploads' folder." },
}
export const ToFolderSameAsItemErrorExample = {
  summary: "The destination folder can't be the same as the item being moved",
  value: {
    code: 'bad_request_params',
    message: "'to_folder_id' and 'item_id' cannot be the same.",
  },
}
export const MoveUploadsFolderNotAllowedErrorExample = {
  summary: 'Not allowed to move the Uploads folder',
  value: { code: 'permission_denied', message: 'Not allowed to move the Uploads folder.' },
}
export const ToFolderNotFoundErrorExample = {
  summary: 'The destination folder was not found',
  value: { code: 'folder_not_found', message: 'To folder {folderId} not found' },
}
export const ItemInMultipleFoldersErrorExample = {
  summary: 'The item exists in multiple folders',
  value: {
    code: 'item_in_multiple_folders',
    message:
      'The item lives in multiple folders. Please move it to the new folder via Canva Desktop App or Canva in a browser.',
  },
}
export const SharedDesignNotAllowedInRootErrorExample = {
  summary: 'Shared designs are not allowed in the root folder',
  value: {
    code: 'permission_denied',
    message: 'Shared designs are not allowed in the root folder',
  },
}
export const FolderItemNotFoundErrorExample = {
  summary: 'The folder item was not found',
  value: { code: 'not_found', message: "Folder item '{itemId}' not found" },
}
export const FolderItemAccessNotAllowedErrorExample = {
  summary: 'Not allowed to access the folder item',
  value: { code: 'permission_denied', message: "Not allowed to access folder item '{itemId}'" },
}
export const ModelCapacityReachedExample = {
  summary: 'The requested image generation model has reached capacity',
  value: {
    code: 'model_capacity_reached',
    message:
      'The requested model has reached capacity. Try again later or choose a different model.',
  },
}
export const ImageGenerationNotEnabledErrorExample = {
  summary: 'Image generation is not enabled for this client',
  value: { code: 'permission_denied', message: 'Image generation is not enabled' },
}
export const ImageGenerationJobNotFoundErrorExample = {
  summary: 'The image generation job was not found',
  value: { code: 'not_found', message: 'Image generation job not found: {jobId}' },
}
export const InProgressImageTransformationJobExampleExample = {
  summary: 'In progress job',
  value: { job: { id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72', status: 'in_progress' } },
}
export const SuccessImageTransformationJobExampleExample = {
  summary: 'Successfully completed job',
  value: {
    job: {
      status: 'success',
      result: {
        asset: {
          id: 'Msd59349ff',
          type: 'image',
          name: 'My Awesome Upload with the background removed',
          tags: ['image', 'holiday', 'best day ever'],
          owner: { user_id: 'oU123456AbCdE', team_id: 'oB123456AbCdE' },
          created_at: 1377396000,
          updated_at: 1692928800,
          thumbnail: {
            width: 595,
            height: 335,
            url: 'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
          },
        },
        url: 'https://media-transformation.canva.com/Vczz9/zF9vzVtdADc/result.png?<query-string>',
      },
    },
  },
}
export const FailedImageTransformationJobExampleExample = {
  summary: 'Failed job',
  value: {
    job: {
      status: 'failed',
      error: {
        code: 'no_foreground_found',
        message:
          'No foreground subject was found in the image, so there is no background to remove.',
      },
    },
  },
}
export const UnsupportedAssetTypeErrorExample = {
  summary: 'The asset is not an image asset',
  value: { code: 'unsupported_content_type', message: 'Asset is not an image asset: {assetId}' },
}
export const AssetNotReadyErrorExample = {
  summary: "The asset is still being uploaded, so it can't be transformed yet",
  value: {
    code: 'asset_not_ready',
    message: 'Asset is still being uploaded and has no image to transform yet: {assetId}',
  },
}
export const ImageTransformationNotEnabledErrorExample = {
  summary: 'Image transformation is not enabled for this client',
  value: { code: 'permission_denied', message: 'Image transformation is not enabled' },
}
export const ImageTransformationJobNotFoundErrorExample = {
  summary: 'The image transformation job was not found',
  value: { code: 'not_found', message: 'Image transformation job not found: {jobId}' },
}
export const InvalidMergeJobTypeErrorExample = {
  summary: 'Invalid merge job type',
  value: { code: 'invalid_request', message: 'Invalid merge job type: {jobType}' },
}
export const MergeJobNotFoundErrorExample = {
  summary: 'Merge job not found',
  value: { code: 'not_found', message: "Merge job '{jobId}' not found" },
}
export const MergeJobForbiddenErrorExample = {
  summary: 'Not allowed to access this merge job',
  value: { code: 'permission_denied', message: 'Not allowed to access this merge job' },
}
export const MergeDesignNotFoundErrorExample = {
  summary: 'Design not found for merge operation',
  value: { code: 'not_found', message: "Design '{designId}' not found" },
}
export const DesignForbiddenErrorExample = {
  summary: 'Not allowed to access design',
  value: { code: 'permission_denied', message: "Not allowed to access design '{designId}'" },
}
export const InvalidPageNumberErrorExample = {
  summary: 'Invalid page number',
  value: {
    code: 'bad_request_params',
    message: 'Page number {pageNumber} is out of range (design has {totalPages} pages)',
  },
}
export const OperationNotSupportedErrorExample = {
  summary: 'Operation not supported',
  value: { code: 'bad_request_params', message: '{message}' },
}
export const UnsupportedPageTypeErrorExample = {
  summary: 'Unsupported page type',
  value: {
    code: 'bad_request_params',
    message:
      "Source design '{designId}' has unsupported page type: {pageType}. Only fixed pages are supported.",
  },
}
export const UnsupportedDocumentTypeErrorExample = {
  summary: 'Unsupported document type',
  value: {
    code: 'bad_request_params',
    message: "Design '{designId}' has unsupported document type: {documentType}.",
  },
}
export const InvalidOperationErrorExample = {
  summary: 'Invalid operation',
  value: { code: 'bad_request_params', message: 'Invalid operation: {message}' },
}
export const RequestTooLargeErrorExample = {
  summary: 'Request too large',
  value: {
    code: 'bad_request_params',
    message:
      'The request size exceeds the maximum allowed limit. Try reducing the number of pages per request, using simpler page content, or splitting into multiple smaller operations.',
  },
}
export const UnauthorizedPrivateResourceErrorExample = {
  summary: 'Unauthorized access to private resource',
  value: {
    code: 'permission_denied',
    message: "Source design contains private resources that you don't have access to.",
  },
}
export const InvalidTokenErrorExample = {
  summary: 'The token supplied is neither an access token nor a refresh token.',
  value: { code: 'bad_request_params', message: 'Token is neither an access or refresh token' },
}
export const InvalidRequestErrorExample = {
  summary: 'The request is invalid.',
  value: { code: 'invalid_request', message: 'Invalid request' },
}
export const UnauthorizedClientErrorExample = {
  summary: 'The client must be authenticated using basic auth or body parameters.',
  value: {
    code: 'unauthorized_client',
    message: 'The client must either be authenticated using basic auth or body parameters.',
  },
}
export const InvalidRefreshTokenExample = {
  summary: 'The refresh token is invalid.',
  value: { code: 'invalid_grant', message: 'Invalid refresh token' },
}
export const ClientIdBodyParamMultipleValuesExample = {
  summary: 'client_id body parameter has multiple values',
  value: { code: 'invalid_field', message: 'client_id body param must have a single value' },
}
export const ClientIdBodyParamBlankExample = {
  summary: 'client_id body parameter is blank or empty',
  value: { code: 'invalid_field', message: 'client_id body param must not be blank or empty' },
}
export const ClientSecretBodyParamMultipleValuesExample = {
  summary: 'client_secret body parameter has multiple values',
  value: { code: 'invalid_field', message: 'client_secret body param must have a single value' },
}
export const ClientIdBasicAuthParamBlankExample = {
  summary: 'client_id basic auth parameter is blank or empty',
  value: {
    code: 'invalid_field',
    message: 'client_id basic auth parameter must not be blank or empty',
  },
}
export const SecretBasicAuthParamBlankExample = {
  summary: 'secret basic auth parameter is blank or empty',
  value: {
    code: 'invalid_field',
    message: 'secret basic auth parameter must not be blank or empty',
  },
}
export const BadRequestBodyTooLargeExample = {
  summary: 'Request body too large',
  value: { code: 'bad_request_body', message: 'Request body too large' },
}
export const ClientSecretInvalidExample = {
  summary: 'Client secret is invalid (Unauthorized)',
  value: { code: 'invalid_access_token', message: 'Client secret is invalid for {clientAppId}' },
}
export const AccessTokenMissingExample = {
  summary: 'Access token is missing',
  value: { code: 'invalid_access_token', message: 'Access token is missing' },
}
export const TokenExchangeInvalidRequestExample = {
  summary: 'The token exchange request is invalid.',
  value: { code: 'invalid_request', message: '{description}' },
}
export const TokenExchangeInvalidClientExample = {
  summary: 'The client credentials are invalid.',
  value: { code: 'invalid_client', message: '{description}' },
}
export const TokenExchangeInvalidGrantExample = {
  summary: 'The provided authorization grant is invalid, expired, or revoked.',
  value: { code: 'invalid_grant', message: '{description}' },
}
export const TokenExchangeUnauthorizedClientExample = {
  summary: 'The client is not authorized to use this grant type.',
  value: { code: 'unauthorized_client', message: '{description}' },
}
export const TokenExchangeUnauthorizedUserExample = {
  summary: 'The user is not authorized.',
  value: { code: 'unauthorized_user', message: '{description}' },
}
export const TokenExchangeUnsupportedGrantTypeExample = {
  summary: 'The grant type is not supported.',
  value: { code: 'unsupported_grant_type', message: '{description}' },
}
export const TokenExchangeInvalidScopeExample = {
  summary: 'The requested scope is invalid, unknown, or malformed.',
  value: { code: 'invalid_scope', message: '{description}' },
}
export const TooManyTokenExchangeRequestsExample = {
  summary: 'Too many token exchange requests.',
  value: { code: 'too_many_requests', message: 'Too many {grantType} requests' },
}
export const InProgressResizeJobExampleExample = {
  summary: 'In progress job',
  value: { job: { id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72', status: 'in_progress' } },
}
export const SuccessResizeJobExampleExample = {
  summary: 'Successfully completed job',
  value: {
    job: {
      id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72',
      status: 'success',
      result: {
        design: {
          id: 'DAGirp_1ZUA',
          title: 'My summer holiday',
          thumbnail: {
            width: 595,
            height: 335,
            url: 'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
          },
          urls: {
            edit_url: 'https://www.canva.com/design/DAGhRehVa2c/0L_1s4UXSpZhls8EtPaRKw/edit',
            view_url: 'https://www.canva.com/design/DAGhRehVa2c/0L_1s4UXSpZhls8EtPaRKw/view',
          },
          created_at: 1742856750,
          updated_at: 1742856752,
          page_count: 5,
        },
        trial_information: {
          uses_remaining: 0,
          upgrade_url: 'https://www.canva.com/?tailoringUpsellDialog=GENERIC_C4W',
        },
      },
    },
  },
}
export const FailedResizeJobExampleExample = {
  summary: 'Failed job',
  value: {
    job: {
      id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72',
      status: 'failed',
      error: { code: 'design_resize_error', message: 'Failed to resize the design' },
    },
  },
}
export const UnsupportedDesignTypeErrorExample = {
  summary: 'Unsupported design type',
  value: {
    code: 'bad_request_params',
    message: "Canva designs can't be resized to the selected design type: `{designTypeName}`",
  },
}
export const MissingResizeCapabilityErrorExample = {
  summary: "The user's plan does not include the resize feature",
  value: {
    code: 'permission_denied',
    message: 'Not allowed to access createDesignResizeJob, requires one of capabilities [resize].',
  },
}
export const InvalidDesignTypeInputErrorExample = {
  summary: 'The design type must be custom or preset',
  value: {
    code: 'bad_request_params',
    message:
      'Invalid design type provided. Design type must be one of custom or preset, but was {designType}',
  },
}
export const DimensionsBelowMinimumErrorExample = {
  summary: 'The requested dimensions are below the minimum size',
  value: {
    code: 'invalid_request',
    message: 'width or height cannot be less than {minDimension}px',
  },
}
export const DimensionsAboveMaximumErrorExample = {
  summary: 'The requested dimensions are above the maximum size',
  value: {
    code: 'invalid_request',
    message: 'width or height cannot be more than {maxDimension}px',
  },
}
export const AreaAboveMaximumErrorExample = {
  summary: 'The requested dimensions exceed the maximum design area',
  value: {
    code: 'invalid_request',
    message: 'width and height is above the maximum allowed area for a design',
  },
}
export const DesignNotResizableErrorExample = {
  summary: "The design can't be resized to the desired type",
  value: {
    code: 'bad_request_params',
    message: "The Canva design provided can't be resized to the desired type",
  },
}
export const PageIndexOutOfBoundsErrorExample = {
  summary: 'The page number is out of bounds',
  value: { code: 'bad_request_params', message: 'The page number provided is out of bounds.' },
}
export const ResponsivePagesNotSupportedErrorExample = {
  summary: "Responsive pages can't be resized",
  value: {
    code: 'bad_request_params',
    message: 'Responsive type pages are not supported to Magic Resize',
  },
}
export const ControlledPagesNotSupportedErrorExample = {
  summary: "Controlled pages can't be resized",
  value: {
    code: 'bad_request_params',
    message: 'Controlled type pages are not supported to Magic Resize',
  },
}
export const ResizeDesignNotFoundErrorExample = {
  summary: 'The design to resize was not found',
  value: { code: 'design_not_found', message: "Design with id '{designId}' not found" },
}
export const DesignResizeNotAllowedErrorExample = {
  summary: 'Not allowed to resize the design',
  value: {
    code: 'permission_denied',
    message: 'Not allowed to resize document with ID {designId}',
  },
}
export const ResizeJobNotFoundErrorExample = {
  summary: 'The design resize job was not found',
  value: { code: 'not_found', message: 'Job {jobId} not found' },
}
export const FeatureQuotaExceededErrorExample = {
  summary: 'Feature quota exceeded',
  value: {
    code: 'quota_exceeded',
    message:
      'Free resize quota has been exceeded. Present the `upsell_url` to the user and prompt them to upgrade their Canva account to continue using the resize feature.',
    upsell_url: '{upsellUrl}',
  },
}
export const UserNotFoundErrorExample = {
  summary: 'The user was not found.',
  value: { code: 'user_not_found', message: 'User not found' },
}
