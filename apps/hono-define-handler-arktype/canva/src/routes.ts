import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CreditQuotaUsageSummarySchema = type({
  'used_percentage?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
  ).describe(
    "The percentage of the caller's credit quota that has been consumed in the current\nbilling interval, from 0 to 100.",
  ),
  'resets_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Unix timestamp (seconds from the Unix epoch) of when the credit quota resets for\nthe caller.',
    ),
  'using_bonus_credits?': type('boolean').describe(
    'Whether the caller is currently consuming bonus credits (credits beyond their base\nplan allocation).',
  ),
}).describe("A summary of the caller's credit quota usage at the time of the request.")

export type CreditQuotaUsageSummary = typeof CreditQuotaUsageSummarySchema.infer

export const CreditQuotaSuccessInfoSchema = type(CreditQuotaUsageSummarySchema)
  .and(
    type({
      'usage_review_link?': type('string').describe(
        'A URL to the Canva credit usage dashboard where the caller can review their\ncurrent credit consumption. Not present if unavailable.',
      ),
    }),
  )
  .describe('Credit quota usage information returned on a successful generation request.')

export type CreditQuotaSuccessInfo = typeof CreditQuotaSuccessInfoSchema.infer

export const CreditQuotaErrorInfoSchema = type(CreditQuotaUsageSummarySchema)
  .and(
    type({
      'upgrade_url?': type('string').describe(
        "URL built from the user's current plan and eligibility for an AI pass. Not present\nif no upgrade path is available (e.g. already on highest plan or ineligible for AI pass).",
      ),
      'cooldown_ends_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Unix timestamp (seconds from the Unix epoch) of when the cooldown period ends. Only\nset when `code` is `credit_quota_cooldown`. Not present for `credit_quota_exceeded`\nerrors.',
        ),
      is_admin: type('boolean').describe(
        'Whether the caller is a team admin. Allows clients to tailor error messaging\n(e.g. "contact your admin" vs "upgrade your plan").',
      ),
      'generation_pending?': type('boolean').describe(
        'True if another generation is currently in flight and consuming quota. Only\nmeaningful for paid users with cooldown enabled. Not present for free users where this\ncannot be determined.',
      ),
    }),
  )
  .describe(
    'Credit quota information returned when a request is rejected due to quota exhaustion\nor a cooldown period.',
  )

export type CreditQuotaErrorInfo = typeof CreditQuotaErrorInfoSchema.infer

export const ErrorCodeSchema = type
  .enumerated(
    'internal_error',
    'invalid_field',
    'invalid_header_value',
    'permission_denied',
    'too_many_requests',
    'not_found',
    'bad_request_body',
    'bad_http_method',
    'bad_request_params',
    'bad_query_params',
    'user_role_required',
    'endpoint_not_found',
    'endpoint_gone',
    'unsupported_version',
    'invalid_access_token',
    'revoked_access_token',
    'missing_field',
    'missing_scope',
    'invalid_grant',
    'invalid_request',
    'invalid_client',
    'unauthorized_client',
    'unsupported_grant_type',
    'invalid_scope',
    'invalid_basic_header',
    'invalid_file_format',
    'quota_exceeded',
    'credit_quota_exceeded',
    'credit_quota_cooldown',
    'app_credit_quota_exceeded',
    'unsupported_content_type',
    'request_too_large',
    'model_capacity_reached',
    'folder_not_found',
    'item_in_multiple_folders',
    'asset_not_found',
    'unsupported_asset',
    'asset_not_ready',
    'max_limit_reached',
    'permission_not_found',
    'permission_exists',
    'unauthorized_user',
    'user_not_found',
    'user_not_eligible',
    'group_not_found',
    'app_not_found',
    'app_has_non_draft_versions',
    'invalid_status_transition',
    'translation_validation_failed',
    'content_not_found',
    'doctype_not_found',
    'design_not_found',
    'offset_too_large',
    'page_not_found',
    'design_or_comment_not_found',
    'design_or_thread_not_found',
    'review_dismissed',
    'design_type_not_found',
    'team_not_found',
    'team_is_default',
    'comment_not_found',
    'too_many_comments',
    'too_many_replies',
    'message_too_long',
    'thread_not_found',
    'reply_not_found',
    'design_not_fillable',
    'autofill_data_invalid',
    'feature_not_available',
    'unsupported_design_type',
    'design_generation_not_enabled',
    'design_generation_rejected',
    'license_required',
    'input_unsafe',
    'display_name_unavailable',
    'user_not_managed',
    'saml_team_id_conflict',
    'saml_name_id_not_available',
    'user_linked_to_another_idp',
    'user_email_unverified',
    'user_not_active',
    'user_pending_consent',
    'account_exists',
    'domain_restricted',
    'user_already_member',
  )
  .describe(
    'A short string indicating what failed. This field can be used to handle errors programmatically.\n',
  )

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorSchema = type({
  code: ErrorCodeSchema,
  message: type('string').describe('A human-readable description of what went wrong.'),
})

export type Error = typeof ErrorSchema.infer

export const CreditQuotaErrorSchema = type(ErrorSchema)
  .and(
    type({
      'quota_usage?': CreditQuotaErrorInfoSchema.describe(
        'Credit quota usage at the time of the error. Not present if quota data is unavailable.',
      ),
    }),
  )
  .describe(
    'Returned when a request is rejected because the caller has exceeded their credit quota\nor is in a cooldown period after heavy usage.',
  )

export type CreditQuotaError = typeof CreditQuotaErrorSchema.infer

export const GetDesignAnalyticsResponseSchema = type({
  'average_view_duration_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The average view duration in seconds.'),
  'total_view_duration_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total view duration in seconds.'),
  unique_view_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of unique viewers.'),
  total_view_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of views.'),
}).describe('Aggregated analytics metrics for a design.')

export type GetDesignAnalyticsResponse = typeof GetDesignAnalyticsResponseSchema.infer

export const TeamUserSchema = type({
  'user_id?': type('string').describe('The ID of the user.'),
  'team_id?': type('string').describe("The ID of the user's Canva Team."),
  'display_name?': type('string').describe('The name of the user as shown in the Canva UI.'),
}).describe('Metadata for the user, consisting of the User ID, Team ID, and display name.')

export type TeamUser = typeof TeamUserSchema.infer

export const DesignAnalyticsViewerTypeSchema = type("'editor' | 'commenter' | 'viewer'").describe(
  'How the viewer accessed the design.',
)

export type DesignAnalyticsViewerType = typeof DesignAnalyticsViewerTypeSchema.infer

export const DesignAnalyticsViewerVisibilitySchema = type(
  "'shown' | 'anonymous' | 'opt_out' | 'another_team' | 'deleted'",
).describe('How this viewer should be presented to the caller.')

export type DesignAnalyticsViewerVisibility = typeof DesignAnalyticsViewerVisibilitySchema.infer

export const DesignAnalyticsViewerFormFactorSchema = type("'small' | 'large'").describe(
  'The device form factor used to view the design.',
)

export type DesignAnalyticsViewerFormFactor = typeof DesignAnalyticsViewerFormFactorSchema.infer

export const ViewerSchema = type({
  viewer_id: type('string').describe(
    'An opaque identifier for the viewer. Use this value when filtering page view results by viewer.',
  ),
  'user?': TeamUserSchema.describe(
    'The user details of the viewer. This is omitted for viewers whose identity is not visible.',
  ),
  last_viewed_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the viewer most recently opened the design, as a Unix timestamp (in seconds since the Unix Epoch).',
    ),
  viewer_type: DesignAnalyticsViewerTypeSchema,
  visibility: DesignAnalyticsViewerVisibilitySchema,
  'total_view_duration_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total time this viewer has spent viewing the design, in seconds.'),
  'first_viewed_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the viewer first viewed the design, as a Unix timestamp (in seconds since the Unix Epoch).',
    ),
  'pages_viewed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of pages this viewer viewed for more than one second.'),
  'form_factor?': DesignAnalyticsViewerFormFactorSchema,
  'device_operating_system?': type('string').describe(
    "The simplified operating system name for the viewer's device.",
  ),
  'city_country?': type('string').describe(
    'The viewer location as city and country. This is only returned for anonymous viewers.',
  ),
  'total_view_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of times this viewer opened the design.'),
}).describe('A viewer and their engagement metrics for the design.')

export type Viewer = typeof ViewerSchema.infer

export const GetDesignAnalyticsViewersResponseSchema = type({
  items: type(ViewerSchema).array().describe('The list of viewers.'),
  'continuation?': type('string').describe(
    'If the success response contains a continuation token, there are more viewers you can list. You can use this token as a query parameter and retrieve more viewers from the list, for example `/v1/designs/{designId}/analytics/viewers?continuation={continuation}`.\n\nTo retrieve all viewers, you might need to make multiple requests.',
  ),
}).describe('Successful response from a `getDesignAnalyticsViewers` request.')

export type GetDesignAnalyticsViewersResponse = typeof GetDesignAnalyticsViewersResponseSchema.infer

export const ViewsAtTimeSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of views in this bucket.'),
  bucket_start_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When this time bucket starts, as a Unix timestamp (in seconds since the Unix Epoch).',
    ),
}).describe('A single time bucket of view counts.')

export type ViewsAtTime = typeof ViewsAtTimeSchema.infer

export const GetDesignAnalyticsViewsOverTimeResponseSchema = type({
  items: type(ViewsAtTimeSchema).array().describe('The list of time buckets.'),
  'continuation?': type('string').describe(
    'If the success response contains a continuation token, there are more time buckets you can list. You can use this token as a query parameter and retrieve more time buckets from the list, for example `/v1/designs/{designId}/analytics/views-over-time?continuation={continuation}`.\n\nTo retrieve all time buckets, you might need to make multiple requests.',
  ),
}).describe('Successful response from a `getDesignAnalyticsViewsOverTime` request.')

export type GetDesignAnalyticsViewsOverTimeResponse =
  typeof GetDesignAnalyticsViewsOverTimeResponseSchema.infer

export const PageViewFilterByViewerSchema = type({
  type: "'by_viewer'",
  'link_id?': type('string').describe(
    'Filters to viewer traffic from a specific trackable link. Omit this field to target viewer traffic that did not come from a trackable link.',
  ),
  viewer_id: type('string').describe('The viewer ID to filter by.'),
})

export type PageViewFilterByViewer = typeof PageViewFilterByViewerSchema.infer

export const PageViewFilterForEditorSchema = type({ type: "'for_editor'" })

export type PageViewFilterForEditor = typeof PageViewFilterForEditorSchema.infer

export const PageViewFilterByLinkSchema = type({
  type: "'by_link'",
  link_id: type('string').describe('The trackable link ID to filter by.'),
})

export type PageViewFilterByLink = typeof PageViewFilterByLinkSchema.infer

export const PageViewFilterSchema = type(
  type(type(PageViewFilterByViewerSchema).and({ type: "'by_viewer'" })).or(
    type(PageViewFilterForEditorSchema).and({ type: "'for_editor'" }),
  ),
)
  .or(type(PageViewFilterByLinkSchema).and({ type: "'by_link'" }))
  .describe('A filter for page view data.')

export type PageViewFilter = typeof PageViewFilterSchema.infer

export const GetDesignAnalyticsPageViewsRequestSchema = type({
  page_ids: type('string[]')
    .and(type('1 <= unknown[] <= 100'))
    .describe('The design page IDs to retrieve view duration data for.'),
  'limit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  ).describe('The maximum number of page results to return per page.'),
  'continuation?': type('string').describe(
    'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
  ),
  'filter?': PageViewFilterSchema,
}).describe('Filters and pagination controls for page-level analytics.')

export type GetDesignAnalyticsPageViewsRequest =
  typeof GetDesignAnalyticsPageViewsRequestSchema.infer

export const PageViewDurationSchema = type({
  'page_id?': type('string').describe(
    'The page ID. This is omitted for design types that do not support page IDs.',
  ),
  total_view_duration_seconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total time spent viewing this page, in seconds.'),
  'average_duration_seconds?': type('number').describe(
    'The average time spent viewing this page, in seconds. This is omitted for `by_viewer` filters.',
  ),
  'unique_view_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of unique viewers for this page. This is omitted for `by_viewer` filters.',
    ),
}).describe('View duration metrics for a single page.')

export type PageViewDuration = typeof PageViewDurationSchema.infer

export const GetDesignAnalyticsPageViewsResponseSchema = type({
  items: type(PageViewDurationSchema).array().describe('The list of page view durations.'),
  'continuation?': type('string').describe(
    'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
  ),
}).describe('Successful response from a `getDesignAnalyticsPageViews` request.')

export type GetDesignAnalyticsPageViewsResponse =
  typeof GetDesignAnalyticsPageViewsResponseSchema.infer

export const TrackableLinkSchema = type({
  link_id: type('string').describe('The ID of the trackable link.'),
  'name?': type('string').describe('The user-visible name of the trackable link.'),
  'total_view_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of views for this link.'),
  'unique_view_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of unique viewers for this link.'),
  'total_view_duration_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total time this link has been viewed, in seconds.'),
  'average_view_duration_seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The average time this link has been viewed, in seconds.'),
  'last_viewed_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When this link was most recently viewed, as a Unix timestamp (in seconds since the Unix Epoch).',
    ),
}).describe('Metrics for a trackable link.')

export type TrackableLink = typeof TrackableLinkSchema.infer

export const GetDesignAnalyticsLinksResponseSchema = type({
  items: type(TrackableLinkSchema).array().describe('The list of trackable links.'),
  'continuation?': type('string').describe(
    'If the success response contains a continuation token, there are more links you can list. You can use this token as a query parameter and retrieve more links from the list, for example `/v1/designs/{designId}/analytics/links?continuation={continuation}`.\n\nTo retrieve all links, you might need to make multiple requests.',
  ),
}).describe('Successful response from a `getDesignAnalyticsLinks` request.')

export type GetDesignAnalyticsLinksResponse = typeof GetDesignAnalyticsLinksResponseSchema.infer

export const JsonWebKeySchema = type({
  'alg?': type('string').describe(
    'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
  ),
  kid: type('string').describe(
    'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover. When "kid" values are used within a JWK Set,\ndifferent keys within the JWK Set SHOULD use distinct "kid" values.\nThe "kid" value is a case-sensitive string.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
  ),
  kty: type('string').describe(
    'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". The "kty" value is a\ncase-sensitive string. At the moment, only "RSA" is supported.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
  ),
  n: type('string').describe(
    'The "n" (modulus) parameter contains the modulus value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
  ),
  e: type('string').describe(
    'The "e" (exponent) parameter contains the exponent value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
  ),
  'use?': type('string').describe(
    'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
  ),
}).describe(
  'Standard Json Web Key specification following https://www.rfc-editor.org/rfc/rfc7517 and\nhttps://www.rfc-editor.org/rfc/rfc7518.html.',
)

export type JsonWebKey = typeof JsonWebKeySchema.infer

export const GetAppJwksResponseSchema = type({
  keys: type(JsonWebKeySchema)
    .array()
    .describe(
      'The value of the "keys" parameter is an array of JWK values. The order of keys has no\nmeaning.',
    ),
})

export type GetAppJwksResponse = typeof GetAppJwksResponseSchema.infer

export const CreateUrlAssetUploadJobRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('A name for the asset.'),
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
    ),
})

export type CreateUrlAssetUploadJobRequest = typeof CreateUrlAssetUploadJobRequestSchema.infer

export const AssetUploadStatusSchema = type("'failed' | 'in_progress' | 'success'").describe(
  'Status of the asset upload job.',
)

export type AssetUploadStatus = typeof AssetUploadStatusSchema.infer

export const AssetUploadErrorCodeSchema = type(
  "'file_too_big' | 'import_failed' | 'fetch_failed'",
).describe(
  'A short string indicating why the upload failed. This field can be used to handle errors\nprogrammatically.',
)

export type AssetUploadErrorCode = typeof AssetUploadErrorCodeSchema.infer

export const AssetUploadErrorSchema = type({
  code: AssetUploadErrorCodeSchema,
  message: type('string').describe('A human-readable description of what went wrong.'),
}).describe('If the upload fails, this object provides details about the error.')

export type AssetUploadError = typeof AssetUploadErrorSchema.infer

export const AssetTypeSchema = type("'image' | 'video'").describe('Type of an asset.')

export type AssetType = typeof AssetTypeSchema.infer

export const ImportStatusStateSchema = type("'failed' | 'in_progress' | 'success'").describe(
  'State of the import job for an uploaded asset.',
)

export type ImportStatusState = typeof ImportStatusStateSchema.infer

export const ImportErrorCodeSchema = type("'file_too_big' | 'import_failed'").describe(
  'A short string indicating why the upload failed. This field can be used to handle errors programmatically.\n',
)

export type ImportErrorCode = typeof ImportErrorCodeSchema.infer

export const ImportErrorSchema = type({
  code: ImportErrorCodeSchema,
  message: type('string').describe('A human-readable description of what went wrong.'),
}).describe('If the import fails, this object provides details about the error.')

export type ImportError = typeof ImportErrorSchema.infer

export const ImportStatusSchema = type({
  state: ImportStatusStateSchema,
  'error?': ImportErrorSchema,
}).describe('The import status of the asset.')

export type ImportStatus = typeof ImportStatusSchema.infer

export const TeamUserSummarySchema = type({
  user_id: type('string').describe('The ID of the user.'),
  team_id: type('string').describe("The ID of the user's Canva Team."),
}).describe('Metadata for the user, consisting of the User ID and Team ID.')

export type TeamUserSummary = typeof TeamUserSummarySchema.infer

export const ThumbnailSchema = type({
  width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the thumbnail image in pixels.',
  ),
  height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the thumbnail image in pixels.',
  ),
  url: type('string').describe(
    "A URL for retrieving the thumbnail image.\nThis URL expires after 15 minutes. This URL includes a query string\nthat's required for retrieving the thumbnail.",
  ),
}).describe('A thumbnail image representing the object.')

export type Thumbnail = typeof ThumbnailSchema.infer

export const ImageMetadataSchema = type({
  type: "'image'",
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the image in pixels.',
  ),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the image in pixels.',
  ),
  'smart_tags?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .array()
    .describe('AI-generated tags for the image.'),
})

export type ImageMetadata = typeof ImageMetadataSchema.infer

export const VideoMetadataSchema = type({
  type: "'video'",
  width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the video in pixels.',
  ),
  height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the video in pixels.',
  ),
  'duration?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The duration of the video in seconds.',
  ),
})

export type VideoMetadata = typeof VideoMetadataSchema.infer

export const AssetMetadataSchema = type(type(ImageMetadataSchema).and({ type: "'image'" }))
  .or(type(VideoMetadataSchema).and({ type: "'video'" }))
  .describe('Type-specific metadata for the asset.')

export type AssetMetadata = typeof AssetMetadataSchema.infer

export const AssetSchema = type({
  type: AssetTypeSchema,
  id: type('string').describe('The ID of the asset.'),
  name: type('string').describe('The name of the asset.'),
  tags: type('string[]').describe(
    'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
  ),
  'import_status?': ImportStatusSchema,
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
    ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    ),
  owner: TeamUserSummarySchema,
  'thumbnail?': ThumbnailSchema,
  'metadata?': AssetMetadataSchema,
}).describe('The asset object, which contains metadata about the asset.')

export type Asset = typeof AssetSchema.infer

export const AssetUploadJobSchema = type({
  id: type('string').describe('The ID of the asset upload job.'),
  status: AssetUploadStatusSchema,
  'error?': AssetUploadErrorSchema,
  'asset?': AssetSchema,
}).describe('The status of the asset upload job.')

export type AssetUploadJob = typeof AssetUploadJobSchema.infer

export const CreateUrlAssetUploadJobResponseSchema = type({ job: AssetUploadJobSchema })

export type CreateUrlAssetUploadJobResponse = typeof CreateUrlAssetUploadJobResponseSchema.infer

export const GetUrlAssetUploadJobResponseSchema = type({ job: AssetUploadJobSchema })

export type GetUrlAssetUploadJobResponse = typeof GetUrlAssetUploadJobResponseSchema.infer

export const GetAssetResponseSchema = type({ asset: AssetSchema })

export type GetAssetResponse = typeof GetAssetResponseSchema.infer

export const UpdateAssetRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The name of the asset. This is shown in the Canva UI.\nWhen this field is undefined or empty, nothing is updated.',
    ),
  'tags?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
    ).array(),
  )
    .and(type('unknown[] <= 50'))
    .describe(
      'The replacement tags for the asset.\nWhen this field is undefined, nothing is updated.',
    ),
})

export type UpdateAssetRequest = typeof UpdateAssetRequestSchema.infer

export const UpdateAssetResponseSchema = type({ asset: AssetSchema })

export type UpdateAssetResponse = typeof UpdateAssetResponseSchema.infer

export const AssetSummarySchema = type({
  type: AssetTypeSchema,
  id: type('string').describe('The ID of the asset.'),
  name: type('string').describe('The name of the asset.'),
  tags: type('string[]').describe(
    'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
  ),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
    ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    ),
  'thumbnail?': ThumbnailSchema,
}).describe('An object representing an asset with associated metadata.')

export type AssetSummary = typeof AssetSummarySchema.infer

export const CreateAssetUploadJobResponseSchema = type({ job: AssetUploadJobSchema })

export type CreateAssetUploadJobResponse = typeof CreateAssetUploadJobResponseSchema.infer

export const GetAssetUploadJobResponseSchema = type({ job: AssetUploadJobSchema })

export type GetAssetUploadJobResponse = typeof GetAssetUploadJobResponseSchema.infer

export const AssetUploadMetadataSchema = type({
  name_base64: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The asset\'s name, encoded in Base64.\n\nThe maximum length of an asset name in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows names containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Upload 🚀" Base64 encoded\nis `TXkgQXdlc29tZSBVcGxvYWQg8J+agA==`.',
    ),
}).describe('Metadata for the asset being uploaded.')

export type AssetUploadMetadata = typeof AssetUploadMetadataSchema.infer

export const DatasetImageValueSchema = type({
  type: "'image'",
  asset_id: type('string').describe('`asset_id` of the image to insert into the template element.'),
}).describe('If the data field is an image field.')

export type DatasetImageValue = typeof DatasetImageValueSchema.infer

export const DatasetVideoValueSchema = type({
  type: "'video'",
  asset_id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('`asset_id` of the video to insert into the template element.'),
}).describe('If autofilling a video into an image data field.')

export type DatasetVideoValue = typeof DatasetVideoValueSchema.infer

export const DatasetTextValueSchema = type({
  type: "'text'",
  text: type('string').describe('Text to insert into the template element.'),
}).describe('If the data field is a text field.')

export type DatasetTextValue = typeof DatasetTextValueSchema.infer

export const ColumnDataTypeSchema = type(
  "'string' | 'number' | 'date' | 'boolean' | 'media' | 'variant'",
).describe('Expected data type for cells in this column.')

export type ColumnDataType = typeof ColumnDataTypeSchema.infer

export const ColumnConfigSchema = type({
  'name?': type('string').describe('Name for the column, displayed as header text.'),
  type: ColumnDataTypeSchema,
}).describe('Configuration for a data table column.')

export type ColumnConfig = typeof ColumnConfigSchema.infer

export const StringDataTableCellSchema = type({
  type: "'string'",
  'value?': type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
}).describe('A string tabular data cell.')

export type StringDataTableCell = typeof StringDataTableCellSchema.infer

export const NumberCellMetadataSchema = type({
  'formatting?': type('string').describe(
    'Formatting pattern using Office Open XML Format.\n\nThese patterns control how numbers are displayed to users, including currency symbols,\ndecimal places, and separators.',
  ),
}).describe('Formatting metadata for number cells.')

export type NumberCellMetadata = typeof NumberCellMetadataSchema.infer

export const NumberDataTableCellSchema = type({
  type: "'number'",
  'value?': 'number',
  'metadata?': NumberCellMetadataSchema,
}).describe('A number tabular data cell.')

export type NumberDataTableCell = typeof NumberDataTableCellSchema.infer

export const BooleanDataTableCellSchema = type({ type: "'boolean'", 'value?': 'boolean' }).describe(
  'A boolean tabular data cell.',
)

export type BooleanDataTableCell = typeof BooleanDataTableCellSchema.infer

export const DateDataTableCellSchema = type({
  type: "'date'",
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe(
  'A date tabular data cell.\n\nSpecified as a Unix timestamp (in seconds since the Unix Epoch).',
)

export type DateDataTableCell = typeof DateDataTableCellSchema.infer

export const DataTableImageMimeTypeSchema = type(
  "'image/jpeg' | 'image/heic' | 'image/png' | 'image/svg+xml' | 'image/webp' | 'image/tiff'",
).describe("The MIME type of an image file that's supported by Canva's backend.")

export type DataTableImageMimeType = typeof DataTableImageMimeTypeSchema.infer

export const DataTableAiDisclosureSchema = type("'app_generated' | 'none'").describe(
  'A disclosure identifying if the app generated this media asset using AI.',
)

export type DataTableAiDisclosure = typeof DataTableAiDisclosureSchema.infer

export const DataTableImageUploadSchema = type({
  type: "'image_upload'",
  url: type('string').describe(
    'The URL of the image file to upload.\nThis can be an external URL or a data URL.',
  ),
  thumbnail_url: type('string').describe(
    'The URL of a thumbnail image to display while the image is queued for upload.\nThis can be an external URL or a data URL.',
  ),
  mime_type: DataTableImageMimeTypeSchema,
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the image in pixels.',
  ),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the image in pixels.',
  ),
  ai_disclosure: DataTableAiDisclosureSchema,
}).describe('Options for uploading an image asset.')

export type DataTableImageUpload = typeof DataTableImageUploadSchema.infer

export const DataTableVideoMimeTypeSchema = type(
  "'video/avi' | 'video/x-msvideo' | 'image/gif' | 'video/x-m4v' | 'video/x-matroska' | 'video/quicktime' | 'video/mp4' | 'video/mpeg' | 'video/webm' | 'application/json'",
).describe("The MIME type of a video file that's supported by Canva's backend.")

export type DataTableVideoMimeType = typeof DataTableVideoMimeTypeSchema.infer

export const DataTableVideoUploadSchema = type({
  type: "'video_upload'",
  url: type('string').describe('The URL of the video file to upload.'),
  thumbnail_image_url: type('string').describe(
    "The URL of a thumbnail image to use as a fallback if thumbnailVideoUrl isn't provided.\nThis can be an external URL or a data URL.",
  ),
  'thumbnail_video_url?': type('string').describe(
    'The URL of a thumbnail video to display while the video is queued for upload.',
  ),
  mime_type: DataTableVideoMimeTypeSchema,
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the video in pixels.',
  ),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the video in pixels.',
  ),
  ai_disclosure: DataTableAiDisclosureSchema,
}).describe('Options for uploading a video asset.')

export type DataTableVideoUpload = typeof DataTableVideoUploadSchema.infer

export const DataTableMediaSchema = type(
  type(DataTableImageUploadSchema).and({ type: "'image_upload'" }),
).or(type(DataTableVideoUploadSchema).and({ type: "'video_upload'" }))

export type DataTableMedia = typeof DataTableMediaSchema.infer

export const MediaCollectionDataTableCellSchema = type({
  type: "'media'",
  value: type(type(DataTableMediaSchema).array())
    .and(type('unknown[] <= 20'))
    .describe('Media collection values.\n\nProvide an empty array for an empty cell.'),
}).describe('Cell containing a media collection.')

export type MediaCollectionDataTableCell = typeof MediaCollectionDataTableCellSchema.infer

export const DataTableCellSchema = type(
  type(
    type(
      type(type(StringDataTableCellSchema).and({ type: "'string'" })).or(
        type(NumberDataTableCellSchema).and({ type: "'number'" }),
      ),
    ).or(type(BooleanDataTableCellSchema).and({ type: "'boolean'" })),
  ).or(type(DateDataTableCellSchema).and({ type: "'date'" })),
)
  .or(type(MediaCollectionDataTableCellSchema).and({ type: "'media'" }))
  .describe('A single tabular data cell.')

export type DataTableCell = typeof DataTableCellSchema.infer

export const DataTableRowSchema = type({
  cells: type(DataTableCellSchema)
    .array()
    .describe('Cells of data in row.\n\nAll rows must have the same number of cells.'),
}).describe('A single row of tabular data.')

export type DataTableRow = typeof DataTableRowSchema.infer

export const DataTableSchema = type({
  'column_configs?': type(ColumnConfigSchema)
    .array()
    .describe('Column definitions with names and data types.'),
  rows: type(DataTableRowSchema).array().describe('Rows of data.'),
}).describe(
  'Tabular data, structured in rows of cells.\n\n- Each cell must have a data type configured.\n- All rows must have the same number of cells.\n- The number of entries in `column_configs` must match the number of columns in the data.',
)

export type DataTable = typeof DataTableSchema.infer

export const DatasetChartValueSchema = type({
  type: "'chart'",
  chart_data: DataTableSchema,
}).describe(
  'If the data field is a chart.\n\nNote the following behavior:\n- If `column_configs` is not provided, the first row is assumed to contain column headers where applicable.\n- Chart autofill supports a maximum of 100 rows and 20 columns.\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for chart autofill and will result in an error response.',
)

export type DatasetChartValue = typeof DatasetChartValueSchema.infer

export const DatasetSheetValueSchema = type({
  type: "'sheet'",
  sheet_data: DataTableSchema,
}).describe(
  'If the data field is a sheet element.\n\nNote the following behavior:\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for sheet autofill and will result in an error response.',
)

export type DatasetSheetValue = typeof DatasetSheetValueSchema.infer

export const DatasetValueSchema = type(
  type(
    type(
      type(type(DatasetImageValueSchema).and({ type: "'image'" })).or(
        type(DatasetVideoValueSchema).and({ type: "'video'" }),
      ),
    ).or(type(DatasetTextValueSchema).and({ type: "'text'" })),
  ).or(type(DatasetChartValueSchema).and({ type: "'chart'" })),
)
  .or(type(DatasetSheetValueSchema).and({ type: "'sheet'" }))
  .describe('The data field to autofill.')

export type DatasetValue = typeof DatasetValueSchema.infer

export const CreateFromBrandTemplateAutofillJobRequestSchema = type({
  type: type("'create_from_brand_template'").describe(
    "For backward compatibility, if `type` isn't specified in the request, the request type is assumed to be `create_from_brand_template`.",
  ),
  brand_template_id: type('string').describe('ID of the input brand template.'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the brand template.',
    ),
  data: type({ '[string]': DatasetValueSchema }).describe(
    'Data object containing the data fields and values to autofill.',
  ),
}).describe('Create a new autofilled design from a brand template.')

export type CreateFromBrandTemplateAutofillJobRequest =
  typeof CreateFromBrandTemplateAutofillJobRequestSchema.infer

export const CreateFromDesignAutofillJobRequestSchema = type({
  type: "'create_from_design'",
  design_id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('ID of the design to use as the autofill source.'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the source design.',
    ),
  data: type({ '[string]': DatasetValueSchema }).describe(
    'Data object containing the data fields and values to autofill.',
  ),
}).describe(
  'Create a new autofilled design from an existing design that contains autofill data fields.',
)

export type CreateFromDesignAutofillJobRequest =
  typeof CreateFromDesignAutofillJobRequestSchema.infer

export const UpdateDesignAutofillJobRequestSchema = type({
  type: "'update_design'",
  design_id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('ID of the design to autofill in place.'),
  data: type({ '[string]': DatasetValueSchema }).describe(
    'Data object containing the data fields and values to autofill.',
  ),
}).describe('Autofill an existing design in place with the provided data.')

export type UpdateDesignAutofillJobRequest = typeof UpdateDesignAutofillJobRequestSchema.infer

export const CreateDesignAutofillJobRequestSchema = type(
  type(
    type(CreateFromBrandTemplateAutofillJobRequestSchema).and({
      type: "'create_from_brand_template'",
    }),
  ).or(type(CreateFromDesignAutofillJobRequestSchema).and({ type: "'create_from_design'" })),
)
  .or(type(UpdateDesignAutofillJobRequestSchema).and({ type: "'update_design'" }))
  .describe(
    "Body parameters for creating a new autofill job. Use the `type` discriminator to choose\nthe autofill mode:\n\n- Use `create_from_brand_template` to create a new design from a brand template.\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type is assumed to be `create_from_brand_template`.",
  )

export type CreateDesignAutofillJobRequest = typeof CreateDesignAutofillJobRequestSchema.infer

export const DesignAutofillStatusSchema = type("'in_progress' | 'success' | 'failed'").describe(
  'Status of the design autofill job.',
)

export type DesignAutofillStatus = typeof DesignAutofillStatusSchema.infer

export const DesignLinksSchema = type({
  edit_url: type('string').describe(
    'A temporary editing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.',
  ),
  view_url: type('string').describe(
    'A temporary viewing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.\n',
  ),
}).describe('A temporary set of URLs for viewing or editing the design.')

export type DesignLinks = typeof DesignLinksSchema.infer

export const DesignSummarySchema = type({
  id: type('string').describe('The design ID.'),
  'title?': type('string').describe('The design title.'),
  'url?': type('string').describe('URL of the design.'),
  'thumbnail?': ThumbnailSchema,
  urls: DesignLinksSchema,
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
    ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    ),
  'page_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe(
    "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
  ),
}).describe("Basic details about the design, such as the design's ID, title, and URL.")

export type DesignSummary = typeof DesignSummarySchema.infer

export const AutofillTrialInformationSchema = type({
  uses_remaining: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('The number of uses remaining in the free trial.'),
  upgrade_url: type('string').describe(
    'The URL for a user to upgrade their Canva account to a plan with autofill access.',
  ),
}).describe(
  "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for users on a Canva plan that doesn't include autofill access. These\nusers have a limited number of autofill uses. Once the trial is exhausted, users must\nupgrade their Canva plan (such as to Canva Pro, Canva Teams, or Canva Enterprise) to\ncontinue using the Autofill API.",
)

export type AutofillTrialInformation = typeof AutofillTrialInformationSchema.infer

export const CreateDesignAutofillJobResultSchema = type({
  type: "'create_design'",
  design: DesignSummarySchema,
  'trial_information?': AutofillTrialInformationSchema,
}).describe("A new autofilled design has been created and saved to the user's root folder.")

export type CreateDesignAutofillJobResult = typeof CreateDesignAutofillJobResultSchema.infer

export const UpdateDesignAutofillJobResultSchema = type({
  type: "'update_design'",
  design: DesignSummarySchema,
}).describe('The existing design has been autofilled in place.')

export type UpdateDesignAutofillJobResult = typeof UpdateDesignAutofillJobResultSchema.infer

export const DesignAutofillJobResultSchema = type(
  type(CreateDesignAutofillJobResultSchema).and({ type: "'create_design'" }),
)
  .or(type(UpdateDesignAutofillJobResultSchema).and({ type: "'update_design'" }))
  .describe('Result of the design autofill job. Only present if job status is `success`.')

export type DesignAutofillJobResult = typeof DesignAutofillJobResultSchema.infer

export const AutofillErrorCodeSchema = type(
  "'autofill_error' | 'thumbnail_generation_error' | 'create_design_error' | 'design_approval_error' | 'trial_quota_exceeded' | 'design_update_error'",
)

export type AutofillErrorCode = typeof AutofillErrorCodeSchema.infer

export const AutofillErrorSchema = type({
  code: AutofillErrorCodeSchema,
  message: type('string').describe('A human-readable description of what went wrong.'),
}).describe('If the autofill job fails, this object provides details about the error.')

export type AutofillError = typeof AutofillErrorSchema.infer

export const DesignAutofillJobSchema = type({
  id: type('string').describe(
    'ID of the asynchronous job that is creating the design using the provided data.',
  ),
  status: DesignAutofillStatusSchema,
  'result?': DesignAutofillJobResultSchema,
  'error?': AutofillErrorSchema,
}).describe('Details about the autofill job.')

export type DesignAutofillJob = typeof DesignAutofillJobSchema.infer

export const CreateDesignAutofillJobResponseSchema = type({ job: DesignAutofillJobSchema })

export type CreateDesignAutofillJobResponse = typeof CreateDesignAutofillJobResponseSchema.infer

export const DatasetSchema = type({ '[string]': DatasetValueSchema }).describe(
  'Data object containing the data fields and values to autofill.',
)

export type Dataset = typeof DatasetSchema.infer

export const GetDesignAutofillJobResponseSchema = type({ job: DesignAutofillJobSchema })

export type GetDesignAutofillJobResponse = typeof GetDesignAutofillJobResponseSchema.infer

export const DatasetFilterSchema = type("'any' | 'non_empty'")

export type DatasetFilter = typeof DatasetFilterSchema.infer

export const BrandTemplateSchema = type({
  id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('The brand template ID.'),
  title: type('string').describe('The brand template title, as shown in the Canva UI.'),
  view_url: type('string').describe('A URL Canva users can visit to view the brand template.'),
  create_url: type('string').describe(
    'A URL Canva users can visit to create a new design from the template.',
  ),
  'thumbnail?': ThumbnailSchema,
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    ),
}).describe('An object representing a brand template with associated metadata.')

export type BrandTemplate = typeof BrandTemplateSchema.infer

export const ListBrandTemplatesResponseSchema = type({
  'continuation?': type('string').describe(
    'If the success response contains a continuation token, the user has access to more\nbrand templates you can list. You can use this token as a query parameter and retrieve\nmore templates from the list, for example\n`/v1/brand-templates?continuation={continuation}`.\nTo retrieve all the brand templates available to the user, you might need to make\nmultiple requests.',
  ),
  items: type(BrandTemplateSchema).array().describe('The list of brand templates.'),
})

export type ListBrandTemplatesResponse = typeof ListBrandTemplatesResponseSchema.infer

export const GetBrandTemplateResponseSchema = type({
  brand_template: BrandTemplateSchema,
}).describe('Successful response from a `getBrandTemplate` request.')

export type GetBrandTemplateResponse = typeof GetBrandTemplateResponseSchema.infer

export const BrandTemplateSummarySchema = type({
  id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('The brand template ID.'),
  title: type('string').describe('The brand template title, as shown in the Canva UI.'),
  view_url: type('string').describe('A URL Canva users can visit to view the brand template.'),
  create_url: type('string').describe(
    'A URL Canva users can visit to create a new design from the template.',
  ),
  'thumbnail?': ThumbnailSchema,
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    ),
}).describe('An object representing a brand template with associated metadata.')

export type BrandTemplateSummary = typeof BrandTemplateSummarySchema.infer

export const ImageDataFieldSchema = type({ type: "'image'" }).describe(
  'An image data field. You can autofill it with an image by providing its `asset_id`.\n\nYou can also autofill it with a video asset.',
)

export type ImageDataField = typeof ImageDataFieldSchema.infer

export const TextDataFieldSchema = type({ type: "'text'" }).describe(
  'A text data field. You can autofill it with a text value.',
)

export type TextDataField = typeof TextDataFieldSchema.infer

export const ChartDataFieldSchema = type({ type: "'chart'" }).describe(
  'A chart data field. You can autofill it with tabular data.',
)

export type ChartDataField = typeof ChartDataFieldSchema.infer

export const SheetDataFieldSchema = type({ type: "'sheet'" }).describe(
  'A sheet data field. You can autofill it with tabular sheet data.',
)

export type SheetDataField = typeof SheetDataFieldSchema.infer

export const DataFieldSchema = type(
  type(
    type(type(ImageDataFieldSchema).and({ type: "'image'" })).or(
      type(TextDataFieldSchema).and({ type: "'text'" }),
    ),
  ).or(type(ChartDataFieldSchema).and({ type: "'chart'" })),
)
  .or(type(SheetDataFieldSchema).and({ type: "'sheet'" }))
  .describe('A named data field that can be autofilled.')

export type DataField = typeof DataFieldSchema.infer

export const GetBrandTemplateDatasetResponseSchema = type({
  'dataset?': type({ '[string]': DataFieldSchema }).describe(
    'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
  ),
}).describe('Successful response from a `getBrandTemplateDataset` request.')

export type GetBrandTemplateDatasetResponse = typeof GetBrandTemplateDatasetResponseSchema.infer

export const PublishBrandTemplateRequestSchema = type({
  design_id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe(
      'The ID of the design to publish as a brand template. If this design is a draft of an existing brand template, that template will be updated. Otherwise, a new brand template is created.',
    ),
}).describe('Request body for publishing a design as a brand template')

export type PublishBrandTemplateRequest = typeof PublishBrandTemplateRequestSchema.infer

export const PublishBrandTemplateResponseSchema = type({
  brand_template: BrandTemplateSchema,
}).describe(
  'Response from a successful publishBrandTemplate request. Contains the published brand template with all its metadata. Note that the `thumbnail` field might be `null` initially as thumbnails are generated asynchronously.',
)

export type PublishBrandTemplateResponse = typeof PublishBrandTemplateResponseSchema.infer

export const CapabilitySchema = type(
  "'analytics' | 'autofill' | 'background_removal' | 'brand_template' | 'design_generation' | 'export_png_transparency' | 'image_generation' | 'image_to_design_imports' | 'resize' | 'team_restricted_app'",
).describe(
  'Some APIs are annotated with required capabilities. These endpoints require the user to\npossess the required capabilities in order to be called successfully.',
)

export type Capability = typeof CapabilitySchema.infer

export const DesignCommentObjectInputSchema = type({
  type: "'design'",
  design_id: type('string').describe('The ID of the design you want to attach this comment to.'),
}).describe('If the comment is attached to a Canva Design.')

export type DesignCommentObjectInput = typeof DesignCommentObjectInputSchema.infer

export const CommentObjectInputSchema = type(DesignCommentObjectInputSchema)
  .and({ type: "'design'" })
  .describe(
    'An object containing identifying information for the design or other object you want to\nattach the comment to.',
  )

export type CommentObjectInput = typeof CommentObjectInputSchema.infer

export const CreateCommentRequestSchema = type({
  attached_to: CommentObjectInputSchema,
  message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      'The comment message. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
    ),
  'assignee_id?': type('string').describe(
    'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
  ),
})

export type CreateCommentRequest = typeof CreateCommentRequestSchema.infer

export const CreateReplyV2RequestSchema = type({
  message_plaintext: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      'The comment message of the reply in plaintext. This is the reply comment shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`.',
    ),
})

export type CreateReplyV2Request = typeof CreateReplyV2RequestSchema.infer

export const DesignCommentObjectSchema = type({
  type: "'design'",
  design_id: type('string').describe('The ID of the design this comment is attached to.'),
}).describe('If the comment is attached to a Canva Design.')

export type DesignCommentObject = typeof DesignCommentObjectSchema.infer

export const CommentObjectSchema = type(DesignCommentObjectSchema)
  .and({ type: "'design'" })
  .describe(
    'Identifying information about the object (such as a design) that the comment is attached to.',
  )

export type CommentObject = typeof CommentObjectSchema.infer

export const UserSchema = type({
  id: type('string').describe('The ID of the user.'),
  'display_name?': type('string').describe('The name of the user as shown in the Canva UI.'),
}).describe('Metadata for the user, consisting of the User ID and display name.')

export type User = typeof UserSchema.infer

export const ParentCommentSchema = type({
  type: "'parent'",
  id: type('string').describe(
    'The ID of the comment.\n\nYou can use this ID to create replies to the comment using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
  ),
  'attached_to?': CommentObjectSchema,
  message: type('string').describe(
    'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
  ),
  author: UserSchema,
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    ),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    ),
  mentions: type({ '[string]': TeamUserSchema }).describe(
    'The Canva users mentioned in the comment.',
  ),
  'assignee?': UserSchema,
  'resolver?': UserSchema,
}).describe(
  'Data about the comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
)

export type ParentComment = typeof ParentCommentSchema.infer

export const CreateCommentResponseSchema = type({ comment: ParentCommentSchema })

export type CreateCommentResponse = typeof CreateCommentResponseSchema.infer

export const CommentContentSchema = type({
  plaintext: type('string').describe(
    'The content in plaintext.\nAny user mention tags are shown in the format `[user_id:team_id]`.',
  ),
  'markdown?': type('string').describe(
    'The content in markdown.\nAny user mention tags are shown in the format `[user_id:team_id]`',
  ),
}).describe('The content of a comment thread or reply.')

export type CommentContent = typeof CommentContentSchema.infer

export const UserMentionSchema = type({
  tag: type('string').describe(
    "The mention tag for the user mentioned in the comment thread or reply content. This has the format of the user's user ID and team ID separated by a colon (`user_id:team_id`).",
  ),
  user: TeamUserSchema,
}).describe(
  "Information about the user mentioned in a comment thread or reply. Each user mention is keyed using the user's user ID and team ID separated by a colon (`user_id:team_id`).",
)

export type UserMention = typeof UserMentionSchema.infer

export const CommentThreadTypeSchema = type({
  type: "'comment'",
  content: CommentContentSchema,
  mentions: type({ '[string]': UserMentionSchema }).describe(
    'The Canva users mentioned in the comment thread or reply.',
  ),
  'assignee?': UserSchema,
  'resolver?': UserSchema,
}).describe('A comment thread.')

export type CommentThreadType = typeof CommentThreadTypeSchema.infer

export const AddSuggestedEditSchema = type({ type: "'add'", text: 'string' }).describe(
  'A suggestion to add some text.',
)

export type AddSuggestedEdit = typeof AddSuggestedEditSchema.infer

export const DeleteSuggestedEditSchema = type({ type: "'delete'", text: 'string' }).describe(
  'A suggestion to delete some text.',
)

export type DeleteSuggestedEdit = typeof DeleteSuggestedEditSchema.infer

export const SuggestionFormatSchema = type
  .enumerated(
    'font_family',
    'font_size',
    'font_weight',
    'font_style',
    'color',
    'background_color',
    'decoration',
    'strikethrough',
    'link',
    'letter_spacing',
    'line_height',
    'direction',
    'text_align',
    'list_marker',
    'list_level',
    'margin_inline_start',
    'text_indent',
    'font_size_modifier',
    'vertical_align',
  )
  .describe('The suggested format change.')

export type SuggestionFormat = typeof SuggestionFormatSchema.infer

export const FormatSuggestedEditSchema = type({
  type: "'format'",
  format: SuggestionFormatSchema,
}).describe('A suggestion to format some text.')

export type FormatSuggestedEdit = typeof FormatSuggestedEditSchema.infer

export const SuggestedEditSchema = type(
  type(type(AddSuggestedEditSchema).and({ type: "'add'" })).or(
    type(DeleteSuggestedEditSchema).and({ type: "'delete'" }),
  ),
)
  .or(type(FormatSuggestedEditSchema).and({ type: "'format'" }))
  .describe('The type of the suggested edit, along with additional type-specific properties.')

export type SuggestedEdit = typeof SuggestedEditSchema.infer

export const SuggestionStatusSchema = type("'open' | 'accepted' | 'rejected'").describe(
  'The current status of the suggestion.',
)

export type SuggestionStatus = typeof SuggestionStatusSchema.infer

export const SuggestionThreadTypeSchema = type({
  type: "'suggestion'",
  suggested_edits: type(type(SuggestedEditSchema).array()).and(type('unknown[] >= 1')),
  status: SuggestionStatusSchema,
}).describe('A suggestion thread.')

export type SuggestionThreadType = typeof SuggestionThreadTypeSchema.infer

export const ThreadTypeSchema = type(type(CommentThreadTypeSchema).and({ type: "'comment'" }))
  .or(type(SuggestionThreadTypeSchema).and({ type: "'suggestion'" }))
  .describe('The type of the discussion thread, along with additional type-specific properties.')

export type ThreadType = typeof ThreadTypeSchema.infer

export const ThreadSchema = type({
  id: type('string').describe(
    'The ID of the thread.\n\nYou can use this ID to create replies to the thread using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
  ),
  design_id: type('string').describe('The ID of the design that the discussion thread is on.'),
  thread_type: ThreadTypeSchema,
  'author?': UserSchema,
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the thread was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the thread was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    ),
}).describe(
  'A discussion thread on a design.\n\nThe `type` of the thread can be found in the `thread_type` object, along with additional type-specific properties.\nThe `author` of the thread might be missing if that user account no longer exists.',
)

export type Thread = typeof ThreadSchema.infer

export const CreateThreadResponseSchema = type({ thread: ThreadSchema })

export type CreateThreadResponse = typeof CreateThreadResponseSchema.infer

export const CreateThreadRequestSchema = type({
  message_plaintext: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      'The comment message in plaintext. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
    ),
  'assignee_id?': type('string').describe(
    'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
  ),
})

export type CreateThreadRequest = typeof CreateThreadRequestSchema.infer

export const ReplySchema = type({
  id: type('string').describe('The ID of the reply.'),
  design_id: type('string').describe(
    'The ID of the design that the thread for this reply is attached to.',
  ),
  thread_id: type('string').describe('The ID of the thread this reply is in.'),
  'author?': UserSchema,
  content: CommentContentSchema,
  mentions: type({ '[string]': UserMentionSchema }).describe(
    'The Canva users mentioned in the comment thread or reply.',
  ),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    ),
}).describe(
  'A reply to a thread.\n\nThe `author` of the reply might be missing if that user account no longer exists.',
)

export type Reply = typeof ReplySchema.infer

export const CreateReplyV2ResponseSchema = type({ reply: ReplySchema })

export type CreateReplyV2Response = typeof CreateReplyV2ResponseSchema.infer

export const ReplyCommentSchema = type({
  type: "'reply'",
  id: type('string').describe('The ID of the comment.'),
  'attached_to?': CommentObjectSchema,
  message: type('string').describe(
    'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
  ),
  author: UserSchema,
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    ),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    ),
  mentions: type({ '[string]': TeamUserSchema }).describe(
    'The Canva users mentioned in the comment.',
  ),
  thread_id: type('string').describe(
    'The ID of the comment thread this reply is in. This ID is the same as the `id` of the\nparent comment.',
  ),
}).describe(
  'Data about the reply comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
)

export type ReplyComment = typeof ReplyCommentSchema.infer

export const CommentSchema = type(type(ParentCommentSchema).and({ type: "'parent'" }))
  .or(type(ReplyCommentSchema).and({ type: "'reply'" }))
  .describe(
    'The comment object, which contains metadata about the comment.\nDeprecated in favor of the new `thread` object.',
  )

export type Comment = typeof CommentSchema.infer

export const GetThreadResponseSchema = type({
  'comment?': CommentSchema,
  'thread?': ThreadSchema,
}).describe(
  'Successful response from a `getThread` request.\n\nThe `comment` property is deprecated.\nFor details of a comment thread, please use the `thread` property.',
)

export type GetThreadResponse = typeof GetThreadResponseSchema.infer

export const GetReplyResponseSchema = type({ reply: ReplySchema }).describe(
  'Successful response from a `getReply` request.',
)

export type GetReplyResponse = typeof GetReplyResponseSchema.infer

export const CommentEventTypeEnumSchema = type(
  "'comment' | 'reply' | 'mention' | 'assign' | 'resolve'",
).describe('The type of comment event.')

export type CommentEventTypeEnum = typeof CommentEventTypeEnumSchema.infer

export const CommentEventDeprecatedSchema = type({
  type: CommentEventTypeEnumSchema,
  data: CommentSchema,
}).describe(
  'Basic details about the comment.\n\nThe `comment` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
)

export type CommentEventDeprecated = typeof CommentEventDeprecatedSchema.infer

export const MentionsSchema = type({ '[string]': TeamUserSchema }).describe(
  'The Canva users mentioned in the comment.',
)

export type Mentions = typeof MentionsSchema.infer

export const NewCommentEventSchema = type({
  type: "'new'",
  comment_url: type('string').describe('A URL to the design, focused on the comment thread.'),
  comment: ThreadSchema,
}).describe('Event type for a new comment thread.')

export type NewCommentEvent = typeof NewCommentEventSchema.infer

export const AssignedCommentEventSchema = type({
  type: "'assigned'",
  comment_url: type('string').describe('A URL to the design, focused on the comment thread.'),
  comment: ThreadSchema,
}).describe('Event type for a comment thread that has been assigned.')

export type AssignedCommentEvent = typeof AssignedCommentEventSchema.infer

export const ResolvedCommentEventSchema = type({
  type: "'resolved'",
  comment_url: type('string').describe('A URL to the design, focused on the comment thread.'),
  comment: ThreadSchema,
}).describe('Event type for a comment thread that has been resolved.')

export type ResolvedCommentEvent = typeof ResolvedCommentEventSchema.infer

export const ReplyCommentEventSchema = type({
  type: "'reply'",
  reply_url: type('string').describe('A URL to the design, focused on the comment reply.'),
  reply: ReplySchema,
}).describe('Event type for a reply to a comment thread.')

export type ReplyCommentEvent = typeof ReplyCommentEventSchema.infer

export const ThreadMentionEventContentSchema = type({
  type: "'thread'",
  comment_url: type('string').describe('A URL to the design, focused on the comment thread.'),
  comment: ThreadSchema,
}).describe('Content for a mention in a comment thread.')

export type ThreadMentionEventContent = typeof ThreadMentionEventContentSchema.infer

export const ReplyMentionEventContentSchema = type({
  type: "'reply'",
  reply_url: type('string').describe('A URL to the design, focused on the comment reply.'),
  reply: ReplySchema,
}).describe('Content for a mention in a comment reply.')

export type ReplyMentionEventContent = typeof ReplyMentionEventContentSchema.infer

export const MentionEventContentSchema = type(
  type(ThreadMentionEventContentSchema).and({ type: "'thread'" }),
)
  .or(type(ReplyMentionEventContentSchema).and({ type: "'reply'" }))
  .describe('The type of mention event content, along with additional type-specific properties.')

export type MentionEventContent = typeof MentionEventContentSchema.infer

export const MentionCommentEventSchema = type({
  type: "'mention'",
  content: MentionEventContentSchema,
}).describe('Event type for a mention in a comment thread or reply.')

export type MentionCommentEvent = typeof MentionCommentEventSchema.infer

export const CommentEventSchema = type(
  type(
    type(
      type(type(NewCommentEventSchema).and({ type: "'new'" })).or(
        type(AssignedCommentEventSchema).and({ type: "'assigned'" }),
      ),
    ).or(type(ResolvedCommentEventSchema).and({ type: "'resolved'" })),
  ).or(type(ReplyCommentEventSchema).and({ type: "'reply'" })),
)
  .or(type(MentionCommentEventSchema).and({ type: "'mention'" }))
  .describe('The type of comment event, including additional type-specific properties.')

export type CommentEvent = typeof CommentEventSchema.infer

export const ListRepliesResponseSchema = type({
  'continuation?': type('string').describe(
    'If the success response contains a continuation token, the list contains more items\nyou can list. You can use this token as a query parameter and retrieve more items\nfrom the list, for example `?continuation={continuation}`.\n\nTo retrieve all items, you might need to make multiple requests.',
  ),
  items: type(ReplySchema).array(),
}).describe('Successful response from a `listReplies` request.')

export type ListRepliesResponse = typeof ListRepliesResponseSchema.infer

export const NewSuggestionEventTypeSchema = type({
  type: "'new'",
  suggestion_url: type('string').describe('A URL to the design, focused on the suggestion.'),
  suggestion: ThreadSchema,
}).describe('Event type for a new suggestion.')

export type NewSuggestionEventType = typeof NewSuggestionEventTypeSchema.infer

export const AcceptedSuggestionEventTypeSchema = type({
  type: "'accepted'",
  suggestion_url: type('string').describe('A URL to the design, focused on the suggestion.'),
  suggestion: ThreadSchema,
}).describe('Event type for a suggestion that has been accepted.')

export type AcceptedSuggestionEventType = typeof AcceptedSuggestionEventTypeSchema.infer

export const RejectedSuggestionEventTypeSchema = type({
  type: "'rejected'",
  suggestion_url: type('string').describe('A URL to the design, focused on the suggestion.'),
  suggestion: ThreadSchema,
}).describe('Event type for a suggestion that has been rejected.')

export type RejectedSuggestionEventType = typeof RejectedSuggestionEventTypeSchema.infer

export const ReplySuggestionEventTypeSchema = type({
  type: "'reply'",
  reply_url: type('string').describe('A URL to the design, focused on the suggestion reply.'),
  reply: ReplySchema,
}).describe('Event type for a reply to a suggestion.')

export type ReplySuggestionEventType = typeof ReplySuggestionEventTypeSchema.infer

export const MentionSuggestionEventTypeSchema = type({
  type: "'mention'",
  reply_url: type('string').describe('A URL to the design, focused on the suggestion reply.'),
  reply: ReplySchema,
}).describe('Event type for a mention in a reply to a suggestion.')

export type MentionSuggestionEventType = typeof MentionSuggestionEventTypeSchema.infer

export const SuggestionEventTypeSchema = type(
  type(
    type(
      type(type(NewSuggestionEventTypeSchema).and({ type: "'new'" })).or(
        type(AcceptedSuggestionEventTypeSchema).and({ type: "'accepted'" }),
      ),
    ).or(type(RejectedSuggestionEventTypeSchema).and({ type: "'rejected'" })),
  ).or(type(ReplySuggestionEventTypeSchema).and({ type: "'reply'" })),
)
  .or(type(MentionSuggestionEventTypeSchema).and({ type: "'mention'" }))
  .describe('The type of suggestion event, along with additional type-specific properties.')

export type SuggestionEventType = typeof SuggestionEventTypeSchema.infer

export const UserMentionsSchema = type({ '[string]': UserMentionSchema }).describe(
  'The Canva users mentioned in the comment thread or reply.',
)

export type UserMentions = typeof UserMentionsSchema.infer

export const EdDsaJwkSchema = type({
  kid: type('string').describe(
    'The `kid` (key ID) is a unique identifier for a public key. When the keys used\nto sign webhooks are rotated, you can use this ID to select the correct key\nwithin a JWK Set during the key rollover. The `kid` value is case-sensitive.',
  ),
  kty: type('string').describe(
    'The `kty` (key type) identifies the cryptographic algorithm family used with\nthe key, such as "RSA" or "EC". Only Octet Key Pairs\n(`OKPs`) are supported.\nThe `kty` value is case-sensitive. For more information on the `kty` property\nand OKPs, see [RFC-8037 — "kty" (Key Type)\nParameter](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
  ),
  crv: type('string').describe(
    'The `crv` (curve) property identifies the curve used for elliptical curve\nencryptions. Only "Ed25519" is supported. For more information on the `crv`\nproperty, see [RFC-8037 — Key Type\n"OKP"](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
  ),
  x: type('string').describe(
    'The `x` property is the public key of an elliptical curve encryption. The key\nis Base64urlUInt-encoded. For more information on the `x` property, see\n[RFC-8037 — "x" (X Coordinate)\nParameter](https://www.rfc-editor.org/rfc/rfc8037#section-2).',
  ),
}).describe(
  'A JSON Web Key Set (JWKS) using the Edwards-curve Digital Signature Algorithm (EdDSA), as\ndescribed in [RFC-8037](https://www.rfc-editor.org/rfc/rfc8037.html#appendix-A).',
)

export type EdDsaJwk = typeof EdDsaJwkSchema.infer

export const GetSigningPublicKeysResponseSchema = type({
  keys: type(EdDsaJwkSchema)
    .array()
    .describe(
      'A Json Web Key Set (JWKS) with public keys used for signing webhooks. You can use this JWKS\nto verify that a webhook was sent from Canva.',
    ),
})

export type GetSigningPublicKeysResponse = typeof GetSigningPublicKeysResponseSchema.infer

export const SortByTypeSchema = type(
  "'relevance' | 'modified_descending' | 'modified_ascending' | 'title_descending' | 'title_ascending'",
)

export type SortByType = typeof SortByTypeSchema.infer

export const OwnershipTypeSchema = type("'any' | 'owned' | 'shared'")

export type OwnershipType = typeof OwnershipTypeSchema.infer

export const DesignTypeOutputNameSchema = type(
  "'doc' | 'email' | 'presentation' | 'sheet' | 'whiteboard' | 'custom' | 'unknown'",
).describe(
  "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
)

export type DesignTypeOutputName = typeof DesignTypeOutputNameSchema.infer

export const DesignSchema = type({
  id: type('string').describe('The design ID.'),
  'title?': type('string').describe('The design title.'),
  owner: TeamUserSummarySchema,
  'thumbnail?': ThumbnailSchema,
  urls: DesignLinksSchema,
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
    ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    ),
  'page_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe(
    "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
  ),
  design_types: type(DesignTypeOutputNameSchema)
    .array()
    .describe(
      "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
    ),
}).describe('The design object, which contains metadata about the design.')

export type Design = typeof DesignSchema.infer

export const GetListDesignResponseSchema = type({
  'continuation?': type('string').describe(
    "A continuation token.\nIf the success response contains a continuation token, the list contains more designs\nyou can list. You can use this token as a query parameter and retrieve more\ndesigns from the list, for example\n`/v1/designs?continuation={continuation}`.\n\nTo retrieve all of a user's designs, you might need to make multiple requests.",
  ),
  items: type(DesignSchema).array().describe('The list of designs.'),
})

export type GetListDesignResponse = typeof GetListDesignResponseSchema.infer

export const PresetDesignTypeNameSchema = type(
  "'doc' | 'email' | 'presentation' | 'whiteboard'",
).describe('The name of the design type.')

export type PresetDesignTypeName = typeof PresetDesignTypeNameSchema.infer

export const PresetDesignTypeInputSchema = type({
  type: "'preset'",
  name: PresetDesignTypeNameSchema,
}).describe('Provide the common design type.')

export type PresetDesignTypeInput = typeof PresetDesignTypeInputSchema.infer

export const CustomDesignTypeInputSchema = type({
  type: "'custom'",
  width: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 40 & number.integer <= 8000',
  ).describe('The width of the design, in pixels.'),
  height: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 40 & number.integer <= 8000',
  ).describe('The height of the design, in pixels.'),
}).describe(
  'Provide the width and height to define a custom design type.\n\nEach dimension must be between 40 and 8000 pixels, and the\ntotal area (width × height) must not exceed 25,000,000 pixels\nsquared. For example, a design with a width of 8000 pixels can\nhave a maximum height of 3125 pixels.',
)

export type CustomDesignTypeInput = typeof CustomDesignTypeInputSchema.infer

export const DesignTypeInputSchema = type(
  type(PresetDesignTypeInputSchema).and({ type: "'preset'" }),
)
  .or(type(CustomDesignTypeInputSchema).and({ type: "'custom'" }))
  .describe('The desired design type.')

export type DesignTypeInput = typeof DesignTypeInputSchema.infer

export const DesignTypeCreateDesignRequestSchema = type({
  type: type("'type_and_asset'").describe(
    "For backward compatibility, if `type` isn't specified in the request, the request type will be assumed to be `type_and_asset`.",
  ),
  'design_type?': DesignTypeInputSchema,
  'asset_id?': type('string').describe(
    'The ID of an asset to insert into the created design. Currently, this only supports image assets.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the design.'),
}).describe(
  'Create a design by specifying the design type and/or an asset.\nAt least one of `design_type` or `asset_id` must be defined.',
)

export type DesignTypeCreateDesignRequest = typeof DesignTypeCreateDesignRequestSchema.infer

export const DesignCreateDesignRequestSchema = type({
  type: "'design'",
  design_id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('The ID of the design to copy.'),
  'page_numbers?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      'The pages to copy from the source design. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
    ),
}).describe(
  "<Warning>\n\nCreating a copy of an existing design is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy of an existing design.",
)

export type DesignCreateDesignRequest = typeof DesignCreateDesignRequestSchema.infer

export const BrandTemplateCreateDesignRequestSchema = type({
  type: "'brand_template'",
  brand_template_id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('The ID of the brand template used to create a design copy.'),
  'page_numbers?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      'The pages to copy from the brand template. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
    ),
}).describe(
  "<Warning>\n\nCreating a copy from a brand template is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy from a brand template.",
)

export type BrandTemplateCreateDesignRequest = typeof BrandTemplateCreateDesignRequestSchema.infer

export const CreateDesignRequestSchema = type(
  type(type(DesignTypeCreateDesignRequestSchema).and({ type: "'type_and_asset'" })).or(
    type(DesignCreateDesignRequestSchema).and({ type: "'design'" }),
  ),
)
  .or(type(BrandTemplateCreateDesignRequestSchema).and({ type: "'brand_template'" }))
  .describe(
    "Body parameters for creating a new design. Use the `type` discriminator to choose the creation mode:\n\n- Use `type_and_asset` to create a design by specifying the design type and/or an asset.\n- Use `design` to create a copy of an existing design (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n- Use `brand_template` to create a design from a brand template (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type will be assumed to be `type_and_asset`.",
  )

export type CreateDesignRequest = typeof CreateDesignRequestSchema.infer

export const CreateDesignResponseSchema = type({ design: DesignSchema }).describe(
  'Details about the new design.',
)

export type CreateDesignResponse = typeof CreateDesignResponseSchema.infer

export const PrintPartnerDesignDimensionsUnitsSchema = type("'in' | 'cm' | 'mm'").describe(
  'The units of the dimensions.',
)

export type PrintPartnerDesignDimensionsUnits = typeof PrintPartnerDesignDimensionsUnitsSchema.infer

export const PrintPartnerDesignDimensionsSchema = type({
  width: type('number >= 1').describe('The width of the design.'),
  height: type('number >= 1').describe('The height of the design.'),
  units: PrintPartnerDesignDimensionsUnitsSchema,
}).describe(
  'Dimensions of the design. Used to match a product type, or to create a custom-size design if\nno product matches.\n\nWhen no matching product is found, the dimensions of each side, converted to pixels, must be\nbetween 40 and 8000, and the total area (width × height) must not exceed 25,000,000 pixels\nsquared.',
)

export type PrintPartnerDesignDimensions = typeof PrintPartnerDesignDimensionsSchema.infer

export const PrintPartnerDimensionsDesignSourceSchema = type({
  type: "'dimensions'",
  dimensions: PrintPartnerDesignDimensionsSchema,
  'product_type?': type('string').describe(
    "The product type is used alongside your dimensions to find a matching product in Canva Print's product catalogue, and templates for that product are recommended. If no match is found, only dimensions are used, so templates may include unrelated product types.",
  ),
}).describe(
  'Creates a design that matches your dimensions. Add a product type for more precise template matches.',
)

export type PrintPartnerDimensionsDesignSource =
  typeof PrintPartnerDimensionsDesignSourceSchema.infer

export const PrintPartnerProductIdDesignSourceSchema = type({
  type: "'partner_product_id'",
  partner_product_id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('The ID of the partner-defined product.'),
}).describe('Creates a design using an external partner product ID.')

export type PrintPartnerProductIdDesignSource = typeof PrintPartnerProductIdDesignSourceSchema.infer

export const PrintPartnerDesignSourceSchema = type(
  type(PrintPartnerDimensionsDesignSourceSchema).and({ type: "'dimensions'" }),
)
  .or(type(PrintPartnerProductIdDesignSourceSchema).and({ type: "'partner_product_id'" }))
  .describe('The desired source for the design creation.')

export type PrintPartnerDesignSource = typeof PrintPartnerDesignSourceSchema.infer

export const CreatePrintPartnerDesignRequestSchema = type({
  design_source: PrintPartnerDesignSourceSchema,
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the design.'),
  'bleed?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 150000',
  ).describe(
    'Bleed in microns to apply around the design in the editor. Bleed is the area\noutside the trim line used to avoid white edges after cutting. Use 0 for no bleed. If bleed is not\nspecified, a default of 3000 microns is used.',
  ),
  'min_pages?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
  ).describe(
    'Minimum number of pages the design must have in the editor. The user cannot\nreduce the page count below this value. If both min_pages and max_pages are\nprovided, min_pages must be less than or equal to max_pages.',
  ),
  'max_pages?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
  ).describe(
    'Maximum number of pages the design can have in the editor. The user cannot\nadd pages beyond this value. If both min_pages and max_pages are provided,\nmin_pages must be less than or equal to max_pages.',
  ),
}).describe('Body parameters for creating a new design for a Print Partner.')

export type CreatePrintPartnerDesignRequest = typeof CreatePrintPartnerDesignRequestSchema.infer

export const CreatePrintPartnerDesignResponseSchema = type({ design: DesignSchema }).describe(
  'Details about the new design.',
)

export type CreatePrintPartnerDesignResponse = typeof CreatePrintPartnerDesignResponseSchema.infer

export const GetDesignResponseSchema = type({ design: DesignSchema }).describe(
  'Successful response from a `getDesign` request.',
)

export type GetDesignResponse = typeof GetDesignResponseSchema.infer

export const GetPrintPartnerDesignResponseSchema = type({ design: DesignSchema }).describe(
  'Successful response from a `getPrintPartnerDesign` request.',
)

export type GetPrintPartnerDesignResponse = typeof GetPrintPartnerDesignResponseSchema.infer

export const PageDimensionsSchema = type({
  width: type('number').describe('The width of the design page in pixels.'),
  height: type('number').describe('The height of the design page in pixels.'),
}).describe(
  'The dimensions of a design page, if it is bounded. Design pages for non-bounded designs like Whiteboards and Docs will not include this property.',
)

export type PageDimensions = typeof PageDimensionsSchema.infer

export const DesignPageSchema = type({
  'id?': type('string').describe(
    'The ID of the page. This ID is unique within the design and can be used to\ncorrelate a page with per-page data from other APIs.\n\nSome designs might not have page IDs, in which case this property is omitted.',
  ),
  index: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
  ).describe(
    'WARNING: This property is deprecated. Use `page_number` instead, which returns an identical value.\n\nThe index of the page in the design. The first page in a design has the index value `1`.',
  ),
  page_number: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
  ).describe(
    'The 1-based page number within the design. The first page in a design has the value `1`.',
  ),
  'dimensions?': PageDimensionsSchema,
  'thumbnail?': ThumbnailSchema,
  design_type: DesignTypeOutputNameSchema,
}).describe('Basic details about a page in a design, such as the page number and thumbnail.')

export type DesignPage = typeof DesignPageSchema.infer

export const GetDesignPagesResponseSchema = type({
  items: type(DesignPageSchema).array().describe('The list of pages.'),
}).describe('Successful response from a `getDesignPages` request.')

export type GetDesignPagesResponse = typeof GetDesignPagesResponseSchema.infer

export const PdfExportFormatOptionSchema = type({
  'page_numbers?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
    ),
}).describe('Whether the design can be exported as a PDF.')

export type PdfExportFormatOption = typeof PdfExportFormatOptionSchema.infer

export const JpgExportFormatOptionSchema = type({
  'page_numbers?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
    ),
}).describe('Whether the design can be exported as a JPEG.')

export type JpgExportFormatOption = typeof JpgExportFormatOptionSchema.infer

export const PngExportFormatOptionSchema = type({
  'page_numbers?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
    ),
}).describe('Whether the design can be exported as a PNG.')

export type PngExportFormatOption = typeof PngExportFormatOptionSchema.infer

export const SvgExportFormatOptionSchema = type({
  'page_numbers?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
    ),
}).describe('Whether the design can be exported as an SVG.')

export type SvgExportFormatOption = typeof SvgExportFormatOptionSchema.infer

export const PptxExportFormatOptionSchema = type({
  'page_numbers?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
    ),
}).describe('Whether the design can be exported as a PPTX.')

export type PptxExportFormatOption = typeof PptxExportFormatOptionSchema.infer

export const GifExportFormatOptionSchema = type({
  'page_numbers?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
    ),
}).describe('Whether the design can be exported as a GIF.')

export type GifExportFormatOption = typeof GifExportFormatOptionSchema.infer

export const Mp4ExportFormatOptionSchema = type({
  'page_numbers?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
    ),
}).describe('Whether the design can be exported as an MP4.')

export type Mp4ExportFormatOption = typeof Mp4ExportFormatOptionSchema.infer

export const HtmlBundleExportFormatOptionSchema = type({
  'page_numbers?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
    ),
}).describe('Whether the design can be exported as an HTML bundle.')

export type HtmlBundleExportFormatOption = typeof HtmlBundleExportFormatOptionSchema.infer

export const HtmlStandaloneExportFormatOptionSchema = type({
  'page_numbers?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
    ),
}).describe('Whether the design can be exported as an standalone HTML file.')

export type HtmlStandaloneExportFormatOption = typeof HtmlStandaloneExportFormatOptionSchema.infer

export const CsvExportFormatOptionSchema = type({
  'page_numbers?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
    ),
}).describe('Whether the design can be exported as a CSV file.')

export type CsvExportFormatOption = typeof CsvExportFormatOptionSchema.infer

export const ExportFormatOptionsSchema = type({
  'pdf?': PdfExportFormatOptionSchema,
  'jpg?': JpgExportFormatOptionSchema,
  'png?': PngExportFormatOptionSchema,
  'svg?': SvgExportFormatOptionSchema,
  'pptx?': PptxExportFormatOptionSchema,
  'gif?': GifExportFormatOptionSchema,
  'mp4?': Mp4ExportFormatOptionSchema,
  'html_bundle?': HtmlBundleExportFormatOptionSchema,
  'html_standalone?': HtmlStandaloneExportFormatOptionSchema,
  'csv?': CsvExportFormatOptionSchema,
}).describe('The available file formats for exporting the design.')

export type ExportFormatOptions = typeof ExportFormatOptionsSchema.infer

export const GetDesignExportFormatsResponseSchema = type({
  formats: ExportFormatOptionsSchema,
}).describe('Successful response from a `getDesignExportFormats` request.')

export type GetDesignExportFormatsResponse = typeof GetDesignExportFormatsResponseSchema.infer

export const PageNumberSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
).describe(
  'The 1-based page number within the design. The first page in a design has the value `1`.',
)

export type PageNumber = typeof PageNumberSchema.infer

export const GetDesignDatasetResponseSchema = type({
  'dataset?': type({ '[string]': DataFieldSchema }).describe(
    'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
  ),
}).describe('Successful response from a `getDesignDataset` request.')

export type GetDesignDatasetResponse = typeof GetDesignDatasetResponseSchema.infer

export const DatasetDefinitionSchema = type({ '[string]': DataFieldSchema }).describe(
  'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
)

export type DatasetDefinition = typeof DatasetDefinitionSchema.infer

export const DesignGenerationDesignTypeV2Schema = type("'preset'").describe(
  'The kind of design type to generate.',
)

export type DesignGenerationDesignTypeV2 = typeof DesignGenerationDesignTypeV2Schema.infer

export const DesignGenerationDesignTypeNameV2Schema = type("'doc' | 'presentation'").describe(
  'The name of the design type to generate.',
)

export type DesignGenerationDesignTypeNameV2 = typeof DesignGenerationDesignTypeNameV2Schema.infer

export const DesignGenerationDesignTypeInputV2Schema = type({
  type: DesignGenerationDesignTypeV2Schema,
  name: DesignGenerationDesignTypeNameV2Schema,
}).describe('The preset Canva design type to generate.')

export type DesignGenerationDesignTypeInputV2 = typeof DesignGenerationDesignTypeInputV2Schema.infer

export const DesignGenerationOutlineSectionV2Schema = type({
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The slide title.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('A short description of what the slide should cover.'),
  'points?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    ).array(),
  )
    .and(type('unknown[] <= 50'))
    .describe('Optional individual points the slide should make.'),
}).describe('One slide in a presentation outline.')

export type DesignGenerationOutlineSectionV2 = typeof DesignGenerationOutlineSectionV2Schema.infer

export const DesignGenerationOutlineV2Schema = type({
  sections: type(type(DesignGenerationOutlineSectionV2Schema).array()).and(
    type('1 <= unknown[] <= 100'),
  ),
}).describe('The ordered slide structure for a generated presentation.')

export type DesignGenerationOutlineV2 = typeof DesignGenerationOutlineV2Schema.infer

export const CreateDesignGenerationJobRequestV2Schema = type({
  brief: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      'A description of the design to generate, including its subject, purpose,\nrequired wording, tone, and visual direction.',
    ),
  design_type: DesignGenerationDesignTypeInputV2Schema.describe(
    'The preset Canva design type to generate. Supports `doc` and `presentation`.',
  ),
  'outline?': DesignGenerationOutlineV2Schema.describe(
    'The slide structure to follow. This property is supported only when\n`design_type.name` is `presentation`.',
  ),
}).describe('The brief, design type, and optional presentation outline for generation.')

export type CreateDesignGenerationJobRequestV2 =
  typeof CreateDesignGenerationJobRequestV2Schema.infer

export const DesignGenerationJobStatusV2Schema = type(
  "'failed' | 'in_progress' | 'success'",
).describe(
  'The public status of the job. `result` is present only for `success`, and\n`error` is present only for `failed`.',
)

export type DesignGenerationJobStatusV2 = typeof DesignGenerationJobStatusV2Schema.infer

export const DesignGenerationJobResultV2Schema = type({ design: DesignSummarySchema }).describe(
  'Present only when the job status is `success`.',
)

export type DesignGenerationJobResultV2 = typeof DesignGenerationJobResultV2Schema.infer

export const DesignGenerationJobErrorCodeV2Schema = type(
  "'content_not_allowed' | 'generation_failed'",
).describe('The reason the design generation job failed.')

export type DesignGenerationJobErrorCodeV2 = typeof DesignGenerationJobErrorCodeV2Schema.infer

export const DesignGenerationJobErrorV2Schema = type({
  code: DesignGenerationJobErrorCodeV2Schema,
  message: type('string').describe('A human-readable description of what went wrong.'),
}).describe('Details about a failed design generation job.')

export type DesignGenerationJobErrorV2 = typeof DesignGenerationJobErrorV2Schema.infer

export const DesignGenerationJobV2Schema = type({
  id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('The public design generation job ID.'),
  status: DesignGenerationJobStatusV2Schema,
  'result?': DesignGenerationJobResultV2Schema,
  'error?': DesignGenerationJobErrorV2Schema,
}).describe('The status and result of a public design generation job.')

export type DesignGenerationJobV2 = typeof DesignGenerationJobV2Schema.infer

export const CreateDesignGenerationJobResponseV2Schema = type({ job: DesignGenerationJobV2Schema })

export type CreateDesignGenerationJobResponseV2 =
  typeof CreateDesignGenerationJobResponseV2Schema.infer

export const GetDesignGenerationJobResponseV2Schema = type({ job: DesignGenerationJobV2Schema })

export type GetDesignGenerationJobResponseV2 = typeof GetDesignGenerationJobResponseV2Schema.infer

export const DesignImportMetadataSchema = type({
  title_base64: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The design\'s title, encoded in Base64.\n\nThe maximum length of a design title in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows titles containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Design 😍" Base64 encoded\nis `TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ==`.',
    ),
  'mime_type?': type('string').describe(
    'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
  ),
}).describe(
  'Metadata about the design that you include as a header parameter when importing a design.',
)

export type DesignImportMetadata = typeof DesignImportMetadataSchema.infer

export const DesignImportStatusSchema = type("'failed' | 'in_progress' | 'success'").describe(
  'The status of the design import job.',
)

export type DesignImportStatus = typeof DesignImportStatusSchema.infer

export const DesignImportJobResultSchema = type({
  designs: type(DesignSummarySchema)
    .array()
    .describe(
      'A list of designs imported from the external file. It usually contains one item.\nImports with a large number of pages or assets are split into multiple designs.',
    ),
})

export type DesignImportJobResult = typeof DesignImportJobResultSchema.infer

export const DesignImportErrorCodeSchema = type(
  "'design_creation_throttled' | 'design_import_throttled' | 'duplicate_import' | 'internal_error' | 'invalid_file' | 'fetch_failed'",
).describe(
  'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
)

export type DesignImportErrorCode = typeof DesignImportErrorCodeSchema.infer

export const DesignImportErrorSchema = type({
  code: DesignImportErrorCodeSchema,
  message: type('string').describe('A human-readable description of what went wrong.'),
}).describe('If the import job fails, this object provides details about the error.')

export type DesignImportError = typeof DesignImportErrorSchema.infer

export const DesignImportJobSchema = type({
  id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('The ID of the design import job.'),
  status: DesignImportStatusSchema,
  'result?': DesignImportJobResultSchema,
  'error?': DesignImportErrorSchema,
}).describe('The status of the design import job.')

export type DesignImportJob = typeof DesignImportJobSchema.infer

export const CreateDesignImportJobResponseSchema = type({ job: DesignImportJobSchema })

export type CreateDesignImportJobResponse = typeof CreateDesignImportJobResponseSchema.infer

export const GetDesignImportJobResponseSchema = type({ job: DesignImportJobSchema })

export type GetDesignImportJobResponse = typeof GetDesignImportJobResponseSchema.infer

export const CreateUrlImportJobRequestSchema = type({
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('A title for the design.'),
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
    ),
  'mime_type?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
    ),
})

export type CreateUrlImportJobRequest = typeof CreateUrlImportJobRequestSchema.infer

export const CreateUrlImportJobResponseSchema = type({ job: DesignImportJobSchema })

export type CreateUrlImportJobResponse = typeof CreateUrlImportJobResponseSchema.infer

export const GetUrlImportJobResponseSchema = type({ job: DesignImportJobSchema })

export type GetUrlImportJobResponse = typeof GetUrlImportJobResponseSchema.infer

export const ImageSourceSchema = type({
  asset_id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe(
      "The ID of an image asset in the user's Canva account.\n\nThe asset must be one of the following image types: `png`, `jpeg`, `gif`,\n`webp`, `heic`, `heif`, `avif`, `tiff`, `jp2`, `jpx`, `jpm`, or `jxr`. Video\nassets are not supported.",
    ),
}).describe('The image to convert into a design.')

export type ImageSource = typeof ImageSourceSchema.infer

export const CreateImageToDesignImportJobRequestSchema = type({
  image: ImageSourceSchema,
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('A title for the created design. If not provided, Canva generates a title.'),
})

export type CreateImageToDesignImportJobRequest =
  typeof CreateImageToDesignImportJobRequestSchema.infer

export const ImageToDesignImportJobResultSchema = type({ design: DesignSummarySchema })

export type ImageToDesignImportJobResult = typeof ImageToDesignImportJobResultSchema.infer

export const ImageToDesignImportErrorCodeSchema = type(
  "'bad_input' | 'moderation_error' | 'quota_exceeded' | 'design_creation_throttled' | 'internal_error'",
).describe(
  'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
)

export type ImageToDesignImportErrorCode = typeof ImageToDesignImportErrorCodeSchema.infer

export const ImageToDesignImportErrorSchema = type({
  code: ImageToDesignImportErrorCodeSchema,
  message: type('string').describe('A human-readable description of what went wrong.'),
}).describe('If the import job fails, this object provides details about the error.')

export type ImageToDesignImportError = typeof ImageToDesignImportErrorSchema.infer

export const ImageToDesignImportJobSchema = type({
  id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('The ID of the image-to-design import job.'),
  status: DesignImportStatusSchema,
  'result?': ImageToDesignImportJobResultSchema,
  'error?': ImageToDesignImportErrorSchema,
}).describe('The status and result of an image-to-design import job.')

export type ImageToDesignImportJob = typeof ImageToDesignImportJobSchema.infer

export const CreateImageToDesignImportJobResponseSchema = type({
  job: ImageToDesignImportJobSchema,
})

export type CreateImageToDesignImportJobResponse =
  typeof CreateImageToDesignImportJobResponseSchema.infer

export const GetImageToDesignImportJobResponseSchema = type({ job: ImageToDesignImportJobSchema })

export type GetImageToDesignImportJobResponse = typeof GetImageToDesignImportJobResponseSchema.infer

export const FeatureQuotaExceededErrorSchema = type(ErrorSchema)
  .and(
    type({
      upsell_url: type('string').describe(
        'URL to redirect users to upgrade their Canva account and reset their quota.',
      ),
    }),
  )
  .describe('Feature quota exceeded')

export type FeatureQuotaExceededError = typeof FeatureQuotaExceededErrorSchema.infer

export const OauthErrorSchema = type({
  error: ErrorCodeSchema,
  error_description: type('string').describe('A human-readable description of what went wrong.'),
})

export type OauthError = typeof OauthErrorSchema.infer

export const ExportQualitySchema = type("'regular' | 'pro'").describe(
  'Specifies the export quality of the design.',
)

export type ExportQuality = typeof ExportQualitySchema.infer

export const ExportPageSizeSchema = type("'a4' | 'a3' | 'letter' | 'legal'").describe(
  'The paper size of the export PDF file. The `size` attribute is only supported for Documents (Canva Docs).',
)

export type ExportPageSize = typeof ExportPageSizeSchema.infer

export const PdfExportFormatSchema = type({
  type: "'pdf'",
  'export_quality?': ExportQualitySchema,
  'size?': ExportPageSizeSchema,
  'pages?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
    ),
}).describe('Export the design as a PDF. Providing a paper size is optional.')

export type PdfExportFormat = typeof PdfExportFormatSchema.infer

export const JpgExportFormatSchema = type({
  type: "'jpg'",
  'export_quality?': ExportQualitySchema,
  quality: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  ).describe(
    'For the `jpg` type, the `quality` of the exported JPEG determines how compressed the exported file should be. A _low_ `quality` value will create a file with a smaller file size, but the resulting file will have pixelated artifacts when compared to a file created with a _high_ `quality` value.',
  ),
  'height?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 40 & number.integer <= 25000',
  ).describe(
    "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  ),
  'width?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 40 & number.integer <= 25000',
  ).describe(
    "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  ),
  'pages?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
    ),
}).describe(
  "Export the design as a JPEG. Compression quality must be provided. Height or width (or both)\nmay be specified, otherwise the file will be exported at it's default size.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
)

export type JpgExportFormat = typeof JpgExportFormatSchema.infer

export const PngExportFormatSchema = type({
  type: "'png'",
  'export_quality?': ExportQualitySchema,
  'height?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 40 & number.integer <= 25000',
  ).describe(
    "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  ),
  'width?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 40 & number.integer <= 25000',
  ).describe(
    "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  ),
  'lossless?': type('boolean').describe(
    'If set to `true` (default), the PNG is exported without compression.\n\nIf set to `false`, the PNG is compressed using a lossy compression algorithm.\n\nAVAILABILITY: Lossy PNG compression is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `false`, the export operation will fail.',
  ),
  'transparent_background?': type('boolean').describe(
    'If set to `true`, the PNG is exported with a transparent background.\n\nAVAILABILITY: This option is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `true`, the export operation will fail.',
  ),
  'as_single_image?': type('boolean').describe(
    'When `true`, multi-page designs are merged into a single image.\nWhen `false` (default), each page is exported as a separate image.',
  ),
  'pages?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
    ),
}).describe(
  "Export the design as a PNG. Height or width (or both) may be specified, otherwise\nthe file will be exported at it's default size. You may also specify whether to export the\nfile losslessly, and whether to export a multi-page design as a single image.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
)

export type PngExportFormat = typeof PngExportFormatSchema.infer

export const PptxExportFormatSchema = type({
  type: "'pptx'",
  'pages?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
    ),
}).describe('Export the design as a PPTX.')

export type PptxExportFormat = typeof PptxExportFormatSchema.infer

export const GifExportFormatSchema = type({
  type: "'gif'",
  'export_quality?': ExportQualitySchema,
  'height?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 40 & number.integer <= 25000',
  ).describe(
    "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  ),
  'width?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 40 & number.integer <= 25000',
  ).describe(
    "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  ),
  'pages?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
    ),
}).describe(
  "Export the design as a GIF. Height or width (or both) may be specified, otherwise the file\nwill be exported at it's default size. Large designs will be scaled down, and aspect ratio\nwill always be maintained.",
)

export type GifExportFormat = typeof GifExportFormatSchema.infer

export const Mp4ExportQualitySchema = type(
  "'horizontal_480p' | 'horizontal_720p' | 'horizontal_1080p' | 'horizontal_4k' | 'vertical_480p' | 'vertical_720p' | 'vertical_1080p' | 'vertical_4k'",
).describe(
  "The resolution of the exported video, as a target number of pixels. The resolution is one of\n`480p`, `720p`, `1080p` or `4k`.\n\nThe exported video always has the same aspect ratio as the design, which matches creating a\ndownload from the Canva editor. The resolution sets how many pixels to target, and the\ndesign's aspect ratio decides how they're split between width and height, so the\n`horizontal` and `vertical` values of a given resolution produce the same output:\n\n- A 2160x3840 portrait design exported as `horizontal_4k` is 2160x3840, not 3840x2160. The\n  orientation in the value's name doesn't rotate or crop the design.\n- A 1000x2000 design exported as `horizontal_720p` is 678x1357, the 1:2 size closest to the\n  921,600 pixels of 1280x720. Aspect ratios that don't match a standard video size aren't\n  rounded to one.\n- A square design exported as `horizontal_4k` or `vertical_4k` is 2880x2880, the square with\n  the same number of pixels as 3840x2160.",
)

export type Mp4ExportQuality = typeof Mp4ExportQualitySchema.infer

export const Mp4ExportFormatSchema = type({
  type: "'mp4'",
  'export_quality?': ExportQualitySchema,
  quality: Mp4ExportQualitySchema,
  'pages?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
    ),
}).describe('Export the design as an MP4. You must specify the quality of the exported video.')

export type Mp4ExportFormat = typeof Mp4ExportFormatSchema.infer

export const HtmlBundleExportFormatSchema = type({
  type: "'html_bundle'",
  'pages?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
    ).array(),
  )
    .and(type('unknown[] == 1'))
    .describe(
      'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
    ),
}).describe(
  'Export the email design as an HTML bundle. An HTML bundle is a zip file that contains an HTML file and the associated assets.',
)

export type HtmlBundleExportFormat = typeof HtmlBundleExportFormatSchema.infer

export const HtmlStandaloneExportFormatSchema = type({
  type: "'html_standalone'",
  'pages?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
    ).array(),
  )
    .and(type('unknown[] == 1'))
    .describe(
      'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
    ),
}).describe('Export the email design as a standalone HTML file with hosted assets.')

export type HtmlStandaloneExportFormat = typeof HtmlStandaloneExportFormatSchema.infer

export const CsvExportFormatSchema = type({
  type: "'csv'",
  'pages?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
    ),
}).describe(
  'Export the design as a CSV file. CSV export is only available for designs that contain\ntabular data, such as Canva Sheets.',
)

export type CsvExportFormat = typeof CsvExportFormatSchema.infer

export const ExportFormatSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(type(PdfExportFormatSchema).and({ type: "'pdf'" })).or(
                type(JpgExportFormatSchema).and({ type: "'jpg'" }),
              ),
            ).or(type(PngExportFormatSchema).and({ type: "'png'" })),
          ).or(type(PptxExportFormatSchema).and({ type: "'pptx'" })),
        ).or(type(GifExportFormatSchema).and({ type: "'gif'" })),
      ).or(type(Mp4ExportFormatSchema).and({ type: "'mp4'" })),
    ).or(type(HtmlBundleExportFormatSchema).and({ type: "'html_bundle'" })),
  ).or(type(HtmlStandaloneExportFormatSchema).and({ type: "'html_standalone'" })),
)
  .or(type(CsvExportFormatSchema).and({ type: "'csv'" }))
  .describe('Details about the desired export format.')

export type ExportFormat = typeof ExportFormatSchema.infer

export const CreateDesignExportJobRequestSchema = type({
  design_id: type('string').describe('The design ID.'),
  format: ExportFormatSchema,
}).describe(
  'Body parameters for starting an export job for a design.\nIt must include a design ID, and one of the supported export formats.',
)

export type CreateDesignExportJobRequest = typeof CreateDesignExportJobRequestSchema.infer

export const DesignExportStatusSchema = type("'failed' | 'in_progress' | 'success'").describe(
  'The export status of the job. A newly created job will be `in_progress` and will eventually\nbecome `success` or `failed`.',
)

export type DesignExportStatus = typeof DesignExportStatusSchema.infer

export const ExportErrorCodeSchema = type(
  "'license_required' | 'approval_required' | 'internal_failure'",
).describe('If the export failed, this specifies the reason why it failed.')

export type ExportErrorCode = typeof ExportErrorCodeSchema.infer

export const ExportErrorSchema = type({
  code: ExportErrorCodeSchema,
  message: type('string').describe('A human-readable description of what went wrong.'),
}).describe('If the export fails, this object provides details about the error.')

export type ExportError = typeof ExportErrorSchema.infer

export const ExportJobSchema = type({
  id: type('string').describe('The export job ID.'),
  status: DesignExportStatusSchema,
  'urls?': type('string[]').describe(
    'Download URL(s) for the completed export job. These URLs expire after 24 hours.\n\nDepending on the design type and export format, there is a download URL for each page in the design. The list is sorted by page order.',
  ),
  'error?': ExportErrorSchema,
}).describe('The status of the export job.')

export type ExportJob = typeof ExportJobSchema.infer

export const CreateDesignExportJobResponseSchema = type({ job: ExportJobSchema })

export type CreateDesignExportJobResponse = typeof CreateDesignExportJobResponseSchema.infer

export const PrintPartnerExportDimensionsUnitsSchema = type("'px' | 'in' | 'cm' | 'mm'").describe(
  'The units of the dimensions. If no units are specified, pixels are used.',
)

export type PrintPartnerExportDimensionsUnits = typeof PrintPartnerExportDimensionsUnitsSchema.infer

export const PrintPartnerExportDimensionsSchema = type({
  'width?': type('number >= 1').describe(
    "The width of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  ),
  'height?': type('number >= 1').describe(
    "The height of the exported image.  Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  ),
  'units?': PrintPartnerExportDimensionsUnitsSchema,
}).describe(
  'Dimensions of the export in the specified units. The design dimensions must be\nwithin a scale factor of 0.3 and 3 of the requested export dimensions.',
)

export type PrintPartnerExportDimensions = typeof PrintPartnerExportDimensionsSchema.infer

export const PrintPartnerPdfExportFormatSchema = type({
  type: "'pdf'",
  'bleed?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 150000',
  ).describe(
    'The size of the bleed that should be added to the design. The units of the bleed must be microns. This should match the bleed value used when creating the design with the [Create print partner design API](https://www.canva.dev/docs/apps/rest-apis/reference/print-partner/create-print-partner-design/). Use 0 for no bleed. If bleed is not specified, a default of 3000 microns is used.',
  ),
  'crop_marks?': type('boolean').describe('Whether crop marks should be added to the image.'),
  'cmyk?': type('boolean').describe('Whether the PDF color space should be converted to CMYK.'),
  'pdfx?': type('boolean').describe(
    'Whether the PDF standard should be updated to PDF/X, a printer friendly\nstandard.',
  ),
}).describe('Export the design as a Print-quality PDF.')

export type PrintPartnerPdfExportFormat = typeof PrintPartnerPdfExportFormatSchema.infer

export const PrintPartnerJpgExportFormatSchema = type({ type: "'jpg'" }).describe(
  'Export the design as a print-quality JPEG.',
)

export type PrintPartnerJpgExportFormat = typeof PrintPartnerJpgExportFormatSchema.infer

export const PrintPartnerPngExportFormatSchema = type({ type: "'png'" }).describe(
  'Export the design as a print-quality PNG.',
)

export type PrintPartnerPngExportFormat = typeof PrintPartnerPngExportFormatSchema.infer

export const PrintPartnerExportFormatSchema = type(
  type(type(PrintPartnerPdfExportFormatSchema).and({ type: "'pdf'" })).or(
    type(PrintPartnerJpgExportFormatSchema).and({ type: "'jpg'" }),
  ),
)
  .or(type(PrintPartnerPngExportFormatSchema).and({ type: "'png'" }))
  .describe('Details about the desired export format.')

export type PrintPartnerExportFormat = typeof PrintPartnerExportFormatSchema.infer

export const CreatePrintPartnerDesignExportJobRequestSchema = type({
  design_id: type('string').describe('The design ID.'),
  'dimensions?': PrintPartnerExportDimensionsSchema,
  format: PrintPartnerExportFormatSchema,
  'pages?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  )
    .array()
    .describe(
      "To specify which pages to export in a multi-page design, provide the page\nnumbers as an array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
    ),
}).describe(
  'Body parameters for starting a Print Partner export job for a design.\nIt must include a design ID. Canva Docs are not supported for export.',
)

export type CreatePrintPartnerDesignExportJobRequest =
  typeof CreatePrintPartnerDesignExportJobRequestSchema.infer

export const CreatePrintPartnerDesignExportJobResponseSchema = type({ job: ExportJobSchema })

export type CreatePrintPartnerDesignExportJobResponse =
  typeof CreatePrintPartnerDesignExportJobResponseSchema.infer

export const GetDesignExportJobResponseSchema = type({ job: ExportJobSchema })

export type GetDesignExportJobResponse = typeof GetDesignExportJobResponseSchema.infer

export const ExportHeightSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 40 & number.integer <= 25000',
).describe(
  "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
)

export type ExportHeight = typeof ExportHeightSchema.infer

export const ExportWidthSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 40 & number.integer <= 25000',
).describe(
  "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
)

export type ExportWidth = typeof ExportWidthSchema.infer

export const FolderItemSortBySchema = type(
  "'created_ascending' | 'created_descending' | 'modified_ascending' | 'modified_descending' | 'title_ascending' | 'title_descending'",
)

export type FolderItemSortBy = typeof FolderItemSortBySchema.infer

export const FolderItemTypeSchema = type("'design' | 'folder' | 'image' | 'brand_template'")

export type FolderItemType = typeof FolderItemTypeSchema.infer

export const FolderItemPinStatusSchema = type("'any' | 'pinned'").describe(
  'Filter folder items by their pinned status.',
)

export type FolderItemPinStatus = typeof FolderItemPinStatusSchema.infer

export const FolderSchema = type({
  id: type('string').describe('The folder ID.'),
  name: type('string').describe('The folder name.'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    ),
  'thumbnail?': ThumbnailSchema,
}).describe('The folder object, which contains metadata about the folder.')

export type Folder = typeof FolderSchema.infer

export const GetFolderResponseSchema = type({ folder: FolderSchema }).describe('The folder ID.')

export type GetFolderResponse = typeof GetFolderResponseSchema.infer

export const CreateFolderRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the folder.'),
  parent_folder_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      "The folder ID of the parent folder. To create a new folder at the top level of a user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.\nTo create it in their Uploads folder, use `uploads`.",
    ),
}).describe('Body parameters for creating a new folder.')

export type CreateFolderRequest = typeof CreateFolderRequestSchema.infer

export const CreateFolderResponseSchema = type({ 'folder?': FolderSchema }).describe(
  'Details about the new folder.',
)

export type CreateFolderResponse = typeof CreateFolderResponseSchema.infer

export const UpdateFolderRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The folder name, as shown in the Canva UI.'),
}).describe("Body parameters for updating the folder's details.")

export type UpdateFolderRequest = typeof UpdateFolderRequestSchema.infer

export const UpdateFolderResponseSchema = type({ 'folder?': FolderSchema }).describe(
  'Details about the updated folder.',
)

export type UpdateFolderResponse = typeof UpdateFolderResponseSchema.infer

export const FolderItemSchema = type({ type: "'folder'", folder: FolderSchema }).describe(
  'Details about the folder.',
)

export type FolderItem = typeof FolderItemSchema.infer

export const DesignItemSchema = type({ type: "'design'", design: DesignSummarySchema }).describe(
  'Details about the design.',
)

export type DesignItem = typeof DesignItemSchema.infer

export const ImageItemSchema = type({ type: "'image'", image: AssetSummarySchema }).describe(
  'Details about the image asset.',
)

export type ImageItem = typeof ImageItemSchema.infer

export const BrandTemplateItemSchema = type({
  type: "'brand_template'",
  brand_template: BrandTemplateSummarySchema,
}).describe('Details about the brand template.')

export type BrandTemplateItem = typeof BrandTemplateItemSchema.infer

export const FolderItemSummarySchema = type(
  type(
    type(type(FolderItemSchema).and({ type: "'folder'" })).or(
      type(DesignItemSchema).and({ type: "'design'" }),
    ),
  ).or(type(ImageItemSchema).and({ type: "'image'" })),
)
  .or(type(BrandTemplateItemSchema).and({ type: "'brand_template'" }))
  .describe('Details about the folder item.')

export type FolderItemSummary = typeof FolderItemSummarySchema.infer

export const ListFolderItemsResponseSchema = type({
  items: type(FolderItemSummarySchema).array().describe('An array of items in the folder.'),
  'continuation?': type('string').describe(
    'If the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
  ),
}).describe(
  'A list of the items in a folder.\nIf the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
)

export type ListFolderItemsResponse = typeof ListFolderItemsResponseSchema.infer

export const MoveFolderItemRequestSchema = type({
  to_folder_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      "The ID of the folder you want to move the item to (the destination folder).\nIf you want to move the item to the top level of a Canva user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.",
    ),
  item_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The ID of the item you want to move. Currently, video assets are not supported.'),
}).describe('Body parameters for moving the folder.')

export type MoveFolderItemRequest = typeof MoveFolderItemRequestSchema.infer

export const FolderSummarySchema = type({
  id: type('string').describe('The folder ID.'),
  'title?': type('string').describe(
    'The folder name, as shown in the Canva UI. This property is deprecated, so you should\nuse the `name` property instead.',
  ),
  name: type('string').describe('The folder name, as shown in the Canva UI.'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    ),
  'url?': type('string').describe('The folder URL.'),
}).describe(
  'This object contains some folder metadata. You can retrieve additional metadata\nusing the folder ID and the `/v1/folders/{folderId}` endpoint.',
)

export type FolderSummary = typeof FolderSummarySchema.infer

export const GroupSchema = type({
  id: type('string').describe('The ID of the group with permissions to access the design.'),
  'display_name?': type('string').describe('The display name of the group.'),
  external: type('boolean').describe(
    "Is the user making the API call (the authenticated user) and the Canva Group\nfrom different Canva Teams?\n\n- When `true`, the user and the group aren't in the same Canva Team.\n- When `false`, the user and the group are in the same Canva Team.",
  ),
}).describe(
  "Metadata for the Canva Group, consisting of the Group ID,\ndisplay name, and whether it's an external Canva Group.",
)

export type Group = typeof GroupSchema.infer

export const ImageGenerationAspectRatioSchema = type(
  "'square' | 'landscape' | 'portrait' | 'landscape_3_2' | 'portrait_2_3' | 'portrait_4_5' | 'landscape_4_3' | 'portrait_3_4' | 'landscape_5_4' | 'landscape_2_1' | 'portrait_1_2'",
).describe(
  "The aspect ratio of the generated image. Every aspect ratio is supported by every model\nyou can select with `model`, so the choice of model never limits the aspect ratios you\ncan use. The pixel dimensions of the output depend on the model. The job result reports\nthe actual `width` and `height`. If you omit the aspect ratio, Canva chooses one for the\nimage. Don't rely on a specific default: set the aspect ratio when the shape matters.",
)

export type ImageGenerationAspectRatio = typeof ImageGenerationAspectRatioSchema.infer

export const ImageGenerationModelSchema = type(
  "'craft_v1_2k' | 'lucid_origin' | 'z_image_turbo'",
).describe(
  "The model to use for image generation. We recommend omitting this parameter: Canva\nthen selects the best available model for the request and falls back to another\nmodel if one is temporarily unavailable. Set it only if you need a specific model's\noutput. If the requested model can't serve the request, the job fails. Canva never\nuses a different model to serve the request.\n\nThe model strengths below are based on Canva's evaluations. Results vary by\nprompt, so test with your own prompts before pinning a model.",
)

export type ImageGenerationModel = typeof ImageGenerationModelSchema.infer

export const NoneImageGenerationAssetUploadSchema = type({ type: "'none'" }).describe(
  "Don't save the generated image. The result contains only its download URL.",
)

export type NoneImageGenerationAssetUpload = typeof NoneImageGenerationAssetUploadSchema.infer

export const UploadImageGenerationAssetUploadSchema = type({
  type: "'upload'",
  'asset_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "A name for the image asset. Canva doesn't localize this value, so provide a name in\nthe user's language. If omitted, Canva generates a name for the asset.",
    ),
}).describe(
  "Save the generated image as an image asset in the user's Canva account. The asset appears\nin the user's Uploads, and the generated image in the result includes the `asset`\nalongside its download `url`.",
)

export type UploadImageGenerationAssetUpload = typeof UploadImageGenerationAssetUploadSchema.infer

export const ImageGenerationAssetUploadSchema = type(
  type(NoneImageGenerationAssetUploadSchema).and({ type: "'none'" }),
)
  .or(type(UploadImageGenerationAssetUploadSchema).and({ type: "'upload'" }))
  .describe(
    "Whether to save the generated image as an image asset in the user's Canva account.\nOmitting `asset_upload` (or using `type: none`) returns only a download URL.\n\nSaving the asset (`type: upload`) requires a user access token.",
  )

export type ImageGenerationAssetUpload = typeof ImageGenerationAssetUploadSchema.infer

export const CreateImageGenerationJobRequestSchema = type({
  prompt: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe('A plain-text description of the image to generate.'),
  'aspect_ratio?': ImageGenerationAspectRatioSchema,
  'model?': ImageGenerationModelSchema,
  idempotency_key: type('string.uuid').describe(
    'A key to make create requests idempotent. Retrying with the same key returns the\noriginal job without creating a duplicate, even if the other request parameters\ndiffer. Keys are held for 24 hours from job creation.',
  ),
  'asset_upload?': ImageGenerationAssetUploadSchema,
})

export type CreateImageGenerationJobRequest = typeof CreateImageGenerationJobRequestSchema.infer

export const ImageGenerationJobStatusSchema = type("'failed' | 'in_progress' | 'success'").describe(
  "The status of the image generation job. A newly created job will be `in_progress` and\nwill eventually become `success` or `failed`. If the status is `success`, the job's\n`result` is present.",
)

export type ImageGenerationJobStatus = typeof ImageGenerationJobStatusSchema.infer

export const GeneratedImageSchema = type({
  url: type('string').describe(
    'A download URL for the generated image. The download URL is only valid for 24\nhours.',
  ),
  'asset?': AssetSummarySchema.describe(
    "The image asset the generated image was saved as. Only present if the job was created\nwith `asset_upload` set to `type: upload` and the asset still exists (for example, it's\nabsent if the user has since deleted the asset).",
  ),
  width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the generated image in pixels.',
  ),
  height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the generated image in pixels.',
  ),
}).describe('A generated image.')

export type GeneratedImage = typeof GeneratedImageSchema.infer

export const ImageGenerationJobResultSchema = type({ image: GeneratedImageSchema }).describe(
  'Result of the image generation job. Only present if job status is `success`.',
)

export type ImageGenerationJobResult = typeof ImageGenerationJobResultSchema.infer

export const ImageGenerationErrorCodeSchema = type(
  "'unsafe_input' | 'timeout' | 'model_not_available' | 'model_retired' | 'internal_error'",
).describe('Error code indicating what went wrong with the image generation.')

export type ImageGenerationErrorCode = typeof ImageGenerationErrorCodeSchema.infer

export const ImageGenerationErrorSchema = type({
  code: ImageGenerationErrorCodeSchema,
  message: type('string').describe('A human-readable description of what went wrong.'),
}).describe(
  'If the image generation job fails, this object provides details about the error. Only present if status is `failed`.',
)

export type ImageGenerationError = typeof ImageGenerationErrorSchema.infer

export const ImageGenerationJobSchema = type({
  id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('The image generation job ID.'),
  status: ImageGenerationJobStatusSchema,
  'result?': ImageGenerationJobResultSchema,
  'error?': ImageGenerationErrorSchema,
}).describe(
  "Details about the image generation job. If the job status is `success`, the job's\n`result` is present.",
)

export type ImageGenerationJob = typeof ImageGenerationJobSchema.infer

export const ImageGenerationModelExpirySchema = type({
  model: ImageGenerationModelSchema,
  expires_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the model stops being available, as a Unix timestamp (in seconds since the Unix\nEpoch).',
    ),
}).describe(
  "Notice that the `model` requested is scheduled for retirement. Only present when the\nrequest pins a model that has an expiry time. From the expiry time, new jobs that pin the\nmodel fail with the `model_retired` error code and don't include this notice. Canva doesn't\nguarantee a minimum notice period, so handle this notice as soon as it appears: switch to a\ndifferent model, or omit `model` to let Canva select one.",
)

export type ImageGenerationModelExpiry = typeof ImageGenerationModelExpirySchema.infer

export const CreateImageGenerationJobResponseSchema = type({
  job: ImageGenerationJobSchema,
  'model_expiry?': ImageGenerationModelExpirySchema,
})

export type CreateImageGenerationJobResponse = typeof CreateImageGenerationJobResponseSchema.infer

export const GetImageGenerationJobResponseSchema = type({ job: ImageGenerationJobSchema })

export type GetImageGenerationJobResponse = typeof GetImageGenerationJobResponseSchema.infer

export const BackgroundRemovalImageTransformationSchema = type({
  type: type("'background_removal'").describe(
    'The type of transformation to apply. Currently, the only supported value is\n`background_removal`.',
  ),
}).describe(
  'Removes the background from an image, keeping the foreground subject. The resulting\nimage has a transparent background. This transformation takes no parameters.\n\nThe output image is limited to a maximum of 25 megapixels. If the source image is\nlarger, the output image is scaled down to stay within this limit.\n\nRequires the user to have the `background_removal` capability. To check this before\ncreating a job, use the\n[Get user capabilities API](https://www.canva.dev/docs/apps/rest-apis/reference/users/get-user-capabilities/).',
)

export type BackgroundRemovalImageTransformation =
  typeof BackgroundRemovalImageTransformationSchema.infer

export const ImageTransformationTypeSchema = type(BackgroundRemovalImageTransformationSchema)
  .and({ type: "'background_removal'" })
  .describe(
    'A transformation to apply to the image asset. Each transformation type is identified\nby its `type` value and declares its own parameters; `background_removal` takes no\nparameters.',
  )

export type ImageTransformationType = typeof ImageTransformationTypeSchema.infer

export const CreateImageTransformationJobRequestSchema = type({
  asset_id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe(
      "The ID of the source asset to transform. The asset must be an image asset;\nreferencing any other asset type (such as a video) fails with an\n`unsupported_content_type` error.\n\nThe asset must also have finished uploading. An asset that is still uploading has no\nimage to transform yet and fails with an `asset_not_ready` error. If you've just\ncreated the asset, poll its upload job — for example with the\n[Get asset upload job](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-asset-upload-job/)\nendpoint — until it returns a `success` status before starting a transformation.",
    ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "A name for the new image asset that the job produces. Canva doesn't localize this\nvalue, so provide a name in the user's language. When omitted, the new asset inherits\nthe name of the source asset.",
    ),
  transformations: type(type(ImageTransformationTypeSchema).array())
    .and(type('1 <= unknown[] <= 20'))
    .describe(
      "The transformations to apply, in order. Must contain at least one transformation.\nEach transformation is stacked on the result of the previous one. The job's result\nis a single new image asset with all of the transformations applied; intermediate\nresults are not returned.",
    ),
  'idempotency_key?': type('string.uuid').describe(
    "A key that makes the request idempotent. If you retry a request with the same key,\nthe API returns the original job instead of starting a new transformation, even if\nthe other request parameters differ. Canva keeps each key for 24 hours after the job\nis created. If you don't specify a key, each request starts a new job.",
  ),
})

export type CreateImageTransformationJobRequest =
  typeof CreateImageTransformationJobRequestSchema.infer

export const ImageTransformationJobStatusSchema = type(
  "'failed' | 'in_progress' | 'success'",
).describe(
  "The status of the image transformation job. A newly created job will be `in_progress`\nand will eventually become `success` or `failed`. A job may also complete\nimmediately, returning `success` or `failed` from job creation. If the status is\n`success`, the job's `result` is present.",
)

export type ImageTransformationJobStatus = typeof ImageTransformationJobStatusSchema.infer

export const ImageTransformationJobResultSchema = type({
  asset: AssetSchema.describe(
    'The new image asset produced by applying all of the requested transformations.',
  ),
  'url?': type('string').describe(
    "A URL for retrieving the transformed image at full resolution.\nThis URL is temporary and includes a query string that's required for retrieving the\nimage. To get a new URL, call the\n[Get image transformation job](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/)\nAPI again.\n\nOnly present if the user is allowed to access the transformed image at full\nresolution. For example, it's omitted if the source asset contains premium content\nthat the user doesn't have a license for.",
  ),
}).describe('Result of the image transformation job. Only present if the job status is `success`.')

export type ImageTransformationJobResult = typeof ImageTransformationJobResultSchema.infer

export const ImageTransformationErrorCodeSchema = type(
  "'no_foreground_found' | 'quota_exceeded' | 'internal_error'",
).describe('Error code indicating what went wrong with the image transformation.')

export type ImageTransformationErrorCode = typeof ImageTransformationErrorCodeSchema.infer

export const ImageTransformationErrorSchema = type({
  code: ImageTransformationErrorCodeSchema,
  message: type('string').describe('A human-readable description of what went wrong.'),
}).describe(
  'If the image transformation job fails, this object provides details about the error.\nOnly present if the job status is `failed`.',
)

export type ImageTransformationError = typeof ImageTransformationErrorSchema.infer

export const ImageTransformationJobSchema = type({
  'id?': type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe(
      'The image transformation job ID. Only present if the job status is `in_progress`.\nA job that completes immediately returns its `result` or `error` directly and has\nno ID to poll.',
    ),
  status: ImageTransformationJobStatusSchema,
  'result?': ImageTransformationJobResultSchema,
  'error?': ImageTransformationErrorSchema,
}).describe(
  "Details about the image transformation job. If the job status is `success`, the job's\n`result` is present.",
)

export type ImageTransformationJob = typeof ImageTransformationJobSchema.infer

export const CreateImageTransformationJobResponseSchema = type({
  job: ImageTransformationJobSchema,
})

export type CreateImageTransformationJobResponse =
  typeof CreateImageTransformationJobResponseSchema.infer

export const GetImageTransformationJobResponseSchema = type({ job: ImageTransformationJobSchema })

export type GetImageTransformationJobResponse = typeof GetImageTransformationJobResponseSchema.infer

export const JsonWebKeySetSchema = type({
  keys: type(JsonWebKeySchema)
    .array()
    .describe('An array of JSON Web Key values. The order of keys has no meaning.'),
})

export type JsonWebKeySet = typeof JsonWebKeySetSchema.infer

export const DesignMergeSourceForInsertPagesOperationSchema = type({
  type: type("'design'").describe('The type of source to insert pages from.'),
  design_id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('The ID of the source design.'),
  'page_numbers?': type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      'One-based page numbers to insert from the source design. If omitted, all pages from the design are inserted.',
    ),
}).describe('A design source from which pages are inserted.')

export type DesignMergeSourceForInsertPagesOperation =
  typeof DesignMergeSourceForInsertPagesOperationSchema.infer

export const MergeSourceForInsertPagesOperationSchema = type(
  DesignMergeSourceForInsertPagesOperationSchema,
).and({ type: "'design'" })

export type MergeSourceForInsertPagesOperation =
  typeof MergeSourceForInsertPagesOperationSchema.infer

export const InsertPagesDesignMergeOperationSchema = type({
  type: type("'insert_pages'").describe('The type of merge operation.'),
  source: MergeSourceForInsertPagesOperationSchema,
  'after_page_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe(
    'Insert after this one-based page number in the evolving target layout. Use 0 to insert at the beginning, and the default is inserting at the end (append).\n',
  ),
}).describe('Inserts pages from a source design into the target design.')

export type InsertPagesDesignMergeOperation = typeof InsertPagesDesignMergeOperationSchema.infer

export const MovePagesDesignMergeOperationSchema = type({
  type: type("'move_pages'").describe('The type of merge operation.'),
  from_page_numbers: type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      'One-based number of the pages to move (evaluated at the time this operation runs). Pages are moved in order.',
    ),
  to_after_page_number: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe(
    'Destination position: insert the moved pages after this one-based page number. Use 0 to move to the beginning.\n',
  ),
}).describe('Moves pages within the target design to a new position.')

export type MovePagesDesignMergeOperation = typeof MovePagesDesignMergeOperationSchema.infer

export const DeletePagesDesignMergeOperationSchema = type({
  type: type("'delete_pages'").describe('The type of merge operation.'),
  page_numbers: type(
    type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      'One-based numbers of the pages to delete (evaluated at the time this operation runs). Pages are deleted in reverse order to maintain page numbers.',
    ),
}).describe('Deletes pages from the target design.')

export type DeletePagesDesignMergeOperation = typeof DeletePagesDesignMergeOperationSchema.infer

export const DesignMergeOperationSchema = type(
  type(type(InsertPagesDesignMergeOperationSchema).and({ type: "'insert_pages'" })).or(
    type(MovePagesDesignMergeOperationSchema).and({ type: "'move_pages'" }),
  ),
).or(type(DeletePagesDesignMergeOperationSchema).and({ type: "'delete_pages'" }))

export type DesignMergeOperation = typeof DesignMergeOperationSchema.infer

export const NewDesignCreateDesignMergeJobRequestSchema = type({
  type: type("'create_new_design'").describe('The type of merge job to create.'),
  operations: type(type(DesignMergeOperationSchema).array())
    .and(type('1 <= unknown[] <= 500'))
    .describe('For this job type, only insert operations are supported.'),
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Title for the new design.'),
}).describe('Creates a new design by inserting pages from other designs.')

export type NewDesignCreateDesignMergeJobRequest =
  typeof NewDesignCreateDesignMergeJobRequestSchema.infer

export const ModifyDesignCreateDesignMergeJobRequestSchema = type({
  type: type("'modify_existing_design'").describe('The type of merge job to create.'),
  design_id: type('string')
    .and(/^[a-zA-Z0-9_-]{1,50}$/)
    .describe('The ID of the design to modify.'),
  operations: type(type(DesignMergeOperationSchema).array())
    .and(type('1 <= unknown[] <= 500'))
    .describe('Supports insert, move, and delete operations.'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Optional new title for the design.'),
}).describe('Modifies an existing design by inserting, moving, or deleting pages.')

export type ModifyDesignCreateDesignMergeJobRequest =
  typeof ModifyDesignCreateDesignMergeJobRequestSchema.infer

export const CreateDesignMergeJobRequestSchema = type(
  type(NewDesignCreateDesignMergeJobRequestSchema).and({ type: "'create_new_design'" }),
).or(type(ModifyDesignCreateDesignMergeJobRequestSchema).and({ type: "'modify_existing_design'" }))

export type CreateDesignMergeJobRequest = typeof CreateDesignMergeJobRequestSchema.infer

export const DesignMergeJobStatusSchema = type("'in_progress' | 'success' | 'failed'")

export type DesignMergeJobStatus = typeof DesignMergeJobStatusSchema.infer

export const DesignMergeJobResultSchema = type({ design: DesignSummarySchema })

export type DesignMergeJobResult = typeof DesignMergeJobResultSchema.infer

export const DesignMergeErrorCodeSchema = type(
  "'thumbnail_generation_error' | 'merge_error' | 'create_design_error' | 'modify_design_error'",
)

export type DesignMergeErrorCode = typeof DesignMergeErrorCodeSchema.infer

export const DesignMergeErrorSchema = type({
  code: DesignMergeErrorCodeSchema,
  message: type('string').describe('A human-readable description of what went wrong.'),
}).describe('If the merge job fails, this object provides details about the error.')

export type DesignMergeError = typeof DesignMergeErrorSchema.infer

export const DesignMergeJobSchema = type({
  id: type('string').describe('The ID of the design merge job.'),
  status: DesignMergeJobStatusSchema,
  'result?': DesignMergeJobResultSchema,
  'error?': DesignMergeErrorSchema,
}).describe('The details of a design merge job.')

export type DesignMergeJob = typeof DesignMergeJobSchema.infer

export const CreateDesignMergeJobResponseSchema = type({ job: DesignMergeJobSchema })

export type CreateDesignMergeJobResponse = typeof CreateDesignMergeJobResponseSchema.infer

export const GetDesignMergeJobResponseSchema = type({ job: DesignMergeJobSchema })

export type GetDesignMergeJobResponse = typeof GetDesignMergeJobResponseSchema.infer

export const ExchangeAuthCodeRequestSchema = type({
  grant_type: type("'authorization_code'").describe(
    'For exchanging an authorization code for an access token.',
  ),
  code_verifier: type('string').describe(
    'The `code_verifier` value that you generated when creating the user authorization URL.',
  ),
  code: type('string').describe(
    'The authorization code you received after the user authorized the app.',
  ),
  'client_id?': type('string').describe(
    "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  ),
  'client_secret?': type('string').describe(
    "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  ),
  'redirect_uri?': type('string').describe(
    'Only required if a redirect URL was supplied when you [created the user authorization URL](https://www.canva.dev/docs/apps/rest-apis/authentication/#create-the-authorization-url).\n\nMust be one of those already specified by the client. If not supplied, the first redirect_uri defined for the client will be used by default.\n',
  ),
})

export type ExchangeAuthCodeRequest = typeof ExchangeAuthCodeRequestSchema.infer

export const ExchangeRefreshTokenRequestSchema = type({
  grant_type: type("'refresh_token'").describe(
    'For generating an access token using a refresh token.',
  ),
  'client_id?': type('string').describe(
    "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  ),
  'client_secret?': type('string').describe(
    "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  ),
  refresh_token: type('string').describe(
    'The refresh token to be exchanged. You can copy this value from the successful response received when generating an access token.',
  ),
  'scope?': type('string').describe(
    'Optional scope value when refreshing an access token. Separate multiple [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) with a single space between each scope.\n\nThe requested scope cannot include any permissions not already granted, so this parameter allows you to limit the scope when refreshing a token. If omitted, the scope for the token remains unchanged.\n',
  ),
})

export type ExchangeRefreshTokenRequest = typeof ExchangeRefreshTokenRequestSchema.infer

export const ExchangeClientCredentialsRequestSchema = type({
  grant_type: type("'client_credentials'").describe(
    "For generating an access token using your app's client credentials. Only service apps can use this grant type.",
  ),
  'client_id?': type('string').describe(
    "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  ),
  'client_secret?': type('string').describe(
    "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  ),
  'scope?': type('string').describe(
    'Optional scope value when generating an access token using client credentials. Separate multiple [scopes for service apps](https://www.canva.dev/docs/apps/rest-apis/scopes/#scopes-for-service-apps) with a single space between each scope.\n\nThe requested scopes must be enabled for your app in the Developer Portal. If omitted, the token is granted all the scopes that are enabled for your app.\n',
  ),
})

export type ExchangeClientCredentialsRequest = typeof ExchangeClientCredentialsRequestSchema.infer

export const ExchangeAccessTokenRequestSchema = type(
  type(type(ExchangeAuthCodeRequestSchema).and({ grant_type: "'authorization_code'" })).or(
    type(ExchangeRefreshTokenRequestSchema).and({ grant_type: "'refresh_token'" }),
  ),
).or(type(ExchangeClientCredentialsRequestSchema).and({ grant_type: "'client_credentials'" }))

export type ExchangeAccessTokenRequest = typeof ExchangeAccessTokenRequestSchema.infer

export const ExchangeAccessTokenResponseSchema = type({
  access_token: type('string').describe(
    'The bearer access token to use to authenticate to Canva REST API endpoints. If requested using `authorization_code` or `refresh_token`, this allows you to act on behalf of a user. If requested using `client_credentials`, this allows your service app to act on its own behalf.',
  ),
  refresh_token: type('string').describe(
    "The token that you can use to refresh the access token.\n\nThis is only returned when the access token was requested using `authorization_code` or `refresh_token`. Access tokens requested using `client_credentials` don't have a refresh token, so service apps generate a new access token instead.\n",
  ),
  token_type: type('string').describe('The token type returned. This is always `Bearer`.'),
  expires_in: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The expiry time (in seconds) for the access token.'),
  'scope?': type('string').describe(
    'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
  ),
}).describe('Exchange auth token to access token.')

export type ExchangeAccessTokenResponse = typeof ExchangeAccessTokenResponseSchema.infer

export const IntrospectTokenRequestSchema = type({
  token: type('string').describe('The token to introspect.'),
  'client_id?': type('string').describe(
    "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  ),
  'client_secret?': type('string').describe(
    "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  ),
})

export type IntrospectTokenRequest = typeof IntrospectTokenRequestSchema.infer

export const IntrospectTokenResponseSchema = type({
  active: type('boolean').describe(
    'Whether the access token is active.\n\nIf `true`, the access token is valid and active. If `false`, the access token is invalid.\n',
  ),
  'scope?': type('string').describe(
    'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
  ),
  'client?': type('string').describe('The ID of the client that requested the token.'),
  'exp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The expiration time of the token, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
    ),
  'iat?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the token was issued, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
    ),
  'nbf?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The "not before" time of the token, which specifies the time before which the access token most not be accepted, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
    ),
  'jti?': type('string').describe('A unique ID for the access token.'),
  'sub?': type('string').describe(
    'The subject of the claim. This is the ID of the Canva user that the access token acts on behalf of.\n\nThis is an obfuscated value, so a single user has a unique ID for each app. If the same user authorizes another app, their ID in that other app is different.\n',
  ),
}).describe('Introspection result of access or refresh tokens')

export type IntrospectTokenResponse = typeof IntrospectTokenResponseSchema.infer

export const RevokeTokensRequestSchema = type({
  token: type('string').describe('The token to revoke.'),
  'client_id?': type('string').describe(
    "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  ),
  'client_secret?': type('string').describe(
    "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  ),
}).describe('Supply an access token or refresh token to have its lineage revoked.')

export type RevokeTokensRequest = typeof RevokeTokensRequestSchema.infer

export const RevokeTokensResponseSchema = type({}).describe(
  'The response on a successful token revocation.',
)

export type RevokeTokensResponse = typeof RevokeTokensResponseSchema.infer

export const ScopeResponseSchema = type('string').describe(
  'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
)

export type ScopeResponse = typeof ScopeResponseSchema.infer

export const ClientIdSchema = type('string').describe(
  "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
)

export type ClientId = typeof ClientIdSchema.infer

export const ClientSecretSchema = type('string').describe(
  "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
)

export type ClientSecret = typeof ClientSecretSchema.infer

export const UserInfoResponseSchema = type({
  sub: type('string').describe('Identifier for the End-User at the Issuer.'),
  'name?': type('string').describe(
    "End-User's full name in displayable form including all name parts, possibly including\ntitles and suffixes, ordered according to the End-User's locale and preferences.",
  ),
  'given_name?': type('string').describe(
    'Given name(s) or first name(s) of the End-User. Note that in some cultures, people can\nhave multiple given names; all can be present, with the names being separated by space\ncharacters.',
  ),
  'family_name?': type('string').describe(
    'Surname(s) or last name(s) of the End-User. Note that in some cultures, people can have\nmultiple family names or no family name; all can be present, with the names being\nseparated by space characters.',
  ),
  'email?': type('string.email').describe(
    "End-User's preferred e-mail address. Its value MUST conform to the RFC 5322 [RFC5322]\naddr-spec syntax. The RP MUST NOT rely upon this value being unique, as discussed in\nSection 5.7.",
  ),
  'email_verified?': type('boolean').describe(
    "True if the End-User's e-mail address has been verified; otherwise false. When this\nClaim Value is true, this means that the OP took affirmative steps to ensure that this\ne-mail address was controlled by the End-User at the time the verification was\nperformed. The means by which an e-mail address is verified is context specific,\nand dependent upon the trust framework or contractual agreements within which the\nparties are operating.",
  ),
})

export type UserInfoResponse = typeof UserInfoResponseSchema.infer

export const IntervalSchema = type("'day' | 'week' | 'month' | 'year' | 'never'").describe(
  "The interval at which the usage resets. 'never' means lifetime quota that never resets.",
)

export type Interval = typeof IntervalSchema.infer

export const FeatureIdSchema = type('string')
  .and(/^[a-z0-9-]+\.[a-z0-9-]+$/)
  .describe(
    'Unique identification string for the feature. Need to be in `{application-id}.{feature-name}` pattern',
  )

export type FeatureId = typeof FeatureIdSchema.infer

export const FeatureQuotaLimitSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
).describe(
  'The quota limit set by the caller for this feature. This limit is used to determine if usage exceeds the customer-defined threshold.\nIf not provided, we assume the usage is unlimited.\n',
)

export type FeatureQuotaLimit = typeof FeatureQuotaLimitSchema.infer

export const CreateDesignResizeJobRequestSchema = type({
  design_id: type('string').describe('The design ID.'),
  design_type: DesignTypeInputSchema,
}).describe(
  'Body parameters for starting a resize job for a design.\nIt must include a design ID, and one of the supported design type.',
)

export type CreateDesignResizeJobRequest = typeof CreateDesignResizeJobRequestSchema.infer

export const DesignResizeStatusSchema = type("'in_progress' | 'success' | 'failed'").describe(
  'Status of the design resize job.',
)

export type DesignResizeStatus = typeof DesignResizeStatusSchema.infer

export const TrialInformationSchema = type({
  uses_remaining: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('The number of uses remaining in the free trial.'),
  upgrade_url: type('string').describe('The URL for a user to upgrade their Canva account.'),
}).describe(
  "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for non-qualifying users. Non-qualifying users have a limited number of\nresize uses. Once the trial is exhausted, users must upgrade to a Canva plan with premium\nfeatures (such as Canva Pro) to continue using the Resize API.",
)

export type TrialInformation = typeof TrialInformationSchema.infer

export const DesignResizeJobResultSchema = type({
  design: DesignSummarySchema,
  'trial_information?': TrialInformationSchema,
}).describe(
  "Design has been created and saved to user's root\n([projects](https://www.canva.com/help/find-designs-and-folders/)) folder.",
)

export type DesignResizeJobResult = typeof DesignResizeJobResultSchema.infer

export const DesignResizeErrorCodeSchema = type(
  "'thumbnail_generation_error' | 'design_resize_error' | 'create_design_error' | 'trial_quota_exceeded'",
)

export type DesignResizeErrorCode = typeof DesignResizeErrorCodeSchema.infer

export const DesignResizeErrorSchema = type({
  code: DesignResizeErrorCodeSchema,
  message: type('string').describe('A human-readable description of what went wrong.'),
}).describe('If the design resize job fails, this object provides details about the error.')

export type DesignResizeError = typeof DesignResizeErrorSchema.infer

export const DesignResizeJobSchema = type({
  id: type('string').describe('The design resize job ID.'),
  status: DesignResizeStatusSchema,
  'result?': DesignResizeJobResultSchema,
  'error?': DesignResizeErrorSchema,
}).describe('Details about the design resize job.')

export type DesignResizeJob = typeof DesignResizeJobSchema.infer

export const CreateDesignResizeJobResponseSchema = type({ job: DesignResizeJobSchema })

export type CreateDesignResizeJobResponse = typeof CreateDesignResizeJobResponseSchema.infer

export const GetDesignResizeJobResponseSchema = type({ job: DesignResizeJobSchema })

export type GetDesignResizeJobResponse = typeof GetDesignResizeJobResponseSchema.infer

export const TeamSchema = type({
  id: type('string').describe('The ID of the Canva Team.'),
  display_name: type('string').describe('The name of the Canva Team as shown in the Canva UI.'),
  external: type('boolean').describe(
    "Is the user making the API call (the authenticated user) from the Canva Team shown?\n\n- When `true`, the user isn't in the Canva Team shown.\n- When `false`, the user is in the Canva Team shown.",
  ),
}).describe(
  "Metadata for the Canva Team, consisting of the Team ID,\ndisplay name, and whether it's an external Canva Team.",
)

export type Team = typeof TeamSchema.infer

export const UserProfileSchema = type({
  'display_name?': type('string').describe('The name of the user as shown in the Canva UI.'),
}).describe('Profile for the user, consisting of the display name and other attributes.')

export type UserProfile = typeof UserProfileSchema.infer

export const UsersMeResponseSchema = type({ team_user: TeamUserSummarySchema })

export type UsersMeResponse = typeof UsersMeResponseSchema.infer

export const UserProfileResponseSchema = type({ profile: UserProfileSchema })

export type UserProfileResponse = typeof UserProfileResponseSchema.infer

export const GetUserCapabilitiesResponseSchema = type({
  'capabilities?': type(CapabilitySchema).array(),
})

export type GetUserCapabilitiesResponse = typeof GetUserCapabilitiesResponseSchema.infer

export const ShareActionSchema = type({
  message: type('string').describe(
    'The optional message users can include when sharing something with another\nuser using the Canva UI.',
  ),
}).describe('Metadata about the share event.')

export type ShareAction = typeof ShareActionSchema.infer

export const ShareDesignNotificationContentSchema = type({
  type: "'share_design'",
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
  share_url: type('string').describe(
    'A URL that the user who receives the notification can use to access the shared design.',
  ),
  'share?': ShareActionSchema,
}).describe('The notification content for when someone shares a design.')

export type ShareDesignNotificationContent = typeof ShareDesignNotificationContentSchema.infer

export const ShareFolderNotificationContentSchema = type({
  type: "'share_folder'",
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  folder: FolderSummarySchema,
  'share?': ShareActionSchema,
}).describe('The notification content for when someone shares a folder.')

export type ShareFolderNotificationContent = typeof ShareFolderNotificationContentSchema.infer

export const CommentNotificationContentSchema = type({
  type: "'comment'",
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
  'comment_url?': type('string').describe(
    'A URL to the design, focused on the new comment.\n\nThe `comment_url` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
  ),
  'comment?': CommentEventDeprecatedSchema,
  'comment_event?': CommentEventSchema,
}).describe('The notification content for when someone comments on a design.')

export type CommentNotificationContent = typeof CommentNotificationContentSchema.infer

export const DesignAccessRequestedNotificationContentSchema = type({
  type: "'design_access_requested'",
  triggering_user: TeamUserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
  grant_access_url: type('string').describe(
    'A URL, which is scoped only to the user that can grant the requested access to the\ndesign, that approves the requested access.',
  ),
}).describe('The notification content for when someone requests access to a design.')

export type DesignAccessRequestedNotificationContent =
  typeof DesignAccessRequestedNotificationContentSchema.infer

export const ApprovalRequestActionSchema = type({
  'message?': type('string').describe(
    'The message included by the user when requesting a design approval.',
  ),
}).describe('Metadata about the design approval request.')

export type ApprovalRequestAction = typeof ApprovalRequestActionSchema.infer

export const DesignApprovalRequestedNotificationContentSchema = type({
  type: "'design_approval_requested'",
  triggering_user: UserSchema,
  initial_requesting_user: TeamUserSchema,
  receiving_team_user: TeamUserSchema,
  requested_groups: type(GroupSchema).array(),
  design: DesignSummarySchema,
  approve_url: type('string').describe(
    'A URL, which is scoped only to the user requested to review the design, that links to\nthe design with the approval UI opened.',
  ),
  approval_request: ApprovalRequestActionSchema,
}).describe(
  'The notification content for when someone requests a user to\n[approve a design](https://www.canva.com/help/get-approval/).',
)

export type DesignApprovalRequestedNotificationContent =
  typeof DesignApprovalRequestedNotificationContentSchema.infer

export const ApprovalResponseActionSchema = type({
  approved: type('boolean').describe(
    'Whether the design was approved. When `true`, the reviewer has approved\nthe design.',
  ),
  'ready_to_publish?': type('boolean').describe(
    'Whether the design is ready to publish. When `true`, the design has been approved\nby all reviewers and can be published.',
  ),
  'message?': type('string').describe(
    'The message included by a user responding to a design approval request.',
  ),
}).describe('Metadata about the design approval response.')

export type ApprovalResponseAction = typeof ApprovalResponseActionSchema.infer

export const DesignApprovalResponseNotificationContentSchema = type({
  type: "'design_approval_response'",
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  initial_requesting_user: TeamUserSchema,
  responding_groups: type(GroupSchema).array(),
  design: DesignSummarySchema,
  approval_response: ApprovalResponseActionSchema,
}).describe('The notification content for when someone approves a design or gives feedback.')

export type DesignApprovalResponseNotificationContent =
  typeof DesignApprovalResponseNotificationContentSchema.infer

export const DesignApprovalReviewerInvalidatedNotificationContentSchema = type({
  type: "'design_approval_reviewer_invalidated'",
  receiving_team_user: TeamUserSummarySchema,
  design: DesignSummarySchema,
}).describe('The notification content for when a reviewer in a design is invalidated.')

export type DesignApprovalReviewerInvalidatedNotificationContent =
  typeof DesignApprovalReviewerInvalidatedNotificationContentSchema.infer

export const DesignMentionNotificationContentSchema = type({
  type: "'design_mention'",
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
}).describe(
  'The notification content for when someone mentions a user in a design.\n\nThe link to the design in this notification is valid for 30 days, and can only be opened by\nthe recipient of the notification.',
)

export type DesignMentionNotificationContent = typeof DesignMentionNotificationContentSchema.infer

export const TeamInviteNotificationContentSchema = type({
  type: "'team_invite'",
  triggering_user: UserSchema,
  receiving_user: UserSchema,
  inviting_team: TeamSchema,
}).describe(
  'The notification content for when someone is invited to a\n[Canva team](https://www.canva.com/help/about-canva-for-teams/).',
)

export type TeamInviteNotificationContent = typeof TeamInviteNotificationContentSchema.infer

export const FolderAccessRequestedNotificationContentSchema = type({
  type: "'folder_access_requested'",
  triggering_user: TeamUserSchema,
  receiving_team_user: TeamUserSchema,
  folder: FolderSummarySchema,
}).describe('The notification content for when someone requests access to a folder.')

export type FolderAccessRequestedNotificationContent =
  typeof FolderAccessRequestedNotificationContentSchema.infer

export const SuggestionNotificationContentSchema = type({
  type: "'suggestion'",
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
  suggestion_event_type: SuggestionEventTypeSchema,
}).describe(
  'The notification content when someone does one of the following actions:\n\n - Suggests edits to a design.\n - Applies or rejects a suggestion.\n - Replies to a suggestion.\n - Mentions a user in a reply to a suggestion.',
)

export type SuggestionNotificationContent = typeof SuggestionNotificationContentSchema.infer

export const NotificationContentSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(ShareDesignNotificationContentSchema).and({ type: "'share_design'" }),
                  ).or(type(ShareFolderNotificationContentSchema).and({ type: "'share_folder'" })),
                ).or(type(CommentNotificationContentSchema).and({ type: "'comment'" })),
              ).or(
                type(DesignAccessRequestedNotificationContentSchema).and({
                  type: "'design_access_requested'",
                }),
              ),
            ).or(
              type(DesignApprovalRequestedNotificationContentSchema).and({
                type: "'design_approval_requested'",
              }),
            ),
          ).or(
            type(DesignApprovalResponseNotificationContentSchema).and({
              type: "'design_approval_response'",
            }),
          ),
        ).or(
          type(DesignApprovalReviewerInvalidatedNotificationContentSchema).and({
            type: "'design_approval_reviewer_invalidated'",
          }),
        ),
      ).or(type(DesignMentionNotificationContentSchema).and({ type: "'design_mention'" })),
    ).or(type(TeamInviteNotificationContentSchema).and({ type: "'team_invite'" })),
  ).or(
    type(FolderAccessRequestedNotificationContentSchema).and({ type: "'folder_access_requested'" }),
  ),
)
  .or(type(SuggestionNotificationContentSchema).and({ type: "'suggestion'" }))
  .describe('The notification content object, which contains metadata about the event.')

export type NotificationContent = typeof NotificationContentSchema.infer

export const NotificationSchema = type({
  id: type('string').describe('The unique identifier for the notification.'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the notification was created, as a UNIX timestamp (in seconds\nsince the UNIX epoch).',
    ),
  content: NotificationContentSchema,
})

export type Notification = typeof NotificationSchema.infer

export const AppIdParamsSchema = type('string').and(/^[a-zA-Z0-9_-]{1,50}$/)
export const BrandTemplateIdParamsSchema = type('string').and(/^[a-zA-Z0-9_-]{1,50}$/)
export const ThreadIdParamsSchema = type('string').and(/^[a-zA-Z0-9_-]{1,50}$/)
export const ReplyIdParamsSchema = type('string').and(/^[a-zA-Z0-9_-]{1,50}$/)
export const DesignIdParamsSchema = type('string').and(/^[a-zA-Z0-9_-]{1,50}$/)
export const TransactionIdParameterParamsSchema = type('string').and(/^[a-zA-Z0-9_-]{1,50}$/)
export const PageIndicesParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(
      type(
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
          ),
      ).array(),
    ).and(type('unknown[] <= 4')),
  ),
)
export const ExportIdParamsSchema = type('string').and(/^[a-zA-Z0-9_-]{1,50}$/)
export const FileIdParameterParamsSchema = type('string').and(/^[a-zA-Z0-9_-]{1,50}$/)
export const FolderIdParameterParamsSchema = type('string').and(/^[a-zA-Z0-9_-]{1,50}$/)
export const FeatureIdParamsSchema = FeatureIdSchema
export const FeatureQuotaLimitParamsSchema = FeatureQuotaLimitSchema
export const IntervalParamsSchema = IntervalSchema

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
      schema: CreditQuotaErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
    },
  },
  description: 'Forbidden',
  'x-http-status-code': 403,
}
export const CommonNotFoundResponse = {
  content: {
    'application/json': {
      examples: { EndpointNotFoundError: { $ref: '#/components/examples/EndpointNotFoundError' } },
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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

export const getV1DesignsDesignIdAnalyticsHandler = defineHandler({
  param: {
    '~standard': type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  response: { '~standard': GetDesignAnalyticsResponseSchema['~standard'] },
})

export const getV1DesignsDesignIdAnalyticsViewersHandler = defineHandler({
  param: {
    '~standard': type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'link_id?': type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
      'first_viewed_after?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'continuation?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDesignAnalyticsViewersResponseSchema['~standard'] },
})

export const getV1DesignsDesignIdAnalyticsViewsOverTimeHandler = defineHandler({
  param: {
    '~standard': type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'start_time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'end_time?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'timezone?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'continuation?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDesignAnalyticsViewsOverTimeResponseSchema['~standard'] },
})

export const postV1DesignsDesignIdAnalyticsPageViewsHandler = defineHandler({
  param: {
    '~standard': type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  json: { '~standard': GetDesignAnalyticsPageViewsRequestSchema['~standard'] },
  response: { '~standard': GetDesignAnalyticsPageViewsResponseSchema['~standard'] },
})

export const getV1DesignsDesignIdAnalyticsLinksHandler = defineHandler({
  param: {
    '~standard': type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'continuation?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDesignAnalyticsLinksResponseSchema['~standard'] },
})

export const getV1AppsAppIdJwksHandler = defineHandler({
  param: { '~standard': type({ appId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'] },
  response: { '~standard': GetAppJwksResponseSchema['~standard'] },
})

export const getV1AssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({ assetId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  response: { '~standard': GetAssetResponseSchema['~standard'] },
})

export const deleteV1AssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({ assetId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
})

export const patchV1AssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({ assetId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  json: { '~standard': UpdateAssetRequestSchema['~standard'] },
  response: { '~standard': UpdateAssetResponseSchema['~standard'] },
})

export const postV1AssetUploadsHandler = defineHandler({
  response: { '~standard': CreateAssetUploadJobResponseSchema['~standard'] },
})

export const getV1AssetUploadsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'] },
  response: { '~standard': GetAssetUploadJobResponseSchema['~standard'] },
})

export const postV1UrlAssetUploadsHandler = defineHandler({
  json: { '~standard': CreateUrlAssetUploadJobRequestSchema['~standard'] },
  response: { '~standard': CreateUrlAssetUploadJobResponseSchema['~standard'] },
})

export const getV1UrlAssetUploadsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'] },
  response: { '~standard': GetUrlAssetUploadJobResponseSchema['~standard'] },
})

export const postV1AutofillsHandler = defineHandler({
  json: { '~standard': CreateDesignAutofillJobRequestSchema['~standard'] },
  response: { '~standard': CreateDesignAutofillJobResponseSchema['~standard'] },
})

export const getV1AutofillsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'] },
  response: { '~standard': GetDesignAutofillJobResponseSchema['~standard'] },
})

export const getV1BrandTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'continuation?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'ownership?': OwnershipTypeSchema,
      'sort_by?': SortByTypeSchema,
      'dataset?': DatasetFilterSchema,
    })['~standard'],
  },
  response: { '~standard': ListBrandTemplatesResponseSchema['~standard'] },
})

export const postV1BrandTemplatesHandler = defineHandler({
  json: { '~standard': PublishBrandTemplateRequestSchema['~standard'] },
  response: { '~standard': PublishBrandTemplateResponseSchema['~standard'] },
})

export const getV1BrandTemplatesBrandTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({ brandTemplateId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': GetBrandTemplateResponseSchema['~standard'] },
})

export const getV1BrandTemplatesBrandTemplateIdDatasetHandler = defineHandler({
  param: {
    '~standard': type({ brandTemplateId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })[
      '~standard'
    ],
  },
  response: { '~standard': GetBrandTemplateDatasetResponseSchema['~standard'] },
})

export const postV1CommentsHandler = defineHandler({
  json: { '~standard': CreateCommentRequestSchema['~standard'] },
  response: { '~standard': CreateCommentResponseSchema['~standard'] },
})

export const getV1DesignsDesignIdCommentsThreadIdRepliesHandler = defineHandler({
  param: {
    '~standard': type({
      designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
      threadId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        )
        .describe('The number of replies to return.'),
      'continuation?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRepliesResponseSchema['~standard'] },
})

export const postV1DesignsDesignIdCommentsThreadIdRepliesHandler = defineHandler({
  param: {
    '~standard': type({
      designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
      threadId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
    })['~standard'],
  },
  json: { '~standard': CreateReplyV2RequestSchema['~standard'] },
  response: { '~standard': CreateReplyV2ResponseSchema['~standard'] },
})

export const getV1DesignsDesignIdCommentsThreadIdHandler = defineHandler({
  param: {
    '~standard': type({
      designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
      threadId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
    })['~standard'],
  },
  response: { '~standard': GetThreadResponseSchema['~standard'] },
})

export const getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdHandler = defineHandler({
  param: {
    '~standard': type({
      designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
      threadId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
      replyId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
    })['~standard'],
  },
  response: { '~standard': GetReplyResponseSchema['~standard'] },
})

export const postV1DesignsDesignIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  json: { '~standard': CreateThreadRequestSchema['~standard'] },
  response: { '~standard': CreateThreadResponseSchema['~standard'] },
})

export const getV1ConnectKeysHandler = defineHandler({
  response: { '~standard': GetSigningPublicKeysResponseSchema['~standard'] },
})

export const getV1DesignsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'continuation?': 'string',
      'ownership?': OwnershipTypeSchema,
      'sort_by?': SortByTypeSchema,
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': GetListDesignResponseSchema['~standard'] },
})

export const postV1DesignsHandler = defineHandler({
  json: { '~standard': CreateDesignRequestSchema['~standard'] },
  response: { '~standard': CreateDesignResponseSchema['~standard'] },
})

export const getV1DesignsDesignIdHandler = defineHandler({
  param: {
    '~standard': type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  response: { '~standard': GetDesignResponseSchema['~standard'] },
})

export const getV1DesignsDesignIdPagesHandler = defineHandler({
  param: {
    '~standard': type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 200',
        ),
    })['~standard'],
  },
  response: { '~standard': GetDesignPagesResponseSchema['~standard'] },
})

export const getV1DesignsDesignIdExportFormatsHandler = defineHandler({
  param: {
    '~standard': type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  response: { '~standard': GetDesignExportFormatsResponseSchema['~standard'] },
})

export const getV1DesignsDesignIdDatasetHandler = defineHandler({
  param: {
    '~standard': type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  response: { '~standard': GetDesignDatasetResponseSchema['~standard'] },
})

export const postV1PrintPartnerDesignsHandler = defineHandler({
  json: { '~standard': CreatePrintPartnerDesignRequestSchema['~standard'] },
  response: { '~standard': CreatePrintPartnerDesignResponseSchema['~standard'] },
})

export const getV1PrintPartnerDesignsDesignIdHandler = defineHandler({
  param: {
    '~standard': type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'bleed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 150000',
        ),
      'min_pages?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
        ),
      'max_pages?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
        ),
    })['~standard'],
  },
  response: { '~standard': GetPrintPartnerDesignResponseSchema['~standard'] },
})

export const postV1GenerationsHandler = defineHandler({
  json: { '~standard': CreateDesignGenerationJobRequestV2Schema['~standard'] },
  response: { '~standard': CreateDesignGenerationJobResponseV2Schema['~standard'] },
})

export const getV1GenerationsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'] },
  response: { '~standard': GetDesignGenerationJobResponseV2Schema['~standard'] },
})

export const postV1ImportsHandler = defineHandler({
  response: { '~standard': CreateDesignImportJobResponseSchema['~standard'] },
})

export const getV1ImportsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'] },
  response: { '~standard': GetDesignImportJobResponseSchema['~standard'] },
})

export const postV1UrlImportsHandler = defineHandler({
  json: { '~standard': CreateUrlImportJobRequestSchema['~standard'] },
  response: { '~standard': CreateUrlImportJobResponseSchema['~standard'] },
})

export const getV1UrlImportsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'] },
  response: { '~standard': GetUrlImportJobResponseSchema['~standard'] },
})

export const postV1ImageToDesignImportsHandler = defineHandler({
  json: { '~standard': CreateImageToDesignImportJobRequestSchema['~standard'] },
  response: { '~standard': CreateImageToDesignImportJobResponseSchema['~standard'] },
})

export const getV1ImageToDesignImportsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'] },
  response: { '~standard': GetImageToDesignImportJobResponseSchema['~standard'] },
})

export const postV1ExportsHandler = defineHandler({
  json: { '~standard': CreateDesignExportJobRequestSchema['~standard'] },
  response: { '~standard': CreateDesignExportJobResponseSchema['~standard'] },
})

export const postV1PrintPartnerExportsHandler = defineHandler({
  json: { '~standard': CreatePrintPartnerDesignExportJobRequestSchema['~standard'] },
  response: { '~standard': CreatePrintPartnerDesignExportJobResponseSchema['~standard'] },
})

export const getV1ExportsExportIdHandler = defineHandler({
  param: {
    '~standard': type({ exportId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  response: { '~standard': GetDesignExportJobResponseSchema['~standard'] },
})

export const getV1FoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({ folderId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  response: { '~standard': GetFolderResponseSchema['~standard'] },
})

export const deleteV1FoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({ folderId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
})

export const patchV1FoldersFolderIdHandler = defineHandler({
  param: {
    '~standard': type({ folderId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  json: { '~standard': UpdateFolderRequestSchema['~standard'] },
  response: { '~standard': UpdateFolderResponseSchema['~standard'] },
})

export const getV1FoldersFolderIdItemsHandler = defineHandler({
  param: {
    '~standard': type({ folderId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'continuation?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        )
        .describe('The number of folder items to return.'),
      'item_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FolderItemTypeSchema).array(),
      ),
      'sort_by?': FolderItemSortBySchema,
      'pin_status?': FolderItemPinStatusSchema,
    })['~standard'],
  },
  response: { '~standard': ListFolderItemsResponseSchema['~standard'] },
})

export const postV1FoldersMoveHandler = defineHandler({
  json: { '~standard': MoveFolderItemRequestSchema['~standard'] },
})

export const postV1FoldersHandler = defineHandler({
  json: { '~standard': CreateFolderRequestSchema['~standard'] },
  response: { '~standard': CreateFolderResponseSchema['~standard'] },
})

export const postV1ImageGenerationsHandler = defineHandler({
  json: { '~standard': CreateImageGenerationJobRequestSchema['~standard'] },
  response: { '~standard': CreateImageGenerationJobResponseSchema['~standard'] },
})

export const getV1ImageGenerationsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'] },
  response: { '~standard': GetImageGenerationJobResponseSchema['~standard'] },
})

export const postV1ImageTransformationsHandler = defineHandler({
  json: { '~standard': CreateImageTransformationJobRequestSchema['~standard'] },
  response: { '~standard': CreateImageTransformationJobResponseSchema['~standard'] },
})

export const getV1ImageTransformationsJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'] },
  response: { '~standard': GetImageTransformationJobResponseSchema['~standard'] },
})

export const postV1MergesHandler = defineHandler({
  json: { '~standard': CreateDesignMergeJobRequestSchema['~standard'] },
  response: { '~standard': CreateDesignMergeJobResponseSchema['~standard'] },
})

export const getV1MergesJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'] },
  response: { '~standard': GetDesignMergeJobResponseSchema['~standard'] },
})

export const postV1OauthTokenHandler = defineHandler({
  form: { '~standard': ExchangeAccessTokenRequestSchema['~standard'] },
  response: { '~standard': ExchangeAccessTokenResponseSchema['~standard'] },
})

export const postV1OauthIntrospectHandler = defineHandler({
  form: { '~standard': IntrospectTokenRequestSchema['~standard'] },
  response: { '~standard': IntrospectTokenResponseSchema['~standard'] },
})

export const postV1OauthRevokeHandler = defineHandler({
  form: { '~standard': RevokeTokensRequestSchema['~standard'] },
  response: { '~standard': RevokeTokensResponseSchema['~standard'] },
})

export const getV1OidcJwksHandler = defineHandler({
  response: { '~standard': JsonWebKeySetSchema['~standard'] },
})

export const getV1OidcUserinfoHandler = defineHandler({
  response: { '~standard': UserInfoResponseSchema['~standard'] },
})

export const postV1ResizesHandler = defineHandler({
  json: { '~standard': CreateDesignResizeJobRequestSchema['~standard'] },
  response: { '~standard': CreateDesignResizeJobResponseSchema['~standard'] },
})

export const getV1ResizesJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })['~standard'] },
  response: { '~standard': GetDesignResizeJobResponseSchema['~standard'] },
})

export const getV1UsersMeHandler = defineHandler({
  response: { '~standard': UsersMeResponseSchema['~standard'] },
})

export const getV1UsersMeCapabilitiesHandler = defineHandler({
  response: { '~standard': GetUserCapabilitiesResponseSchema['~standard'] },
})

export const getV1UsersMeProfileHandler = defineHandler({
  response: { '~standard': UserProfileResponseSchema['~standard'] },
})
