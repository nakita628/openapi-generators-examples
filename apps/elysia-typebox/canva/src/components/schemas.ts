import { t } from 'elysia'

export const CreditQuotaUsageSummarySchema = t.Object(
  {
    used_percentage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 100,
        description:
          "The percentage of the caller's credit quota that has been consumed in the current\nbilling interval, from 0 to 100.",
      }),
    ),
    resets_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Unix timestamp (seconds from the Unix epoch) of when the credit quota resets for\nthe caller.',
      }),
    ),
    using_bonus_credits: t.Optional(
      t.Boolean({
        description:
          'Whether the caller is currently consuming bonus credits (credits beyond their base\nplan allocation).',
      }),
    ),
  },
  { description: "A summary of the caller's credit quota usage at the time of the request." },
)

export const CreditQuotaSuccessInfoSchema = t.Intersect(
  [
    CreditQuotaUsageSummarySchema,
    t.Object({
      usage_review_link: t.Optional(
        t.String({
          description:
            'A URL to the Canva credit usage dashboard where the caller can review their\ncurrent credit consumption. Not present if unavailable.',
        }),
      ),
    }),
  ],
  { description: 'Credit quota usage information returned on a successful generation request.' },
)

export const CreditQuotaErrorInfoSchema = t.Intersect(
  [
    CreditQuotaUsageSummarySchema,
    t.Object({
      upgrade_url: t.Optional(
        t.String({
          description:
            "URL built from the user's current plan and eligibility for an AI pass. Not present\nif no upgrade path is available (e.g. already on highest plan or ineligible for AI pass).",
        }),
      ),
      cooldown_ends_at: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Unix timestamp (seconds from the Unix epoch) of when the cooldown period ends. Only\nset when `code` is `credit_quota_cooldown`. Not present for `credit_quota_exceeded`\nerrors.',
        }),
      ),
      is_admin: t.Boolean({
        description:
          'Whether the caller is a team admin. Allows clients to tailor error messaging\n(e.g. "contact your admin" vs "upgrade your plan").',
      }),
      generation_pending: t.Optional(
        t.Boolean({
          description:
            'True if another generation is currently in flight and consuming quota. Only\nmeaningful for paid users with cooldown enabled. Not present for free users where this\ncannot be determined.',
        }),
      ),
    }),
  ],
  {
    description:
      'Credit quota information returned when a request is rejected due to quota exhaustion\nor a cooldown period.',
  },
)

export const ErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'A short string indicating what failed. This field can be used to handle errors programmatically.\n',
    default: undefined,
  },
)

export const ErrorSchema = t.Object({
  code: ErrorCodeSchema,
  message: t.String({ description: 'A human-readable description of what went wrong.' }),
})

export const CreditQuotaErrorSchema = t.Intersect(
  [ErrorSchema, t.Object({ quota_usage: t.Optional(CreditQuotaErrorInfoSchema) })],
  {
    description:
      'Returned when a request is rejected because the caller has exceeded their credit quota\nor is in a cooldown period after heavy usage.',
  },
)

export const GetDesignAnalyticsResponseSchema = t.Object(
  {
    average_view_duration_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 42,
        description: 'The average view duration in seconds.',
      }),
    ),
    total_view_duration_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 5040,
        description: 'The total view duration in seconds.',
      }),
    ),
    unique_view_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 87,
      description: 'The number of unique viewers.',
    }),
    total_view_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 120,
      description: 'The total number of views.',
    }),
  },
  { description: 'Aggregated analytics metrics for a design.' },
)

export const TeamUserSchema = t.Object(
  {
    user_id: t.Optional(
      t.String({ example: 'auDAbliZ2rQNNOsUl5OLu', description: 'The ID of the user.' }),
    ),
    team_id: t.Optional(
      t.String({
        example: 'Oi2RJILTrKk0KRhRUZozX',
        description: "The ID of the user's Canva Team.",
      }),
    ),
    display_name: t.Optional(
      t.String({
        example: 'Jane Doe',
        description: 'The name of the user as shown in the Canva UI.',
      }),
    ),
  },
  { description: 'Metadata for the user, consisting of the User ID, Team ID, and display name.' },
)

export const DesignAnalyticsViewerTypeSchema = t.UnionEnum(['editor', 'commenter', 'viewer'], {
  description: 'How the viewer accessed the design.',
  default: undefined,
})

export const DesignAnalyticsViewerVisibilitySchema = t.UnionEnum(
  ['shown', 'anonymous', 'opt_out', 'another_team', 'deleted'],
  { description: 'How this viewer should be presented to the caller.', default: undefined },
)

export const DesignAnalyticsViewerFormFactorSchema = t.UnionEnum(['small', 'large'], {
  description: 'The device form factor used to view the design.',
  default: undefined,
})

export const ViewerSchema = t.Object(
  {
    viewer_id: t.String({
      example: 'b2d44753-f996-46ff-8f01-d4143911550f',
      description:
        'An opaque identifier for the viewer. Use this value when filtering page view results by viewer.',
    }),
    user: t.Optional(TeamUserSchema),
    last_viewed_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1748044800,
      description:
        'When the viewer most recently opened the design, as a Unix timestamp (in seconds since the Unix Epoch).',
    }),
    viewer_type: DesignAnalyticsViewerTypeSchema,
    visibility: DesignAnalyticsViewerVisibilitySchema,
    total_view_duration_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 312,
        description: 'The total time this viewer has spent viewing the design, in seconds.',
      }),
    ),
    first_viewed_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1745452800,
        description:
          'When the viewer first viewed the design, as a Unix timestamp (in seconds since the Unix Epoch).',
      }),
    ),
    pages_viewed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 8,
        description: 'The number of pages this viewer viewed for more than one second.',
      }),
    ),
    form_factor: t.Optional(DesignAnalyticsViewerFormFactorSchema),
    device_operating_system: t.Optional(
      t.String({
        example: 'macOS',
        description: "The simplified operating system name for the viewer's device.",
      }),
    ),
    city_country: t.Optional(
      t.String({
        example: 'Sydney, Australia',
        description:
          'The viewer location as city and country. This is only returned for anonymous viewers.',
      }),
    ),
    total_view_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 14,
        description: 'The number of times this viewer opened the design.',
      }),
    ),
  },
  { description: 'A viewer and their engagement metrics for the design.' },
)

export const GetDesignAnalyticsViewersResponseSchema = t.Object(
  {
    items: t.Array(ViewerSchema, { description: 'The list of viewers.' }),
    continuation: t.Optional(
      t.String({
        example: 'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        description:
          'If the success response contains a continuation token, there are more viewers you can list. You can use this token as a query parameter and retrieve more viewers from the list, for example `/v1/designs/{designId}/analytics/viewers?continuation={continuation}`.\n\nTo retrieve all viewers, you might need to make multiple requests.',
      }),
    ),
  },
  { description: 'Successful response from a `getDesignAnalyticsViewers` request.' },
)

export const ViewsAtTimeSchema = t.Object(
  {
    count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 15,
      description: 'The number of views in this bucket.',
    }),
    bucket_start_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1745452800,
      description:
        'When this time bucket starts, as a Unix timestamp (in seconds since the Unix Epoch).',
    }),
  },
  { description: 'A single time bucket of view counts.' },
)

export const GetDesignAnalyticsViewsOverTimeResponseSchema = t.Object(
  {
    items: t.Array(ViewsAtTimeSchema, { description: 'The list of time buckets.' }),
    continuation: t.Optional(
      t.String({
        example: 'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        description:
          'If the success response contains a continuation token, there are more time buckets you can list. You can use this token as a query parameter and retrieve more time buckets from the list, for example `/v1/designs/{designId}/analytics/views-over-time?continuation={continuation}`.\n\nTo retrieve all time buckets, you might need to make multiple requests.',
      }),
    ),
  },
  { description: 'Successful response from a `getDesignAnalyticsViewsOverTime` request.' },
)

export const PageViewFilterByViewerSchema = t.Object({
  type: t.Literal('by_viewer', { example: 'by_viewer' }),
  link_id: t.Optional(
    t.String({
      example: 'hddb98a3716',
      description:
        'Filters to viewer traffic from a specific trackable link. Omit this field to target viewer traffic that did not come from a trackable link.',
    }),
  ),
  viewer_id: t.String({
    example: 'b2d44753-f996-46ff-8f01-d4143911550f',
    description: 'The viewer ID to filter by.',
  }),
})

export const PageViewFilterForEditorSchema = t.Object({
  type: t.Literal('for_editor', { example: 'for_editor' }),
})

export const PageViewFilterByLinkSchema = t.Object({
  type: t.Literal('by_link', { example: 'by_link' }),
  link_id: t.String({ example: 'hddb98a3716', description: 'The trackable link ID to filter by.' }),
})

export const PageViewFilterSchema = t.Union(
  [PageViewFilterByViewerSchema, PageViewFilterForEditorSchema, PageViewFilterByLinkSchema],
  { description: 'A filter for page view data.' },
)

export const GetDesignAnalyticsPageViewsRequestSchema = t.Object(
  {
    page_ids: t.Array(t.String({ example: 'PBBKfZml7MRHRQVw' }), {
      minItems: 1,
      maxItems: 100,
      example: ['PBBKfZml7MRHRQVw', 'PBBKfZml7Mghjsdg'],
      description: 'The design page IDs to retrieve view duration data for.',
    }),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 100,
        example: 50,
        description: 'The maximum number of page results to return per page.',
        default: 50,
      }),
    ),
    continuation: t.Optional(
      t.String({
        example: 'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        description:
          'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
      }),
    ),
    filter: t.Optional(PageViewFilterSchema),
  },
  { description: 'Filters and pagination controls for page-level analytics.' },
)

export const PageViewDurationSchema = t.Object(
  {
    page_id: t.Optional(
      t.String({
        example: 'PBBKfZml7MRHRQVw',
        description: 'The page ID. This is omitted for design types that do not support page IDs.',
      }),
    ),
    total_view_duration_seconds: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1860,
      description: 'The total time spent viewing this page, in seconds.',
    }),
    average_duration_seconds: t.Optional(
      t.Number({
        format: 'double',
        example: 21.5,
        description:
          'The average time spent viewing this page, in seconds. This is omitted for `by_viewer` filters.',
      }),
    ),
    unique_view_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 87,
        description:
          'The number of unique viewers for this page. This is omitted for `by_viewer` filters.',
      }),
    ),
  },
  { description: 'View duration metrics for a single page.' },
)

export const GetDesignAnalyticsPageViewsResponseSchema = t.Object(
  {
    items: t.Array(PageViewDurationSchema, { description: 'The list of page view durations.' }),
    continuation: t.Optional(
      t.String({
        example: 'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        description:
          'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
      }),
    ),
  },
  { description: 'Successful response from a `getDesignAnalyticsPageViews` request.' },
)

export const TrackableLinkSchema = t.Object(
  {
    link_id: t.String({ example: 'hddb98a3716', description: 'The ID of the trackable link.' }),
    name: t.Optional(
      t.String({
        example: 'Newsletter link',
        description: 'The user-visible name of the trackable link.',
      }),
    ),
    total_view_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 64,
        description: 'The total number of views for this link.',
      }),
    ),
    unique_view_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 41,
        description: 'The number of unique viewers for this link.',
      }),
    ),
    total_view_duration_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2580,
        description: 'The total time this link has been viewed, in seconds.',
      }),
    ),
    average_view_duration_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 40,
        description: 'The average time this link has been viewed, in seconds.',
      }),
    ),
    last_viewed_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1748044800,
        description:
          'When this link was most recently viewed, as a Unix timestamp (in seconds since the Unix Epoch).',
      }),
    ),
  },
  { description: 'Metrics for a trackable link.' },
)

export const GetDesignAnalyticsLinksResponseSchema = t.Object(
  {
    items: t.Array(TrackableLinkSchema, { description: 'The list of trackable links.' }),
    continuation: t.Optional(
      t.String({
        example: 'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        description:
          'If the success response contains a continuation token, there are more links you can list. You can use this token as a query parameter and retrieve more links from the list, for example `/v1/designs/{designId}/analytics/links?continuation={continuation}`.\n\nTo retrieve all links, you might need to make multiple requests.',
      }),
    ),
  },
  { description: 'Successful response from a `getDesignAnalyticsLinks` request.' },
)

export const JsonWebKeySchema = t.Object(
  {
    alg: t.Optional(
      t.String({
        description:
          'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
      }),
    ),
    kid: t.String({
      description:
        'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover. When "kid" values are used within a JWK Set,\ndifferent keys within the JWK Set SHOULD use distinct "kid" values.\nThe "kid" value is a case-sensitive string.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
    }),
    kty: t.String({
      description:
        'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". The "kty" value is a\ncase-sensitive string. At the moment, only "RSA" is supported.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
    }),
    n: t.String({
      description:
        'The "n" (modulus) parameter contains the modulus value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
    }),
    e: t.String({
      description:
        'The "e" (exponent) parameter contains the exponent value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
    }),
    use: t.Optional(
      t.String({
        description:
          'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
      }),
    ),
  },
  {
    description:
      'Standard Json Web Key specification following https://www.rfc-editor.org/rfc/rfc7517 and\nhttps://www.rfc-editor.org/rfc/rfc7518.html.',
  },
)

export const GetAppJwksResponseSchema = t.Object({
  keys: t.Array(JsonWebKeySchema, {
    description:
      'The value of the "keys" parameter is an array of JWK values. The order of keys has no\nmeaning.',
  }),
})

export const CreateUrlAssetUploadJobRequestSchema = t.Object({
  name: t.String({
    minLength: 1,
    maxLength: 255,
    example: 'My Awesome Asset',
    description: 'A name for the asset.',
  }),
  url: t.String({
    minLength: 8,
    maxLength: 2048,
    example: 'https://example.com/my_asset_to_upload.jpg',
    description:
      'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
  }),
})

export const AssetUploadStatusSchema = t.UnionEnum(['failed', 'in_progress', 'success'], {
  example: 'success',
  description: 'Status of the asset upload job.',
  default: undefined,
})

export const AssetUploadErrorCodeSchema = t.UnionEnum(
  ['file_too_big', 'import_failed', 'fetch_failed'],
  {
    example: 'file_too_big',
    description:
      'A short string indicating why the upload failed. This field can be used to handle errors\nprogrammatically.',
    default: undefined,
  },
)

export const AssetUploadErrorSchema = t.Object(
  {
    code: AssetUploadErrorCodeSchema,
    message: t.String({
      example: 'Failed to import because the file is too big.',
      description: 'A human-readable description of what went wrong.',
    }),
  },
  { description: 'If the upload fails, this object provides details about the error.' },
)

export const AssetTypeSchema = t.UnionEnum(['image', 'video'], {
  example: 'image',
  description: 'Type of an asset.',
  default: undefined,
})

export const ImportStatusStateSchema = t.UnionEnum(['failed', 'in_progress', 'success'], {
  example: 'success',
  description: 'State of the import job for an uploaded asset.',
  deprecated: true,
  default: undefined,
})

export const ImportErrorCodeSchema = t.UnionEnum(['file_too_big', 'import_failed'], {
  description:
    'A short string indicating why the upload failed. This field can be used to handle errors programmatically.\n',
  deprecated: true,
  default: undefined,
})

export const ImportErrorSchema = t.Object(
  {
    code: ImportErrorCodeSchema,
    message: t.String({ description: 'A human-readable description of what went wrong.' }),
  },
  {
    description: 'If the import fails, this object provides details about the error.',
    deprecated: true,
  },
)

export const ImportStatusSchema = t.Object(
  { state: ImportStatusStateSchema, error: t.Optional(ImportErrorSchema) },
  { description: 'The import status of the asset.', deprecated: true },
)

export const TeamUserSummarySchema = t.Object(
  {
    user_id: t.String({ example: 'auDAbliZ2rQNNOsUl5OLu', description: 'The ID of the user.' }),
    team_id: t.String({
      example: 'Oi2RJILTrKk0KRhRUZozX',
      description: "The ID of the user's Canva Team.",
    }),
  },
  { description: 'Metadata for the user, consisting of the User ID and Team ID.' },
)

export const ThumbnailSchema = t.Object(
  {
    width: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 595,
      description: 'The width of the thumbnail image in pixels.',
    }),
    height: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 335,
      description: 'The height of the thumbnail image in pixels.',
    }),
    url: t.String({
      example:
        'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
      description:
        "A URL for retrieving the thumbnail image.\nThis URL expires after 15 minutes. This URL includes a query string\nthat's required for retrieving the thumbnail.",
    }),
  },
  { description: 'A thumbnail image representing the object.' },
)

export const ImageMetadataSchema = t.Object({
  type: t.Literal('image'),
  width: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1920,
      description: 'The width of the image in pixels.',
    }),
  ),
  height: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1080,
      description: 'The height of the image in pixels.',
    }),
  ),
  smart_tags: t.Optional(
    t.Array(t.String({ maxLength: 50 }), {
      example: ['landscape', 'sunset', 'mountains', 'nature'],
      description: 'AI-generated tags for the image.',
    }),
  ),
})

export const VideoMetadataSchema = t.Object({
  type: t.Literal('video'),
  width: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: 1920,
    description: 'The width of the video in pixels.',
  }),
  height: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: 1080,
    description: 'The height of the video in pixels.',
  }),
  duration: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 60,
      description: 'The duration of the video in seconds.',
    }),
  ),
})

export const AssetMetadataSchema = t.Union([ImageMetadataSchema, VideoMetadataSchema], {
  description: 'Type-specific metadata for the asset.',
})

export const AssetSchema = t.Object(
  {
    type: AssetTypeSchema,
    id: t.String({ example: 'Msd59349ff', description: 'The ID of the asset.' }),
    name: t.String({ example: 'My Awesome Upload', description: 'The name of the asset.' }),
    tags: t.Array(t.String(), {
      example: ['image', 'holiday', 'best day ever'],
      description:
        'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
    }),
    import_status: t.Optional(ImportStatusSchema),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1377396000,
      description:
        'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1692928800,
      description:
        'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    }),
    owner: TeamUserSummarySchema,
    thumbnail: t.Optional(ThumbnailSchema),
    metadata: t.Optional(AssetMetadataSchema),
  },
  { description: 'The asset object, which contains metadata about the asset.' },
)

export const AssetUploadJobSchema = t.Object(
  {
    id: t.String({
      example: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      description: 'The ID of the asset upload job.',
    }),
    status: AssetUploadStatusSchema,
    error: t.Optional(AssetUploadErrorSchema),
    asset: t.Optional(AssetSchema),
  },
  {
    example: {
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
    description: 'The status of the asset upload job.',
  },
)

export const CreateUrlAssetUploadJobResponseSchema = t.Object({ job: AssetUploadJobSchema })

export const GetUrlAssetUploadJobResponseSchema = t.Object({ job: AssetUploadJobSchema })

export const GetAssetResponseSchema = t.Object({ asset: AssetSchema })

export const UpdateAssetRequestSchema = t.Object({
  name: t.Optional(
    t.String({
      maxLength: 50,
      example: 'My Awesome Upload',
      description:
        'The name of the asset. This is shown in the Canva UI.\nWhen this field is undefined or empty, nothing is updated.',
    }),
  ),
  tags: t.Optional(
    t.Array(t.String({ maxLength: 50 }), {
      maxItems: 50,
      example: ['image', 'holiday', 'best day ever'],
      description:
        'The replacement tags for the asset.\nWhen this field is undefined, nothing is updated.',
    }),
  ),
})

export const UpdateAssetResponseSchema = t.Object({ asset: AssetSchema })

export const AssetSummarySchema = t.Object(
  {
    type: AssetTypeSchema,
    id: t.String({ example: 'Msd59349ff', description: 'The ID of the asset.' }),
    name: t.String({ example: 'My Awesome Upload', description: 'The name of the asset.' }),
    tags: t.Array(t.String(), {
      example: ['image', 'holiday', 'best day ever'],
      description:
        'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
    }),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1377396000,
      description:
        'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1692928800,
      description:
        'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    }),
    thumbnail: t.Optional(ThumbnailSchema),
  },
  { description: 'An object representing an asset with associated metadata.' },
)

export const CreateAssetUploadJobResponseSchema = t.Object({ job: AssetUploadJobSchema })

export const GetAssetUploadJobResponseSchema = t.Object({ job: AssetUploadJobSchema })

export const AssetUploadMetadataSchema = t.Object(
  {
    name_base64: t.String({
      minLength: 1,
      example: 'TXkgQXdlc29tZSBVcGxvYWQg8J+agA==',
      description:
        'The asset\'s name, encoded in Base64.\n\nThe maximum length of an asset name in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows names containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Upload 🚀" Base64 encoded\nis `TXkgQXdlc29tZSBVcGxvYWQg8J+agA==`.',
    }),
  },
  { description: 'Metadata for the asset being uploaded.' },
)

export const DatasetImageValueSchema = t.Object(
  {
    type: t.Literal('image'),
    asset_id: t.String({
      example: 'Msd59349ff',
      description: '`asset_id` of the image to insert into the template element.',
    }),
  },
  { description: 'If the data field is an image field.' },
)

export const DatasetVideoValueSchema = t.Object(
  {
    type: t.Literal('video'),
    asset_id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'VAHCkrNUANI',
      description: '`asset_id` of the video to insert into the template element.',
    }),
  },
  { description: 'If autofilling a video into an image data field.' },
)

export const DatasetTextValueSchema = t.Object(
  {
    type: t.Literal('text'),
    text: t.String({
      example: 'It was like this when I got here!',
      description: 'Text to insert into the template element.',
    }),
  },
  { description: 'If the data field is a text field.' },
)

export const ColumnDataTypeSchema = t.UnionEnum(
  ['string', 'number', 'date', 'boolean', 'media', 'variant'],
  { description: 'Expected data type for cells in this column.', default: undefined },
)

export const ColumnConfigSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name for the column, displayed as header text.' })),
    type: ColumnDataTypeSchema,
  },
  { description: 'Configuration for a data table column.' },
)

export const StringDataTableCellSchema = t.Object(
  { type: t.Literal('string'), value: t.Optional(t.String({ maxLength: 10000 })) },
  { description: 'A string tabular data cell.' },
)

export const NumberCellMetadataSchema = t.Object(
  {
    formatting: t.Optional(
      t.String({
        description:
          'Formatting pattern using Office Open XML Format.\n\nThese patterns control how numbers are displayed to users, including currency symbols,\ndecimal places, and separators.',
      }),
    ),
  },
  { description: 'Formatting metadata for number cells.' },
)

export const NumberDataTableCellSchema = t.Object(
  {
    type: t.Literal('number'),
    value: t.Optional(t.Number({ format: 'double' })),
    metadata: t.Optional(NumberCellMetadataSchema),
  },
  { description: 'A number tabular data cell.' },
)

export const BooleanDataTableCellSchema = t.Object(
  { type: t.Literal('boolean'), value: t.Optional(t.Boolean()) },
  { description: 'A boolean tabular data cell.' },
)

export const DateDataTableCellSchema = t.Object(
  {
    type: t.Literal('date'),
    value: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    description:
      'A date tabular data cell.\n\nSpecified as a Unix timestamp (in seconds since the Unix Epoch).',
  },
)

export const DataTableImageMimeTypeSchema = t.UnionEnum(
  ['image/jpeg', 'image/heic', 'image/png', 'image/svg+xml', 'image/webp', 'image/tiff'],
  {
    description: "The MIME type of an image file that's supported by Canva's backend.",
    default: undefined,
  },
)

export const DataTableAiDisclosureSchema = t.UnionEnum(['app_generated', 'none'], {
  description: 'A disclosure identifying if the app generated this media asset using AI.',
  default: undefined,
})

export const DataTableImageUploadSchema = t.Object(
  {
    type: t.Literal('image_upload'),
    url: t.String({
      description:
        'The URL of the image file to upload.\nThis can be an external URL or a data URL.',
    }),
    thumbnail_url: t.String({
      description:
        'The URL of a thumbnail image to display while the image is queued for upload.\nThis can be an external URL or a data URL.',
    }),
    mime_type: DataTableImageMimeTypeSchema,
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The width of the image in pixels.',
      }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height of the image in pixels.',
      }),
    ),
    ai_disclosure: DataTableAiDisclosureSchema,
  },
  { description: 'Options for uploading an image asset.' },
)

export const DataTableVideoMimeTypeSchema = t.UnionEnum(
  [
    'video/avi',
    'video/x-msvideo',
    'image/gif',
    'video/x-m4v',
    'video/x-matroska',
    'video/quicktime',
    'video/mp4',
    'video/mpeg',
    'video/webm',
    'application/json',
  ],
  {
    description: "The MIME type of a video file that's supported by Canva's backend.",
    default: undefined,
  },
)

export const DataTableVideoUploadSchema = t.Object(
  {
    type: t.Literal('video_upload'),
    url: t.String({ description: 'The URL of the video file to upload.' }),
    thumbnail_image_url: t.String({
      description:
        "The URL of a thumbnail image to use as a fallback if thumbnailVideoUrl isn't provided.\nThis can be an external URL or a data URL.",
    }),
    thumbnail_video_url: t.Optional(
      t.String({
        description:
          'The URL of a thumbnail video to display while the video is queued for upload.',
      }),
    ),
    mime_type: DataTableVideoMimeTypeSchema,
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The width of the video in pixels.',
      }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height of the video in pixels.',
      }),
    ),
    ai_disclosure: DataTableAiDisclosureSchema,
  },
  { description: 'Options for uploading a video asset.' },
)

export const DataTableMediaSchema = t.Union([
  DataTableImageUploadSchema,
  DataTableVideoUploadSchema,
])

export const MediaCollectionDataTableCellSchema = t.Object(
  {
    type: t.Literal('media'),
    value: t.Array(DataTableMediaSchema, {
      maxItems: 20,
      description: 'Media collection values.\n\nProvide an empty array for an empty cell.',
    }),
  },
  { description: 'Cell containing a media collection.' },
)

export const DataTableCellSchema = t.Union(
  [
    StringDataTableCellSchema,
    NumberDataTableCellSchema,
    BooleanDataTableCellSchema,
    DateDataTableCellSchema,
    MediaCollectionDataTableCellSchema,
  ],
  { description: 'A single tabular data cell.' },
)

export const DataTableRowSchema = t.Object(
  {
    cells: t.Array(DataTableCellSchema, {
      description: 'Cells of data in row.\n\nAll rows must have the same number of cells.',
    }),
  },
  { description: 'A single row of tabular data.' },
)

export const DataTableSchema = t.Object(
  {
    column_configs: t.Optional(
      t.Array(ColumnConfigSchema, { description: 'Column definitions with names and data types.' }),
    ),
    rows: t.Array(DataTableRowSchema, { description: 'Rows of data.' }),
  },
  {
    example: {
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
    description:
      'Tabular data, structured in rows of cells.\n\n- Each cell must have a data type configured.\n- All rows must have the same number of cells.\n- The number of entries in `column_configs` must match the number of columns in the data.',
  },
)

export const DatasetChartValueSchema = t.Object(
  { type: t.Literal('chart'), chart_data: DataTableSchema },
  {
    description:
      'If the data field is a chart.\n\nNote the following behavior:\n- If `column_configs` is not provided, the first row is assumed to contain column headers where applicable.\n- Chart autofill supports a maximum of 100 rows and 20 columns.\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for chart autofill and will result in an error response.',
  },
)

export const DatasetSheetValueSchema = t.Object(
  { type: t.Literal('sheet'), sheet_data: DataTableSchema },
  {
    description:
      'If the data field is a sheet element.\n\nNote the following behavior:\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for sheet autofill and will result in an error response.',
  },
)

export const DatasetValueSchema = t.Union(
  [
    DatasetImageValueSchema,
    DatasetVideoValueSchema,
    DatasetTextValueSchema,
    DatasetChartValueSchema,
    DatasetSheetValueSchema,
  ],
  { description: 'The data field to autofill.' },
)

export const CreateFromBrandTemplateAutofillJobRequestSchema = t.Object(
  {
    type: t.Literal('create_from_brand_template', {
      description:
        "For backward compatibility, if `type` isn't specified in the request, the request type is assumed to be `create_from_brand_template`.",
    }),
    brand_template_id: t.String({
      example: 'DAFVztcvd9z',
      description: 'ID of the input brand template.',
    }),
    title: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        example: 'My autofilled design',
        description:
          'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the brand template.',
      }),
    ),
    data: t.Record(t.String(), DatasetValueSchema, {
      example: {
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
      description: 'Data object containing the data fields and values to autofill.',
    }),
  },
  { description: 'Create a new autofilled design from a brand template.' },
)

export const CreateFromDesignAutofillJobRequestSchema = t.Object(
  {
    type: t.Literal('create_from_design'),
    design_id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'DAFVztcvd9z',
      description: 'ID of the design to use as the autofill source.',
    }),
    title: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        example: 'My autofilled design',
        description:
          'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the source design.',
      }),
    ),
    data: t.Record(t.String(), DatasetValueSchema, {
      example: {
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
      description: 'Data object containing the data fields and values to autofill.',
    }),
  },
  {
    description:
      'Create a new autofilled design from an existing design that contains autofill data fields.',
  },
)

export const UpdateDesignAutofillJobRequestSchema = t.Object(
  {
    type: t.Literal('update_design'),
    design_id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'DAFVztcvd9z',
      description: 'ID of the design to autofill in place.',
    }),
    data: t.Record(t.String(), DatasetValueSchema, {
      example: {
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
      description: 'Data object containing the data fields and values to autofill.',
    }),
  },
  { description: 'Autofill an existing design in place with the provided data.' },
)

export const CreateDesignAutofillJobRequestSchema = t.Union(
  [
    CreateFromBrandTemplateAutofillJobRequestSchema,
    CreateFromDesignAutofillJobRequestSchema,
    UpdateDesignAutofillJobRequestSchema,
  ],
  {
    description:
      "Body parameters for creating a new autofill job. Use the `type` discriminator to choose\nthe autofill mode:\n\n- Use `create_from_brand_template` to create a new design from a brand template.\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type is assumed to be `create_from_brand_template`.",
  },
)

export const DesignAutofillStatusSchema = t.UnionEnum(['in_progress', 'success', 'failed'], {
  example: 'success',
  description: 'Status of the design autofill job.',
  default: undefined,
})

export const DesignLinksSchema = t.Object(
  {
    edit_url: t.String({
      example:
        'https://www.canva.com/api/design/eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwiZXhwaXJ5IjoxNzQyMDk5NDAzMDc5fQ..GKLx2hrJa3wSSDKQ.hk3HA59qJyxehR-ejzt2DThBW0cbRdMBz7Fb5uCpwD-4o485pCf4kcXt_ypUYX0qMHVeZ131YvfwGPIhbk-C245D8c12IIJSDbZUZTS7WiCOJZQ.sNz3mPSQxsETBvl_-upMYA/edit',
      description:
        'A temporary editing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.',
    }),
    view_url: t.String({
      example:
        'https://www.canva.com/api/design/eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwiZXhwaXJ5IjoxNzQyMDk5NDAzMDc5fQ..GKLx2hrJa3wSSDKQ.hk3HA59qJyxehR-ejzt2DThBW0cbRdMBz7Fb5uCpwD-4o485pCf4kcXt_ypUYX0qMHVeZ131YvfwGPIhbk-C245D8c12IIJSDbZUZTS7WiCOJZQ.sNz3mPSQxsETBvl_-upMYA/view',
      description:
        'A temporary viewing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.\n',
    }),
  },
  { description: 'A temporary set of URLs for viewing or editing the design.' },
)

export const DesignSummarySchema = t.Object(
  {
    id: t.String({ example: 'DAFVztcvd9z', description: 'The design ID.' }),
    title: t.Optional(t.String({ example: 'My summer holiday', description: 'The design title.' })),
    url: t.Optional(
      t.String({
        example: 'https://www.canva.com/design/DAFVztcvd9z/edit',
        description: 'URL of the design.',
      }),
    ),
    thumbnail: t.Optional(ThumbnailSchema),
    urls: DesignLinksSchema,
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1377396000,
      description:
        'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1692928800,
      description:
        'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    }),
    page_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 3,
        description:
          "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
      }),
    ),
  },
  { description: "Basic details about the design, such as the design's ID, title, and URL." },
)

export const AutofillTrialInformationSchema = t.Object(
  {
    uses_remaining: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 0,
      description: 'The number of uses remaining in the free trial.',
    }),
    upgrade_url: t.String({
      example: 'https://www.canva.com/pro/',
      description:
        'The URL for a user to upgrade their Canva account to a plan with autofill access.',
    }),
  },
  {
    description:
      "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for users on a Canva plan that doesn't include autofill access. These\nusers have a limited number of autofill uses. Once the trial is exhausted, users must\nupgrade their Canva plan (such as to Canva Pro, Canva Teams, or Canva Enterprise) to\ncontinue using the Autofill API.",
  },
)

export const CreateDesignAutofillJobResultSchema = t.Object(
  {
    type: t.Literal('create_design'),
    design: DesignSummarySchema,
    trial_information: t.Optional(AutofillTrialInformationSchema),
  },
  { description: "A new autofilled design has been created and saved to the user's root folder." },
)

export const UpdateDesignAutofillJobResultSchema = t.Object(
  { type: t.Literal('update_design'), design: DesignSummarySchema },
  { description: 'The existing design has been autofilled in place.' },
)

export const DesignAutofillJobResultSchema = t.Union(
  [CreateDesignAutofillJobResultSchema, UpdateDesignAutofillJobResultSchema],
  { description: 'Result of the design autofill job. Only present if job status is `success`.' },
)

export const AutofillErrorCodeSchema = t.UnionEnum(
  [
    'autofill_error',
    'thumbnail_generation_error',
    'create_design_error',
    'design_approval_error',
    'trial_quota_exceeded',
    'design_update_error',
  ],
  { default: undefined },
)

export const AutofillErrorSchema = t.Object(
  {
    code: AutofillErrorCodeSchema,
    message: t.String({ description: 'A human-readable description of what went wrong.' }),
  },
  { description: 'If the autofill job fails, this object provides details about the error.' },
)

export const DesignAutofillJobSchema = t.Object(
  {
    id: t.String({
      example: '450a76e7-f96f-43ae-9c37-0e1ce492ac72',
      description:
        'ID of the asynchronous job that is creating the design using the provided data.',
    }),
    status: DesignAutofillStatusSchema,
    result: t.Optional(DesignAutofillJobResultSchema),
    error: t.Optional(AutofillErrorSchema),
  },
  { description: 'Details about the autofill job.' },
)

export const CreateDesignAutofillJobResponseSchema = t.Object({ job: DesignAutofillJobSchema })

export const DatasetSchema = t.Record(t.String(), DatasetValueSchema, {
  example: {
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
  description: 'Data object containing the data fields and values to autofill.',
})

export const GetDesignAutofillJobResponseSchema = t.Object({ job: DesignAutofillJobSchema })

export const DatasetFilterSchema = t.UnionEnum(['any', 'non_empty'], { default: 'any' })

export const BrandTemplateSchema = t.Object(
  {
    id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'DEMzWSwy3BI',
      description: 'The brand template ID.',
    }),
    title: t.String({
      example: 'Advertisement Template',
      description: 'The brand template title, as shown in the Canva UI.',
    }),
    view_url: t.String({
      example: 'https://www.canva.com/design/DAE35hE8FA4/view',
      description: 'A URL Canva users can visit to view the brand template.',
    }),
    create_url: t.String({
      example: 'https://www.canva.com/design/DAE35hE8FA4/remix',
      description: 'A URL Canva users can visit to create a new design from the template.',
    }),
    thumbnail: t.Optional(ThumbnailSchema),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1704110400,
      description:
        'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1719835200,
      description:
        'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    }),
  },
  { description: 'An object representing a brand template with associated metadata.' },
)

export const ListBrandTemplatesResponseSchema = t.Object({
  continuation: t.Optional(
    t.String({
      example: 'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      description:
        'If the success response contains a continuation token, the user has access to more\nbrand templates you can list. You can use this token as a query parameter and retrieve\nmore templates from the list, for example\n`/v1/brand-templates?continuation={continuation}`.\nTo retrieve all the brand templates available to the user, you might need to make\nmultiple requests.',
    }),
  ),
  items: t.Array(BrandTemplateSchema, { description: 'The list of brand templates.' }),
})

export const GetBrandTemplateResponseSchema = t.Object(
  { brand_template: BrandTemplateSchema },
  { description: 'Successful response from a `getBrandTemplate` request.' },
)

export const BrandTemplateSummarySchema = t.Object(
  {
    id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'DEMzWSwy3BI',
      description: 'The brand template ID.',
    }),
    title: t.String({
      example: 'Advertisement Template',
      description: 'The brand template title, as shown in the Canva UI.',
    }),
    view_url: t.String({
      example: 'https://www.canva.com/design/DAE35hE8FA4/view',
      description: 'A URL Canva users can visit to view the brand template.',
    }),
    create_url: t.String({
      example: 'https://www.canva.com/design/DAE35hE8FA4/remix',
      description: 'A URL Canva users can visit to create a new design from the template.',
    }),
    thumbnail: t.Optional(ThumbnailSchema),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1704110400,
      description:
        'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1719835200,
      description:
        'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    }),
  },
  { description: 'An object representing a brand template with associated metadata.' },
)

export const ImageDataFieldSchema = t.Object(
  { type: t.Literal('image') },
  {
    description:
      'An image data field. You can autofill it with an image by providing its `asset_id`.\n\nYou can also autofill it with a video asset.',
  },
)

export const TextDataFieldSchema = t.Object(
  { type: t.Literal('text') },
  { description: 'A text data field. You can autofill it with a text value.' },
)

export const ChartDataFieldSchema = t.Object(
  { type: t.Literal('chart') },
  { description: 'A chart data field. You can autofill it with tabular data.' },
)

export const SheetDataFieldSchema = t.Object(
  { type: t.Literal('sheet') },
  { description: 'A sheet data field. You can autofill it with tabular sheet data.' },
)

export const DataFieldSchema = t.Union(
  [ImageDataFieldSchema, TextDataFieldSchema, ChartDataFieldSchema, SheetDataFieldSchema],
  { description: 'A named data field that can be autofilled.' },
)

export const GetBrandTemplateDatasetResponseSchema = t.Object(
  {
    dataset: t.Optional(
      t.Record(t.String(), DataFieldSchema, {
        example: {
          cute_pet_image_of_the_day: { type: 'image' },
          cute_pet_witty_pet_says: { type: 'text' },
          cute_pet_sales_chart: { type: 'chart' },
        },
        description:
          'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
      }),
    ),
  },
  { description: 'Successful response from a `getBrandTemplateDataset` request.' },
)

export const PublishBrandTemplateRequestSchema = t.Object(
  {
    design_id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'DABCdesign123',
      description:
        'The ID of the design to publish as a brand template. If this design is a draft of an existing brand template, that template will be updated. Otherwise, a new brand template is created.',
    }),
  },
  { description: 'Request body for publishing a design as a brand template' },
)

export const PublishBrandTemplateResponseSchema = t.Object(
  { brand_template: BrandTemplateSchema },
  {
    description:
      'Response from a successful publishBrandTemplate request. Contains the published brand template with all its metadata. Note that the `thumbnail` field might be `null` initially as thumbnails are generated asynchronously.',
  },
)

export const CapabilitySchema = t.UnionEnum(
  [
    'analytics',
    'autofill',
    'background_removal',
    'brand_template',
    'design_generation',
    'export_png_transparency',
    'image_generation',
    'image_to_design_imports',
    'resize',
    'team_restricted_app',
  ],
  {
    description:
      'Some APIs are annotated with required capabilities. These endpoints require the user to\npossess the required capabilities in order to be called successfully.',
    default: undefined,
  },
)

export const DesignCommentObjectInputSchema = t.Object(
  {
    type: t.Literal('design'),
    design_id: t.String({
      example: 'DAFVztcvd9z',
      description: 'The ID of the design you want to attach this comment to.',
    }),
  },
  { description: 'If the comment is attached to a Canva Design.' },
)

export const CommentObjectInputSchema = DesignCommentObjectInputSchema

export const CreateCommentRequestSchema = t.Object({
  attached_to: CommentObjectInputSchema,
  message: t.String({
    minLength: 1,
    maxLength: 2048,
    example: 'Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!',
    description:
      'The comment message. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
  }),
  assignee_id: t.Optional(
    t.String({
      example: 'oUnPjZ2k2yuhftbWF7873o',
      description:
        'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
    }),
  ),
})

export const CreateReplyV2RequestSchema = t.Object({
  message_plaintext: t.String({
    minLength: 1,
    maxLength: 2048,
    example: 'Thanks!',
    description:
      'The comment message of the reply in plaintext. This is the reply comment shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`.',
  }),
})

export const DesignCommentObjectSchema = t.Object(
  {
    type: t.Literal('design'),
    design_id: t.String({
      example: 'DAFVztcvd9z',
      description: 'The ID of the design this comment is attached to.',
    }),
  },
  { description: 'If the comment is attached to a Canva Design.', deprecated: true },
)

export const CommentObjectSchema = DesignCommentObjectSchema

export const UserSchema = t.Object(
  {
    id: t.String({ example: 'uKakKUfI03Fg8k2gZ6OkT', description: 'The ID of the user.' }),
    display_name: t.Optional(
      t.String({
        example: 'John Doe',
        description: 'The name of the user as shown in the Canva UI.',
      }),
    ),
  },
  { description: 'Metadata for the user, consisting of the User ID and display name.' },
)

export const ParentCommentSchema = t.Object(
  {
    type: t.Literal('parent'),
    id: t.String({
      example: 'KeAbiEAjZEj',
      description:
        'The ID of the comment.\n\nYou can use this ID to create replies to the comment using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
    }),
    attached_to: t.Optional(CommentObjectSchema),
    message: t.String({
      example: 'Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!',
      description:
        'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
    }),
    author: UserSchema,
    created_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1692928800,
        description:
          'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1692928900,
        description:
          'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      }),
    ),
    mentions: t.Record(t.String(), TeamUserSchema, {
      example: {
        'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
          user_id: 'oUnPjZ2k2yuhftbWF7873o',
          team_id: 'oBpVhLW22VrqtwKgaayRbP',
          display_name: 'John Doe',
        },
      },
      description: 'The Canva users mentioned in the comment.',
      deprecated: true,
    }),
    assignee: t.Optional(UserSchema),
    resolver: t.Optional(UserSchema),
  },
  {
    description:
      'Data about the comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
    deprecated: true,
  },
)

export const CreateCommentResponseSchema = t.Object({ comment: ParentCommentSchema })

export const CommentContentSchema = t.Object(
  {
    plaintext: t.String({
      example: 'Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!',
      description:
        'The content in plaintext.\nAny user mention tags are shown in the format `[user_id:team_id]`.',
    }),
    markdown: t.Optional(
      t.String({
        example: '*_Great work_* [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!',
        description:
          'The content in markdown.\nAny user mention tags are shown in the format `[user_id:team_id]`',
      }),
    ),
  },
  { description: 'The content of a comment thread or reply.' },
)

export const UserMentionSchema = t.Object(
  {
    tag: t.String({
      example: 'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP',
      description:
        "The mention tag for the user mentioned in the comment thread or reply content. This has the format of the user's user ID and team ID separated by a colon (`user_id:team_id`).",
    }),
    user: TeamUserSchema,
  },
  {
    description:
      "Information about the user mentioned in a comment thread or reply. Each user mention is keyed using the user's user ID and team ID separated by a colon (`user_id:team_id`).",
  },
)

export const CommentThreadTypeSchema = t.Object(
  {
    type: t.Literal('comment'),
    content: CommentContentSchema,
    mentions: t.Record(t.String(), UserMentionSchema, {
      example: {
        'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
          tag: 'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP',
          user: {
            user_id: 'oUnPjZ2k2yuhftbWF7873o',
            team_id: 'oBpVhLW22VrqtwKgaayRbP',
            display_name: 'John Doe',
          },
        },
      },
      description: 'The Canva users mentioned in the comment thread or reply.',
    }),
    assignee: t.Optional(UserSchema),
    resolver: t.Optional(UserSchema),
  },
  { description: 'A comment thread.' },
)

export const AddSuggestedEditSchema = t.Object(
  { type: t.Literal('add'), text: t.String({ example: 'fantastic' }) },
  { description: 'A suggestion to add some text.' },
)

export const DeleteSuggestedEditSchema = t.Object(
  { type: t.Literal('delete'), text: t.String({ example: 'just' }) },
  { description: 'A suggestion to delete some text.' },
)

export const SuggestionFormatSchema = t.UnionEnum(
  [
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
  ],
  { example: 'font_style', description: 'The suggested format change.', default: undefined },
)

export const FormatSuggestedEditSchema = t.Object(
  { type: t.Literal('format'), format: SuggestionFormatSchema },
  { description: 'A suggestion to format some text.' },
)

export const SuggestedEditSchema = t.Union(
  [AddSuggestedEditSchema, DeleteSuggestedEditSchema, FormatSuggestedEditSchema],
  {
    description: 'The type of the suggested edit, along with additional type-specific properties.',
  },
)

export const SuggestionStatusSchema = t.UnionEnum(['open', 'accepted', 'rejected'], {
  description: 'The current status of the suggestion.',
  default: undefined,
})

export const SuggestionThreadTypeSchema = t.Object(
  {
    type: t.Literal('suggestion'),
    suggested_edits: t.Array(SuggestedEditSchema, { minItems: 1 }),
    status: SuggestionStatusSchema,
  },
  { description: 'A suggestion thread.' },
)

export const ThreadTypeSchema = t.Union([CommentThreadTypeSchema, SuggestionThreadTypeSchema], {
  description: 'The type of the discussion thread, along with additional type-specific properties.',
})

export const ThreadSchema = t.Object(
  {
    id: t.String({
      example: 'KeAbiEAjZEj',
      description:
        'The ID of the thread.\n\nYou can use this ID to create replies to the thread using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
    }),
    design_id: t.String({
      example: 'DAFVztcvd9z',
      description: 'The ID of the design that the discussion thread is on.',
    }),
    thread_type: ThreadTypeSchema,
    author: t.Optional(UserSchema),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1692928800,
      description:
        'When the thread was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1692928900,
      description:
        'When the thread was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    }),
  },
  {
    description:
      'A discussion thread on a design.\n\nThe `type` of the thread can be found in the `thread_type` object, along with additional type-specific properties.\nThe `author` of the thread might be missing if that user account no longer exists.',
  },
)

export const CreateThreadResponseSchema = t.Object({ thread: ThreadSchema })

export const CreateThreadRequestSchema = t.Object({
  message_plaintext: t.String({
    minLength: 1,
    maxLength: 2048,
    example: 'Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!',
    description:
      'The comment message in plaintext. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
  }),
  assignee_id: t.Optional(
    t.String({
      example: 'oUnPjZ2k2yuhftbWF7873o',
      description:
        'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
    }),
  ),
})

export const ReplySchema = t.Object(
  {
    id: t.String({ example: 'KeAZEAjijEb', description: 'The ID of the reply.' }),
    design_id: t.String({
      example: 'DAFVztcvd9z',
      description: 'The ID of the design that the thread for this reply is attached to.',
    }),
    thread_id: t.String({
      example: 'KeAbiEAjZEj',
      description: 'The ID of the thread this reply is in.',
    }),
    author: t.Optional(UserSchema),
    content: CommentContentSchema,
    mentions: t.Record(t.String(), UserMentionSchema, {
      example: {
        'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
          tag: 'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP',
          user: {
            user_id: 'oUnPjZ2k2yuhftbWF7873o',
            team_id: 'oBpVhLW22VrqtwKgaayRbP',
            display_name: 'John Doe',
          },
        },
      },
      description: 'The Canva users mentioned in the comment thread or reply.',
    }),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1692929800,
      description:
        'When the reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1692929900,
      description:
        'When the reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
    }),
  },
  {
    description:
      'A reply to a thread.\n\nThe `author` of the reply might be missing if that user account no longer exists.',
  },
)

export const CreateReplyV2ResponseSchema = t.Object({ reply: ReplySchema })

export const ReplyCommentSchema = t.Object(
  {
    type: t.Literal('reply'),
    id: t.String({ example: 'KeAZEAjijEb', description: 'The ID of the comment.' }),
    attached_to: t.Optional(CommentObjectSchema),
    message: t.String({
      example: 'Thanks!',
      description:
        'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
    }),
    author: UserSchema,
    created_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1692929800,
        description:
          'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1692929900,
        description:
          'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      }),
    ),
    mentions: t.Record(t.String(), TeamUserSchema, {
      example: {
        'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
          user_id: 'oUnPjZ2k2yuhftbWF7873o',
          team_id: 'oBpVhLW22VrqtwKgaayRbP',
          display_name: 'John Doe',
        },
      },
      description: 'The Canva users mentioned in the comment.',
      deprecated: true,
    }),
    thread_id: t.String({
      example: 'KeAbiEAjZEj',
      description:
        'The ID of the comment thread this reply is in. This ID is the same as the `id` of the\nparent comment.',
    }),
  },
  {
    description:
      'Data about the reply comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
    deprecated: true,
  },
)

export const CommentSchema = t.Union([ParentCommentSchema, ReplyCommentSchema], {
  description:
    'The comment object, which contains metadata about the comment.\nDeprecated in favor of the new `thread` object.',
  deprecated: true,
})

export const GetThreadResponseSchema = t.Object(
  { comment: t.Optional(CommentSchema), thread: t.Optional(ThreadSchema) },
  {
    description:
      'Successful response from a `getThread` request.\n\nThe `comment` property is deprecated.\nFor details of a comment thread, please use the `thread` property.',
  },
)

export const GetReplyResponseSchema = t.Object(
  { reply: ReplySchema },
  { description: 'Successful response from a `getReply` request.' },
)

export const CommentEventTypeEnumSchema = t.UnionEnum(
  ['comment', 'reply', 'mention', 'assign', 'resolve'],
  { description: 'The type of comment event.', deprecated: true, default: undefined },
)

export const CommentEventDeprecatedSchema = t.Object(
  { type: CommentEventTypeEnumSchema, data: CommentSchema },
  {
    description:
      'Basic details about the comment.\n\nThe `comment` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
    deprecated: true,
  },
)

export const MentionsSchema = t.Record(t.String(), TeamUserSchema, {
  example: {
    'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
      user_id: 'oUnPjZ2k2yuhftbWF7873o',
      team_id: 'oBpVhLW22VrqtwKgaayRbP',
      display_name: 'John Doe',
    },
  },
  description: 'The Canva users mentioned in the comment.',
  deprecated: true,
})

export const NewCommentEventSchema = t.Object(
  {
    type: t.Literal('new'),
    comment_url: t.String({
      example:
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      description: 'A URL to the design, focused on the comment thread.',
    }),
    comment: ThreadSchema,
  },
  { description: 'Event type for a new comment thread.' },
)

export const AssignedCommentEventSchema = t.Object(
  {
    type: t.Literal('assigned'),
    comment_url: t.String({
      example:
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      description: 'A URL to the design, focused on the comment thread.',
    }),
    comment: ThreadSchema,
  },
  { description: 'Event type for a comment thread that has been assigned.' },
)

export const ResolvedCommentEventSchema = t.Object(
  {
    type: t.Literal('resolved'),
    comment_url: t.String({
      example:
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      description: 'A URL to the design, focused on the comment thread.',
    }),
    comment: ThreadSchema,
  },
  { description: 'Event type for a comment thread that has been resolved.' },
)

export const ReplyCommentEventSchema = t.Object(
  {
    type: t.Literal('reply'),
    reply_url: t.String({
      example:
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      description: 'A URL to the design, focused on the comment reply.',
    }),
    reply: ReplySchema,
  },
  { description: 'Event type for a reply to a comment thread.' },
)

export const ThreadMentionEventContentSchema = t.Object(
  {
    type: t.Literal('thread'),
    comment_url: t.String({
      example:
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      description: 'A URL to the design, focused on the comment thread.',
    }),
    comment: ThreadSchema,
  },
  { description: 'Content for a mention in a comment thread.' },
)

export const ReplyMentionEventContentSchema = t.Object(
  {
    type: t.Literal('reply'),
    reply_url: t.String({
      example:
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      description: 'A URL to the design, focused on the comment reply.',
    }),
    reply: ReplySchema,
  },
  { description: 'Content for a mention in a comment reply.' },
)

export const MentionEventContentSchema = t.Union(
  [ThreadMentionEventContentSchema, ReplyMentionEventContentSchema],
  {
    description:
      'The type of mention event content, along with additional type-specific properties.',
  },
)

export const MentionCommentEventSchema = t.Object(
  { type: t.Literal('mention'), content: MentionEventContentSchema },
  { description: 'Event type for a mention in a comment thread or reply.' },
)

export const CommentEventSchema = t.Union(
  [
    NewCommentEventSchema,
    AssignedCommentEventSchema,
    ResolvedCommentEventSchema,
    ReplyCommentEventSchema,
    MentionCommentEventSchema,
  ],
  { description: 'The type of comment event, including additional type-specific properties.' },
)

export const ListRepliesResponseSchema = t.Object(
  {
    continuation: t.Optional(
      t.String({
        example: 'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        description:
          'If the success response contains a continuation token, the list contains more items\nyou can list. You can use this token as a query parameter and retrieve more items\nfrom the list, for example `?continuation={continuation}`.\n\nTo retrieve all items, you might need to make multiple requests.',
      }),
    ),
    items: t.Array(ReplySchema),
  },
  { description: 'Successful response from a `listReplies` request.' },
)

export const NewSuggestionEventTypeSchema = t.Object(
  {
    type: t.Literal('new'),
    suggestion_url: t.String({
      example:
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      description: 'A URL to the design, focused on the suggestion.',
    }),
    suggestion: ThreadSchema,
  },
  { description: 'Event type for a new suggestion.' },
)

export const AcceptedSuggestionEventTypeSchema = t.Object(
  {
    type: t.Literal('accepted'),
    suggestion_url: t.String({
      example:
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      description: 'A URL to the design, focused on the suggestion.',
    }),
    suggestion: ThreadSchema,
  },
  { description: 'Event type for a suggestion that has been accepted.' },
)

export const RejectedSuggestionEventTypeSchema = t.Object(
  {
    type: t.Literal('rejected'),
    suggestion_url: t.String({
      example:
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      description: 'A URL to the design, focused on the suggestion.',
    }),
    suggestion: ThreadSchema,
  },
  { description: 'Event type for a suggestion that has been rejected.' },
)

export const ReplySuggestionEventTypeSchema = t.Object(
  {
    type: t.Literal('reply'),
    reply_url: t.String({
      example:
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      description: 'A URL to the design, focused on the suggestion reply.',
    }),
    reply: ReplySchema,
  },
  { description: 'Event type for a reply to a suggestion.' },
)

export const MentionSuggestionEventTypeSchema = t.Object(
  {
    type: t.Literal('mention'),
    reply_url: t.String({
      example:
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      description: 'A URL to the design, focused on the suggestion reply.',
    }),
    reply: ReplySchema,
  },
  { description: 'Event type for a mention in a reply to a suggestion.' },
)

export const SuggestionEventTypeSchema = t.Union(
  [
    NewSuggestionEventTypeSchema,
    AcceptedSuggestionEventTypeSchema,
    RejectedSuggestionEventTypeSchema,
    ReplySuggestionEventTypeSchema,
    MentionSuggestionEventTypeSchema,
  ],
  { description: 'The type of suggestion event, along with additional type-specific properties.' },
)

export const UserMentionsSchema = t.Record(t.String(), UserMentionSchema, {
  example: {
    'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
      tag: 'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP',
      user: {
        user_id: 'oUnPjZ2k2yuhftbWF7873o',
        team_id: 'oBpVhLW22VrqtwKgaayRbP',
        display_name: 'John Doe',
      },
    },
  },
  description: 'The Canva users mentioned in the comment thread or reply.',
})

export const EdDsaJwkSchema = t.Object(
  {
    kid: t.String({
      description:
        'The `kid` (key ID) is a unique identifier for a public key. When the keys used\nto sign webhooks are rotated, you can use this ID to select the correct key\nwithin a JWK Set during the key rollover. The `kid` value is case-sensitive.',
    }),
    kty: t.String({
      description:
        'The `kty` (key type) identifies the cryptographic algorithm family used with\nthe key, such as "RSA" or "EC". Only Octet Key Pairs\n(`OKPs`) are supported.\nThe `kty` value is case-sensitive. For more information on the `kty` property\nand OKPs, see [RFC-8037 — "kty" (Key Type)\nParameter](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
    }),
    crv: t.String({
      description:
        'The `crv` (curve) property identifies the curve used for elliptical curve\nencryptions. Only "Ed25519" is supported. For more information on the `crv`\nproperty, see [RFC-8037 — Key Type\n"OKP"](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
    }),
    x: t.String({
      description:
        'The `x` property is the public key of an elliptical curve encryption. The key\nis Base64urlUInt-encoded. For more information on the `x` property, see\n[RFC-8037 — "x" (X Coordinate)\nParameter](https://www.rfc-editor.org/rfc/rfc8037#section-2).',
    }),
  },
  {
    description:
      'A JSON Web Key Set (JWKS) using the Edwards-curve Digital Signature Algorithm (EdDSA), as\ndescribed in [RFC-8037](https://www.rfc-editor.org/rfc/rfc8037.html#appendix-A).',
  },
)

export const GetSigningPublicKeysResponseSchema = t.Object({
  keys: t.Array(EdDsaJwkSchema, {
    example: [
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
    description:
      'A Json Web Key Set (JWKS) with public keys used for signing webhooks. You can use this JWKS\nto verify that a webhook was sent from Canva.',
  }),
})

export const SortByTypeSchema = t.UnionEnum(
  ['relevance', 'modified_descending', 'modified_ascending', 'title_descending', 'title_ascending'],
  { default: 'relevance' },
)

export const OwnershipTypeSchema = t.UnionEnum(['any', 'owned', 'shared'], { default: 'any' })

export const DesignTypeOutputNameSchema = t.UnionEnum(
  ['doc', 'email', 'presentation', 'sheet', 'whiteboard', 'custom', 'unknown'],
  {
    example: 'presentation',
    description:
      "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
    default: undefined,
  },
)

export const DesignSchema = t.Object(
  {
    id: t.String({ example: 'DAFVztcvd9z', description: 'The design ID.' }),
    title: t.Optional(t.String({ example: 'My summer holiday', description: 'The design title.' })),
    owner: TeamUserSummarySchema,
    thumbnail: t.Optional(ThumbnailSchema),
    urls: DesignLinksSchema,
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1377396000,
      description:
        'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1692928800,
      description:
        'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    }),
    page_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 5,
        description:
          "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
      }),
    ),
    design_types: t.Array(DesignTypeOutputNameSchema, {
      example: ['presentation'],
      description:
        "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
    }),
  },
  { description: 'The design object, which contains metadata about the design.' },
)

export const GetListDesignResponseSchema = t.Object({
  continuation: t.Optional(
    t.String({
      example: 'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      description:
        "A continuation token.\nIf the success response contains a continuation token, the list contains more designs\nyou can list. You can use this token as a query parameter and retrieve more\ndesigns from the list, for example\n`/v1/designs?continuation={continuation}`.\n\nTo retrieve all of a user's designs, you might need to make multiple requests.",
    }),
  ),
  items: t.Array(DesignSchema, { description: 'The list of designs.' }),
})

export const PresetDesignTypeNameSchema = t.UnionEnum(
  ['doc', 'email', 'presentation', 'whiteboard'],
  { description: 'The name of the design type.', default: undefined },
)

export const PresetDesignTypeInputSchema = t.Object(
  { type: t.Literal('preset'), name: PresetDesignTypeNameSchema },
  { description: 'Provide the common design type.' },
)

export const CustomDesignTypeInputSchema = t.Object(
  {
    type: t.Literal('custom'),
    width: t.Integer({
      format: 'int32',
      minimum: 40,
      maximum: 8000,
      example: 320,
      description: 'The width of the design, in pixels.',
    }),
    height: t.Integer({
      format: 'int32',
      minimum: 40,
      maximum: 8000,
      example: 200,
      description: 'The height of the design, in pixels.',
    }),
  },
  {
    description:
      'Provide the width and height to define a custom design type.\n\nEach dimension must be between 40 and 8000 pixels, and the\ntotal area (width × height) must not exceed 25,000,000 pixels\nsquared. For example, a design with a width of 8000 pixels can\nhave a maximum height of 3125 pixels.',
  },
)

export const DesignTypeInputSchema = t.Union(
  [PresetDesignTypeInputSchema, CustomDesignTypeInputSchema],
  { description: 'The desired design type.' },
)

export const DesignTypeCreateDesignRequestSchema = t.Object(
  {
    type: t.Literal('type_and_asset', {
      description:
        "For backward compatibility, if `type` isn't specified in the request, the request type will be assumed to be `type_and_asset`.",
    }),
    design_type: t.Optional(DesignTypeInputSchema),
    asset_id: t.Optional(
      t.String({
        example: 'Msd59349ff',
        description:
          'The ID of an asset to insert into the created design. Currently, this only supports image assets.',
      }),
    ),
    title: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        example: 'My Holiday Presentation',
        description: 'The name of the design.',
      }),
    ),
  },
  {
    description:
      'Create a design by specifying the design type and/or an asset.\nAt least one of `design_type` or `asset_id` must be defined.',
  },
)

export const DesignCreateDesignRequestSchema = t.Object(
  {
    type: t.Literal('design'),
    design_id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'DAFVztcvetc',
      description: 'The ID of the design to copy.',
    }),
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        minItems: 1,
        description:
          'The pages to copy from the source design. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
      }),
    ),
  },
  {
    description:
      "<Warning>\n\nCreating a copy of an existing design is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy of an existing design.",
  },
)

export const BrandTemplateCreateDesignRequestSchema = t.Object(
  {
    type: t.Literal('brand_template'),
    brand_template_id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'EDMzWSwy3BI',
      description: 'The ID of the brand template used to create a design copy.',
    }),
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        minItems: 1,
        description:
          'The pages to copy from the brand template. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
      }),
    ),
  },
  {
    description:
      "<Warning>\n\nCreating a copy from a brand template is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy from a brand template.",
  },
)

export const CreateDesignRequestSchema = t.Union(
  [
    DesignTypeCreateDesignRequestSchema,
    DesignCreateDesignRequestSchema,
    BrandTemplateCreateDesignRequestSchema,
  ],
  {
    description:
      "Body parameters for creating a new design. Use the `type` discriminator to choose the creation mode:\n\n- Use `type_and_asset` to create a design by specifying the design type and/or an asset.\n- Use `design` to create a copy of an existing design (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n- Use `brand_template` to create a design from a brand template (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type will be assumed to be `type_and_asset`.",
  },
)

export const CreateDesignResponseSchema = t.Object(
  { design: DesignSchema },
  { description: 'Details about the new design.' },
)

export const PrintPartnerDesignDimensionsUnitsSchema = t.UnionEnum(['in', 'cm', 'mm'], {
  description: 'The units of the dimensions.',
  default: undefined,
})

export const PrintPartnerDesignDimensionsSchema = t.Object(
  {
    width: t.Number({
      format: 'double',
      minimum: 1,
      example: 595,
      description: 'The width of the design.',
    }),
    height: t.Number({
      format: 'double',
      minimum: 1,
      example: 1295,
      description: 'The height of the design.',
    }),
    units: PrintPartnerDesignDimensionsUnitsSchema,
  },
  {
    description:
      'Dimensions of the design. Used to match a product type, or to create a custom-size design if\nno product matches.\n\nWhen no matching product is found, the dimensions of each side, converted to pixels, must be\nbetween 40 and 8000, and the total area (width × height) must not exceed 25,000,000 pixels\nsquared.',
  },
)

export const PrintPartnerDimensionsDesignSourceSchema = t.Object(
  {
    type: t.Literal('dimensions'),
    dimensions: PrintPartnerDesignDimensionsSchema,
    product_type: t.Optional(
      t.String({
        example: 'tshirt',
        description:
          "The product type is used alongside your dimensions to find a matching product in Canva Print's product catalogue, and templates for that product are recommended. If no match is found, only dimensions are used, so templates may include unrelated product types.",
      }),
    ),
  },
  {
    description:
      'Creates a design that matches your dimensions. Add a product type for more precise template matches.',
  },
)

export const PrintPartnerProductIdDesignSourceSchema = t.Object(
  {
    type: t.Literal('partner_product_id'),
    partner_product_id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'CVAFDC1091',
      description: 'The ID of the partner-defined product.',
    }),
  },
  { description: 'Creates a design using an external partner product ID.' },
)

export const PrintPartnerDesignSourceSchema = t.Union(
  [PrintPartnerDimensionsDesignSourceSchema, PrintPartnerProductIdDesignSourceSchema],
  { description: 'The desired source for the design creation.' },
)

export const CreatePrintPartnerDesignRequestSchema = t.Object(
  {
    design_source: PrintPartnerDesignSourceSchema,
    title: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        example: 'My Holiday Presentation',
        description: 'The name of the design.',
      }),
    ),
    bleed: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 150000,
        description:
          'Bleed in microns to apply around the design in the editor. Bleed is the area\noutside the trim line used to avoid white edges after cutting. Use 0 for no bleed. If bleed is not\nspecified, a default of 3000 microns is used.',
        default: 3000,
      }),
    ),
    min_pages: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 500,
        description:
          'Minimum number of pages the design must have in the editor. The user cannot\nreduce the page count below this value. If both min_pages and max_pages are\nprovided, min_pages must be less than or equal to max_pages.',
      }),
    ),
    max_pages: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 500,
        description:
          'Maximum number of pages the design can have in the editor. The user cannot\nadd pages beyond this value. If both min_pages and max_pages are provided,\nmin_pages must be less than or equal to max_pages.',
      }),
    ),
  },
  { description: 'Body parameters for creating a new design for a Print Partner.' },
)

export const CreatePrintPartnerDesignResponseSchema = t.Object(
  { design: DesignSchema },
  { description: 'Details about the new design.' },
)

export const GetDesignResponseSchema = t.Object(
  { design: DesignSchema },
  { description: 'Successful response from a `getDesign` request.' },
)

export const GetPrintPartnerDesignResponseSchema = t.Object(
  { design: DesignSchema },
  { description: 'Successful response from a `getPrintPartnerDesign` request.' },
)

export const PageDimensionsSchema = t.Object(
  {
    width: t.Number({
      format: 'double',
      example: 595,
      description: 'The width of the design page in pixels.',
    }),
    height: t.Number({
      format: 'double',
      example: 1295,
      description: 'The height of the design page in pixels.',
    }),
  },
  {
    description:
      'The dimensions of a design page, if it is bounded. Design pages for non-bounded designs like Whiteboards and Docs will not include this property.',
  },
)

export const DesignPageSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: 'PB2NFQ9W78kLDFCK',
        description:
          'The ID of the page. This ID is unique within the design and can be used to\ncorrelate a page with per-page data from other APIs.\n\nSome designs might not have page IDs, in which case this property is omitted.',
      }),
    ),
    index: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 500,
      description:
        'WARNING: This property is deprecated. Use `page_number` instead, which returns an identical value.\n\nThe index of the page in the design. The first page in a design has the index value `1`.',
      deprecated: true,
    }),
    page_number: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 500,
      example: 1,
      description:
        'The 1-based page number within the design. The first page in a design has the value `1`.',
    }),
    dimensions: t.Optional(PageDimensionsSchema),
    thumbnail: t.Optional(ThumbnailSchema),
    design_type: DesignTypeOutputNameSchema,
  },
  { description: 'Basic details about a page in a design, such as the page number and thumbnail.' },
)

export const GetDesignPagesResponseSchema = t.Object(
  { items: t.Array(DesignPageSchema, { description: 'The list of pages.' }) },
  { description: 'Successful response from a `getDesignPages` request.' },
)

export const PdfExportFormatOptionSchema = t.Object(
  {
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [1, 2, 3],
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      }),
    ),
  },
  { description: 'Whether the design can be exported as a PDF.' },
)

export const JpgExportFormatOptionSchema = t.Object(
  {
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [1, 2, 3],
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      }),
    ),
  },
  { description: 'Whether the design can be exported as a JPEG.' },
)

export const PngExportFormatOptionSchema = t.Object(
  {
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [1, 2, 3],
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      }),
    ),
  },
  { description: 'Whether the design can be exported as a PNG.' },
)

export const SvgExportFormatOptionSchema = t.Object(
  {
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [1, 2, 3],
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      }),
    ),
  },
  { description: 'Whether the design can be exported as an SVG.' },
)

export const PptxExportFormatOptionSchema = t.Object(
  {
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [1, 2, 3],
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      }),
    ),
  },
  { description: 'Whether the design can be exported as a PPTX.' },
)

export const GifExportFormatOptionSchema = t.Object(
  {
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [1, 2, 3],
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      }),
    ),
  },
  { description: 'Whether the design can be exported as a GIF.' },
)

export const Mp4ExportFormatOptionSchema = t.Object(
  {
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [1, 2, 3],
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      }),
    ),
  },
  { description: 'Whether the design can be exported as an MP4.' },
)

export const HtmlBundleExportFormatOptionSchema = t.Object(
  {
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [1, 2, 3],
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      }),
    ),
  },
  { description: 'Whether the design can be exported as an HTML bundle.' },
)

export const HtmlStandaloneExportFormatOptionSchema = t.Object(
  {
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [1, 2, 3],
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      }),
    ),
  },
  { description: 'Whether the design can be exported as an standalone HTML file.' },
)

export const CsvExportFormatOptionSchema = t.Object(
  {
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [1, 2, 3],
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      }),
    ),
  },
  { description: 'Whether the design can be exported as a CSV file.' },
)

export const ExportFormatOptionsSchema = t.Object(
  {
    pdf: t.Optional(PdfExportFormatOptionSchema),
    jpg: t.Optional(JpgExportFormatOptionSchema),
    png: t.Optional(PngExportFormatOptionSchema),
    svg: t.Optional(SvgExportFormatOptionSchema),
    pptx: t.Optional(PptxExportFormatOptionSchema),
    gif: t.Optional(GifExportFormatOptionSchema),
    mp4: t.Optional(Mp4ExportFormatOptionSchema),
    html_bundle: t.Optional(HtmlBundleExportFormatOptionSchema),
    html_standalone: t.Optional(HtmlStandaloneExportFormatOptionSchema),
    csv: t.Optional(CsvExportFormatOptionSchema),
  },
  { description: 'The available file formats for exporting the design.' },
)

export const GetDesignExportFormatsResponseSchema = t.Object(
  { formats: ExportFormatOptionsSchema },
  { description: 'Successful response from a `getDesignExportFormats` request.' },
)

export const PageNumberSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 500,
  example: 1,
  description:
    'The 1-based page number within the design. The first page in a design has the value `1`.',
})

export const GetDesignDatasetResponseSchema = t.Object(
  {
    dataset: t.Optional(
      t.Record(t.String(), DataFieldSchema, {
        example: {
          cute_pet_image_of_the_day: { type: 'image' },
          cute_pet_witty_pet_says: { type: 'text' },
          cute_pet_sales_chart: { type: 'chart' },
        },
        description:
          'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
      }),
    ),
  },
  { description: 'Successful response from a `getDesignDataset` request.' },
)

export const DatasetDefinitionSchema = t.Record(t.String(), DataFieldSchema, {
  example: {
    cute_pet_image_of_the_day: { type: 'image' },
    cute_pet_witty_pet_says: { type: 'text' },
    cute_pet_sales_chart: { type: 'chart' },
  },
  description:
    'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
})

export const DesignGenerationDesignTypeV2Schema = t.Literal('preset', {
  description: 'The kind of design type to generate.',
})

export const DesignGenerationDesignTypeNameV2Schema = t.UnionEnum(['doc', 'presentation'], {
  description: 'The name of the design type to generate.',
  default: undefined,
})

export const DesignGenerationDesignTypeInputV2Schema = t.Object(
  { type: DesignGenerationDesignTypeV2Schema, name: DesignGenerationDesignTypeNameV2Schema },
  { description: 'The preset Canva design type to generate.' },
)

export const DesignGenerationOutlineSectionV2Schema = t.Object(
  {
    title: t.String({
      minLength: 1,
      maxLength: 255,
      example: 'The problem',
      description: 'The slide title.',
    }),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2000,
        example: 'Rooftop solar installations still take more than six weeks to quote.',
        description: 'A short description of what the slide should cover.',
      }),
    ),
    points: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 1000 }), {
        maxItems: 50,
        description: 'Optional individual points the slide should make.',
      }),
    ),
  },
  { description: 'One slide in a presentation outline.' },
)

export const DesignGenerationOutlineV2Schema = t.Object(
  { sections: t.Array(DesignGenerationOutlineSectionV2Schema, { minItems: 1, maxItems: 100 }) },
  { description: 'The ordered slide structure for a generated presentation.' },
)

export const CreateDesignGenerationJobRequestV2Schema = t.Object(
  {
    brief: t.String({
      minLength: 1,
      maxLength: 5000,
      example:
        'A 3-slide pitch deck for a solar-panel startup with an energetic, modern, blue-and-white visual direction.',
      description:
        'A description of the design to generate, including its subject, purpose,\nrequired wording, tone, and visual direction.',
    }),
    design_type: DesignGenerationDesignTypeInputV2Schema,
    outline: t.Optional(DesignGenerationOutlineV2Schema),
  },
  { description: 'The brief, design type, and optional presentation outline for generation.' },
)

export const DesignGenerationJobStatusV2Schema = t.UnionEnum(['failed', 'in_progress', 'success'], {
  description:
    'The public status of the job. `result` is present only for `success`, and\n`error` is present only for `failed`.',
  default: undefined,
})

export const DesignGenerationJobResultV2Schema = t.Object(
  { design: DesignSummarySchema },
  { description: 'Present only when the job status is `success`.' },
)

export const DesignGenerationJobErrorCodeV2Schema = t.UnionEnum(
  ['content_not_allowed', 'generation_failed'],
  { description: 'The reason the design generation job failed.', default: undefined },
)

export const DesignGenerationJobErrorV2Schema = t.Object(
  {
    code: DesignGenerationJobErrorCodeV2Schema,
    message: t.String({ description: 'A human-readable description of what went wrong.' }),
  },
  { description: 'Details about a failed design generation job.' },
)

export const DesignGenerationJobV2Schema = t.Object(
  {
    id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
      description: 'The public design generation job ID.',
    }),
    status: DesignGenerationJobStatusV2Schema,
    result: t.Optional(DesignGenerationJobResultV2Schema),
    error: t.Optional(DesignGenerationJobErrorV2Schema),
  },
  { description: 'The status and result of a public design generation job.' },
)

export const CreateDesignGenerationJobResponseV2Schema = t.Object({
  job: DesignGenerationJobV2Schema,
})

export const GetDesignGenerationJobResponseV2Schema = t.Object({ job: DesignGenerationJobV2Schema })

export const DesignImportMetadataSchema = t.Object(
  {
    title_base64: t.String({
      minLength: 1,
      example: 'TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ==',
      description:
        'The design\'s title, encoded in Base64.\n\nThe maximum length of a design title in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows titles containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Design 😍" Base64 encoded\nis `TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ==`.',
    }),
    mime_type: t.Optional(
      t.String({
        example: 'application/pdf',
        description:
          'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
      }),
    ),
  },
  {
    description:
      'Metadata about the design that you include as a header parameter when importing a design.',
  },
)

export const DesignImportStatusSchema = t.UnionEnum(['failed', 'in_progress', 'success'], {
  example: 'success',
  description: 'The status of the design import job.',
  default: undefined,
})

export const DesignImportJobResultSchema = t.Object({
  designs: t.Array(DesignSummarySchema, {
    description:
      'A list of designs imported from the external file. It usually contains one item.\nImports with a large number of pages or assets are split into multiple designs.',
  }),
})

export const DesignImportErrorCodeSchema = t.UnionEnum(
  [
    'design_creation_throttled',
    'design_import_throttled',
    'duplicate_import',
    'internal_error',
    'invalid_file',
    'fetch_failed',
  ],
  {
    example: 'design_creation_throttled',
    description:
      'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
    default: undefined,
  },
)

export const DesignImportErrorSchema = t.Object(
  {
    code: DesignImportErrorCodeSchema,
    message: t.String({
      example: "We're sorry, but the file upload quota has exceeded. Please try again later.",
      description: 'A human-readable description of what went wrong.',
    }),
  },
  { description: 'If the import job fails, this object provides details about the error.' },
)

export const DesignImportJobSchema = t.Object(
  {
    id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      description: 'The ID of the design import job.',
    }),
    status: DesignImportStatusSchema,
    result: t.Optional(DesignImportJobResultSchema),
    error: t.Optional(DesignImportErrorSchema),
  },
  { description: 'The status of the design import job.' },
)

export const CreateDesignImportJobResponseSchema = t.Object({ job: DesignImportJobSchema })

export const GetDesignImportJobResponseSchema = t.Object({ job: DesignImportJobSchema })

export const CreateUrlImportJobRequestSchema = t.Object({
  title: t.String({
    minLength: 1,
    maxLength: 255,
    example: 'My Awesome Design',
    description: 'A title for the design.',
  }),
  url: t.String({
    minLength: 1,
    maxLength: 2048,
    description:
      'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
  }),
  mime_type: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 100,
      example: 'application/vnd.apple.keynote',
      description:
        'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
    }),
  ),
})

export const CreateUrlImportJobResponseSchema = t.Object({ job: DesignImportJobSchema })

export const GetUrlImportJobResponseSchema = t.Object({ job: DesignImportJobSchema })

export const ImageSourceSchema = t.Object(
  {
    asset_id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'Msd59349ff',
      description:
        "The ID of an image asset in the user's Canva account.\n\nThe asset must be one of the following image types: `png`, `jpeg`, `gif`,\n`webp`, `heic`, `heif`, `avif`, `tiff`, `jp2`, `jpx`, `jpm`, or `jxr`. Video\nassets are not supported.",
    }),
  },
  { description: 'The image to convert into a design.' },
)

export const CreateImageToDesignImportJobRequestSchema = t.Object({
  image: ImageSourceSchema,
  title: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      example: 'My Image Design',
      description: 'A title for the created design. If not provided, Canva generates a title.',
    }),
  ),
})

export const ImageToDesignImportJobResultSchema = t.Object({ design: DesignSummarySchema })

export const ImageToDesignImportErrorCodeSchema = t.UnionEnum(
  [
    'bad_input',
    'moderation_error',
    'quota_exceeded',
    'design_creation_throttled',
    'internal_error',
  ],
  {
    example: 'bad_input',
    description:
      'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
    default: undefined,
  },
)

export const ImageToDesignImportErrorSchema = t.Object(
  {
    code: ImageToDesignImportErrorCodeSchema,
    message: t.String({
      example: 'The image could not be converted into a design.',
      description: 'A human-readable description of what went wrong.',
    }),
  },
  { description: 'If the import job fails, this object provides details about the error.' },
)

export const ImageToDesignImportJobSchema = t.Object(
  {
    id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
      description: 'The ID of the image-to-design import job.',
    }),
    status: DesignImportStatusSchema,
    result: t.Optional(ImageToDesignImportJobResultSchema),
    error: t.Optional(ImageToDesignImportErrorSchema),
  },
  { description: 'The status and result of an image-to-design import job.' },
)

export const CreateImageToDesignImportJobResponseSchema = t.Object({
  job: ImageToDesignImportJobSchema,
})

export const GetImageToDesignImportJobResponseSchema = t.Object({
  job: ImageToDesignImportJobSchema,
})

export const FeatureQuotaExceededErrorSchema = t.Intersect(
  [
    ErrorSchema,
    t.Object({
      upsell_url: t.String({
        description: 'URL to redirect users to upgrade their Canva account and reset their quota.',
      }),
    }),
  ],
  { description: 'Feature quota exceeded' },
)

export const OauthErrorSchema = t.Object({
  error: ErrorCodeSchema,
  error_description: t.String({ description: 'A human-readable description of what went wrong.' }),
})

export const ExportQualitySchema = t.UnionEnum(['regular', 'pro'], {
  description: 'Specifies the export quality of the design.',
  default: 'regular',
})

export const ExportPageSizeSchema = t.UnionEnum(['a4', 'a3', 'letter', 'legal'], {
  example: 'a4',
  description:
    'The paper size of the export PDF file. The `size` attribute is only supported for Documents (Canva Docs).',
  default: 'a4',
})

export const PdfExportFormatSchema = t.Object(
  {
    type: t.Literal('pdf'),
    export_quality: t.Optional(ExportQualitySchema),
    size: t.Optional(ExportPageSizeSchema),
    pages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [2, 3, 4],
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      }),
    ),
  },
  { description: 'Export the design as a PDF. Providing a paper size is optional.' },
)

export const JpgExportFormatSchema = t.Object(
  {
    type: t.Literal('jpg'),
    export_quality: t.Optional(ExportQualitySchema),
    quality: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 100,
      example: 80,
      description:
        'For the `jpg` type, the `quality` of the exported JPEG determines how compressed the exported file should be. A _low_ `quality` value will create a file with a smaller file size, but the resulting file will have pixelated artifacts when compared to a file created with a _high_ `quality` value.',
    }),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 40,
        maximum: 25000,
        example: 400,
        description:
          "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 40,
        maximum: 25000,
        example: 400,
        description:
          "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      }),
    ),
    pages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [2, 3, 4],
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      }),
    ),
  },
  {
    description:
      "Export the design as a JPEG. Compression quality must be provided. Height or width (or both)\nmay be specified, otherwise the file will be exported at it's default size.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
  },
)

export const PngExportFormatSchema = t.Object(
  {
    type: t.Literal('png'),
    export_quality: t.Optional(ExportQualitySchema),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 40,
        maximum: 25000,
        example: 400,
        description:
          "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 40,
        maximum: 25000,
        example: 400,
        description:
          "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      }),
    ),
    lossless: t.Optional(
      t.Boolean({
        description:
          'If set to `true` (default), the PNG is exported without compression.\n\nIf set to `false`, the PNG is compressed using a lossy compression algorithm.\n\nAVAILABILITY: Lossy PNG compression is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `false`, the export operation will fail.',
        default: true,
      }),
    ),
    transparent_background: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, the PNG is exported with a transparent background.\n\nAVAILABILITY: This option is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `true`, the export operation will fail.',
        default: false,
      }),
    ),
    as_single_image: t.Optional(
      t.Boolean({
        description:
          'When `true`, multi-page designs are merged into a single image.\nWhen `false` (default), each page is exported as a separate image.',
        default: false,
      }),
    ),
    pages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [2, 3, 4],
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      }),
    ),
  },
  {
    description:
      "Export the design as a PNG. Height or width (or both) may be specified, otherwise\nthe file will be exported at it's default size. You may also specify whether to export the\nfile losslessly, and whether to export a multi-page design as a single image.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
  },
)

export const PptxExportFormatSchema = t.Object(
  {
    type: t.Literal('pptx'),
    pages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [2, 3, 4],
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      }),
    ),
  },
  { description: 'Export the design as a PPTX.' },
)

export const GifExportFormatSchema = t.Object(
  {
    type: t.Literal('gif'),
    export_quality: t.Optional(ExportQualitySchema),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 40,
        maximum: 25000,
        example: 400,
        description:
          "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 40,
        maximum: 25000,
        example: 400,
        description:
          "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      }),
    ),
    pages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [2, 3, 4],
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      }),
    ),
  },
  {
    description:
      "Export the design as a GIF. Height or width (or both) may be specified, otherwise the file\nwill be exported at it's default size. Large designs will be scaled down, and aspect ratio\nwill always be maintained.",
  },
)

export const Mp4ExportQualitySchema = t.UnionEnum(
  [
    'horizontal_480p',
    'horizontal_720p',
    'horizontal_1080p',
    'horizontal_4k',
    'vertical_480p',
    'vertical_720p',
    'vertical_1080p',
    'vertical_4k',
  ],
  {
    description:
      "The resolution of the exported video, as a target number of pixels. The resolution is one of\n`480p`, `720p`, `1080p` or `4k`.\n\nThe exported video always has the same aspect ratio as the design, which matches creating a\ndownload from the Canva editor. The resolution sets how many pixels to target, and the\ndesign's aspect ratio decides how they're split between width and height, so the\n`horizontal` and `vertical` values of a given resolution produce the same output:\n\n- A 2160x3840 portrait design exported as `horizontal_4k` is 2160x3840, not 3840x2160. The\n  orientation in the value's name doesn't rotate or crop the design.\n- A 1000x2000 design exported as `horizontal_720p` is 678x1357, the 1:2 size closest to the\n  921,600 pixels of 1280x720. Aspect ratios that don't match a standard video size aren't\n  rounded to one.\n- A square design exported as `horizontal_4k` or `vertical_4k` is 2880x2880, the square with\n  the same number of pixels as 3840x2160.",
    default: undefined,
  },
)

export const Mp4ExportFormatSchema = t.Object(
  {
    type: t.Literal('mp4'),
    export_quality: t.Optional(ExportQualitySchema),
    quality: Mp4ExportQualitySchema,
    pages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [2, 3, 4],
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      }),
    ),
  },
  {
    description: 'Export the design as an MP4. You must specify the quality of the exported video.',
  },
)

export const HtmlBundleExportFormatSchema = t.Object(
  {
    type: t.Literal('html_bundle'),
    pages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        minItems: 1,
        maxItems: 1,
        example: [1],
        description:
          'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
      }),
    ),
  },
  {
    description:
      'Export the email design as an HTML bundle. An HTML bundle is a zip file that contains an HTML file and the associated assets.',
  },
)

export const HtmlStandaloneExportFormatSchema = t.Object(
  {
    type: t.Literal('html_standalone'),
    pages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        minItems: 1,
        maxItems: 1,
        example: [1],
        description:
          'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
      }),
    ),
  },
  { description: 'Export the email design as a standalone HTML file with hosted assets.' },
)

export const CsvExportFormatSchema = t.Object(
  {
    type: t.Literal('csv'),
    pages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [2, 3, 4],
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      }),
    ),
  },
  {
    description:
      'Export the design as a CSV file. CSV export is only available for designs that contain\ntabular data, such as Canva Sheets.',
  },
)

export const ExportFormatSchema = t.Union(
  [
    PdfExportFormatSchema,
    JpgExportFormatSchema,
    PngExportFormatSchema,
    PptxExportFormatSchema,
    GifExportFormatSchema,
    Mp4ExportFormatSchema,
    HtmlBundleExportFormatSchema,
    HtmlStandaloneExportFormatSchema,
    CsvExportFormatSchema,
  ],
  { description: 'Details about the desired export format.' },
)

export const CreateDesignExportJobRequestSchema = t.Object(
  { design_id: t.String({ description: 'The design ID.' }), format: ExportFormatSchema },
  {
    example: { design_id: 'DAVZr1z5464', format: { type: 'pdf', size: 'a4', pages: [2, 3, 4] } },
    description:
      'Body parameters for starting an export job for a design.\nIt must include a design ID, and one of the supported export formats.',
  },
)

export const DesignExportStatusSchema = t.UnionEnum(['failed', 'in_progress', 'success'], {
  description:
    'The export status of the job. A newly created job will be `in_progress` and will eventually\nbecome `success` or `failed`.',
  default: undefined,
})

export const ExportErrorCodeSchema = t.UnionEnum(
  ['license_required', 'approval_required', 'internal_failure'],
  {
    description: 'If the export failed, this specifies the reason why it failed.',
    default: undefined,
  },
)

export const ExportErrorSchema = t.Object(
  {
    code: ExportErrorCodeSchema,
    message: t.String({ description: 'A human-readable description of what went wrong.' }),
  },
  { description: 'If the export fails, this object provides details about the error.' },
)

export const ExportJobSchema = t.Object(
  {
    id: t.String({
      example: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      description: 'The export job ID.',
    }),
    status: DesignExportStatusSchema,
    urls: t.Optional(
      t.Array(t.String(), {
        example: ['https://export-download.canva.com/...'],
        description:
          'Download URL(s) for the completed export job. These URLs expire after 24 hours.\n\nDepending on the design type and export format, there is a download URL for each page in the design. The list is sorted by page order.',
      }),
    ),
    error: t.Optional(ExportErrorSchema),
  },
  { description: 'The status of the export job.' },
)

export const CreateDesignExportJobResponseSchema = t.Object({ job: ExportJobSchema })

export const PrintPartnerExportDimensionsUnitsSchema = t.UnionEnum(['px', 'in', 'cm', 'mm'], {
  description: 'The units of the dimensions. If no units are specified, pixels are used.',
  default: 'px',
})

export const PrintPartnerExportDimensionsSchema = t.Object(
  {
    width: t.Optional(
      t.Number({
        format: 'double',
        minimum: 1,
        description:
          "The width of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      }),
    ),
    height: t.Optional(
      t.Number({
        format: 'double',
        minimum: 1,
        description:
          "The height of the exported image.  Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      }),
    ),
    units: t.Optional(PrintPartnerExportDimensionsUnitsSchema),
  },
  {
    description:
      'Dimensions of the export in the specified units. The design dimensions must be\nwithin a scale factor of 0.3 and 3 of the requested export dimensions.',
  },
)

export const PrintPartnerPdfExportFormatSchema = t.Object(
  {
    type: t.Literal('pdf'),
    bleed: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 150000,
        description:
          'The size of the bleed that should be added to the design. The units of the bleed must be microns. This should match the bleed value used when creating the design with the [Create print partner design API](https://www.canva.dev/docs/apps/rest-apis/reference/print-partner/create-print-partner-design/). Use 0 for no bleed. If bleed is not specified, a default of 3000 microns is used.',
        default: 3000,
      }),
    ),
    crop_marks: t.Optional(
      t.Boolean({
        description: 'Whether crop marks should be added to the image.',
        default: false,
      }),
    ),
    cmyk: t.Optional(
      t.Boolean({
        description: 'Whether the PDF color space should be converted to CMYK.',
        default: false,
      }),
    ),
    pdfx: t.Optional(
      t.Boolean({
        description:
          'Whether the PDF standard should be updated to PDF/X, a printer friendly\nstandard.',
        default: false,
      }),
    ),
  },
  { description: 'Export the design as a Print-quality PDF.' },
)

export const PrintPartnerJpgExportFormatSchema = t.Object(
  { type: t.Literal('jpg') },
  { description: 'Export the design as a print-quality JPEG.' },
)

export const PrintPartnerPngExportFormatSchema = t.Object(
  { type: t.Literal('png') },
  { description: 'Export the design as a print-quality PNG.' },
)

export const PrintPartnerExportFormatSchema = t.Union(
  [
    PrintPartnerPdfExportFormatSchema,
    PrintPartnerJpgExportFormatSchema,
    PrintPartnerPngExportFormatSchema,
  ],
  { description: 'Details about the desired export format.' },
)

export const CreatePrintPartnerDesignExportJobRequestSchema = t.Object(
  {
    design_id: t.String({ description: 'The design ID.' }),
    dimensions: t.Optional(PrintPartnerExportDimensionsSchema),
    format: PrintPartnerExportFormatSchema,
    pages: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        example: [2, 3, 4],
        description:
          "To specify which pages to export in a multi-page design, provide the page\nnumbers as an array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      }),
    ),
  },
  {
    example: {
      design_id: 'DAVZr1z5464',
      format: { type: 'pdf' },
      pages: [2, 3, 4],
      dimensions: { width: 200, height: 300, units: 'px' },
    },
    description:
      'Body parameters for starting a Print Partner export job for a design.\nIt must include a design ID. Canva Docs are not supported for export.',
  },
)

export const CreatePrintPartnerDesignExportJobResponseSchema = t.Object({ job: ExportJobSchema })

export const GetDesignExportJobResponseSchema = t.Object({ job: ExportJobSchema })

export const ExportHeightSchema = t.Integer({
  format: 'int32',
  minimum: 40,
  maximum: 25000,
  example: 400,
  description:
    "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
})

export const ExportWidthSchema = t.Integer({
  format: 'int32',
  minimum: 40,
  maximum: 25000,
  example: 400,
  description:
    "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
})

export const FolderItemSortBySchema = t.UnionEnum(
  [
    'created_ascending',
    'created_descending',
    'modified_ascending',
    'modified_descending',
    'title_ascending',
    'title_descending',
  ],
  { default: 'modified_descending' },
)

export const FolderItemTypeSchema = t.UnionEnum(['design', 'folder', 'image', 'brand_template'], {
  default: undefined,
})

export const FolderItemPinStatusSchema = t.UnionEnum(['any', 'pinned'], {
  description: 'Filter folder items by their pinned status.',
  default: 'any',
})

export const FolderSchema = t.Object(
  {
    id: t.String({ example: 'FAF2lZtloor', description: 'The folder ID.' }),
    name: t.String({ example: 'My awesome holiday', description: 'The folder name.' }),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1377396000,
      description:
        'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1692928800,
      description:
        'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    }),
    thumbnail: t.Optional(ThumbnailSchema),
  },
  { description: 'The folder object, which contains metadata about the folder.' },
)

export const GetFolderResponseSchema = t.Object(
  { folder: FolderSchema },
  { description: 'The folder ID.' },
)

export const CreateFolderRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 255,
      example: 'My awesome holiday',
      description: 'The name of the folder.',
    }),
    parent_folder_id: t.String({
      minLength: 1,
      maxLength: 50,
      example: 'FAF2lZtloor',
      description:
        "The folder ID of the parent folder. To create a new folder at the top level of a user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.\nTo create it in their Uploads folder, use `uploads`.",
    }),
  },
  { description: 'Body parameters for creating a new folder.' },
)

export const CreateFolderResponseSchema = t.Object(
  { folder: t.Optional(FolderSchema) },
  { description: 'Details about the new folder.' },
)

export const UpdateFolderRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 255,
      example: 'My awesome holiday',
      description: 'The folder name, as shown in the Canva UI.',
    }),
  },
  { description: "Body parameters for updating the folder's details." },
)

export const UpdateFolderResponseSchema = t.Object(
  { folder: t.Optional(FolderSchema) },
  { description: 'Details about the updated folder.' },
)

export const FolderItemSchema = t.Object(
  { type: t.Literal('folder'), folder: FolderSchema },
  { description: 'Details about the folder.' },
)

export const DesignItemSchema = t.Object(
  { type: t.Literal('design'), design: DesignSummarySchema },
  { description: 'Details about the design.' },
)

export const ImageItemSchema = t.Object(
  { type: t.Literal('image'), image: AssetSummarySchema },
  { description: 'Details about the image asset.' },
)

export const BrandTemplateItemSchema = t.Object(
  { type: t.Literal('brand_template'), brand_template: BrandTemplateSummarySchema },
  { description: 'Details about the brand template.' },
)

export const FolderItemSummarySchema = t.Union(
  [FolderItemSchema, DesignItemSchema, ImageItemSchema, BrandTemplateItemSchema],
  { description: 'Details about the folder item.' },
)

export const ListFolderItemsResponseSchema = t.Object(
  {
    items: t.Array(FolderItemSummarySchema, { description: 'An array of items in the folder.' }),
    continuation: t.Optional(
      t.String({
        example: 'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        description:
          'If the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
      }),
    ),
  },
  {
    description:
      'A list of the items in a folder.\nIf the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
  },
)

export const MoveFolderItemRequestSchema = t.Object(
  {
    to_folder_id: t.String({
      minLength: 1,
      maxLength: 50,
      example: 'FAF2lZtloor',
      description:
        "The ID of the folder you want to move the item to (the destination folder).\nIf you want to move the item to the top level of a Canva user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.",
    }),
    item_id: t.String({
      minLength: 1,
      maxLength: 50,
      example: 'Msd59349ff',
      description:
        'The ID of the item you want to move. Currently, video assets are not supported.',
    }),
  },
  { description: 'Body parameters for moving the folder.' },
)

export const FolderSummarySchema = t.Object(
  {
    id: t.String({ example: 'FAF2lZtloor', description: 'The folder ID.' }),
    title: t.Optional(
      t.String({
        example: 'My awesome holiday',
        description:
          'The folder name, as shown in the Canva UI. This property is deprecated, so you should\nuse the `name` property instead.',
        deprecated: true,
      }),
    ),
    name: t.String({
      example: 'My awesome holiday',
      description: 'The folder name, as shown in the Canva UI.',
    }),
    created_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1377396000,
      description:
        'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1692928800,
      description:
        'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
    }),
    url: t.Optional(
      t.String({
        example: 'https://www.canva.com/folder/FAF2lZtloor',
        description: 'The folder URL.',
      }),
    ),
  },
  {
    description:
      'This object contains some folder metadata. You can retrieve additional metadata\nusing the folder ID and the `/v1/folders/{folderId}` endpoint.',
  },
)

export const GroupSchema = t.Object(
  {
    id: t.String({
      example: 'dl9n9SoWoExMsw6Ri1iTg',
      description: 'The ID of the group with permissions to access the design.',
    }),
    display_name: t.Optional(
      t.String({ example: 'Sales team', description: 'The display name of the group.' }),
    ),
    external: t.Boolean({
      description:
        "Is the user making the API call (the authenticated user) and the Canva Group\nfrom different Canva Teams?\n\n- When `true`, the user and the group aren't in the same Canva Team.\n- When `false`, the user and the group are in the same Canva Team.",
    }),
  },
  {
    description:
      "Metadata for the Canva Group, consisting of the Group ID,\ndisplay name, and whether it's an external Canva Group.",
  },
)

export const ImageGenerationAspectRatioSchema = t.UnionEnum(
  [
    'square',
    'landscape',
    'portrait',
    'landscape_3_2',
    'portrait_2_3',
    'portrait_4_5',
    'landscape_4_3',
    'portrait_3_4',
    'landscape_5_4',
    'landscape_2_1',
    'portrait_1_2',
  ],
  {
    description:
      "The aspect ratio of the generated image. Every aspect ratio is supported by every model\nyou can select with `model`, so the choice of model never limits the aspect ratios you\ncan use. The pixel dimensions of the output depend on the model. The job result reports\nthe actual `width` and `height`. If you omit the aspect ratio, Canva chooses one for the\nimage. Don't rely on a specific default: set the aspect ratio when the shape matters.",
    default: undefined,
  },
)

export const ImageGenerationModelSchema = t.UnionEnum(
  ['craft_v1_2k', 'lucid_origin', 'z_image_turbo'],
  {
    description:
      "The model to use for image generation. We recommend omitting this parameter: Canva\nthen selects the best available model for the request and falls back to another\nmodel if one is temporarily unavailable. Set it only if you need a specific model's\noutput. If the requested model can't serve the request, the job fails. Canva never\nuses a different model to serve the request.\n\nThe model strengths below are based on Canva's evaluations. Results vary by\nprompt, so test with your own prompts before pinning a model.",
    default: undefined,
  },
)

export const NoneImageGenerationAssetUploadSchema = t.Object(
  { type: t.Literal('none') },
  { description: "Don't save the generated image. The result contains only its download URL." },
)

export const UploadImageGenerationAssetUploadSchema = t.Object(
  {
    type: t.Literal('upload'),
    asset_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        example: 'Red apple on a wooden table',
        description:
          "A name for the image asset. Canva doesn't localize this value, so provide a name in\nthe user's language. If omitted, Canva generates a name for the asset.",
      }),
    ),
  },
  {
    description:
      "Save the generated image as an image asset in the user's Canva account. The asset appears\nin the user's Uploads, and the generated image in the result includes the `asset`\nalongside its download `url`.",
  },
)

export const ImageGenerationAssetUploadSchema = t.Union(
  [NoneImageGenerationAssetUploadSchema, UploadImageGenerationAssetUploadSchema],
  {
    description:
      "Whether to save the generated image as an image asset in the user's Canva account.\nOmitting `asset_upload` (or using `type: none`) returns only a download URL.\n\nSaving the asset (`type: upload`) requires a user access token.",
  },
)

export const CreateImageGenerationJobRequestSchema = t.Object({
  prompt: t.String({
    minLength: 1,
    maxLength: 10000,
    description: 'A plain-text description of the image to generate.',
  }),
  aspect_ratio: t.Optional(ImageGenerationAspectRatioSchema),
  model: t.Optional(ImageGenerationModelSchema),
  idempotency_key: t.String({
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
    description:
      'A key to make create requests idempotent. Retrying with the same key returns the\noriginal job without creating a duplicate, even if the other request parameters\ndiffer. Keys are held for 24 hours from job creation.',
  }),
  asset_upload: t.Optional(ImageGenerationAssetUploadSchema),
})

export const ImageGenerationJobStatusSchema = t.UnionEnum(['failed', 'in_progress', 'success'], {
  description:
    "The status of the image generation job. A newly created job will be `in_progress` and\nwill eventually become `success` or `failed`. If the status is `success`, the job's\n`result` is present.",
  default: undefined,
})

export const GeneratedImageSchema = t.Object(
  {
    url: t.String({
      description:
        'A download URL for the generated image. The download URL is only valid for 24\nhours.',
    }),
    asset: t.Optional(AssetSummarySchema),
    width: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1024,
      description: 'The width of the generated image in pixels.',
    }),
    height: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1024,
      description: 'The height of the generated image in pixels.',
    }),
  },
  { description: 'A generated image.' },
)

export const ImageGenerationJobResultSchema = t.Object(
  { image: GeneratedImageSchema },
  { description: 'Result of the image generation job. Only present if job status is `success`.' },
)

export const ImageGenerationErrorCodeSchema = t.UnionEnum(
  ['unsafe_input', 'timeout', 'model_not_available', 'model_retired', 'internal_error'],
  {
    description: 'Error code indicating what went wrong with the image generation.',
    default: undefined,
  },
)

export const ImageGenerationErrorSchema = t.Object(
  {
    code: ImageGenerationErrorCodeSchema,
    message: t.String({ description: 'A human-readable description of what went wrong.' }),
  },
  {
    description:
      'If the image generation job fails, this object provides details about the error. Only present if status is `failed`.',
  },
)

export const ImageGenerationJobSchema = t.Object(
  {
    id: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$', description: 'The image generation job ID.' }),
    status: ImageGenerationJobStatusSchema,
    result: t.Optional(ImageGenerationJobResultSchema),
    error: t.Optional(ImageGenerationErrorSchema),
  },
  {
    description:
      "Details about the image generation job. If the job status is `success`, the job's\n`result` is present.",
  },
)

export const ImageGenerationModelExpirySchema = t.Object(
  {
    model: ImageGenerationModelSchema,
    expires_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1798761600,
      description:
        'When the model stops being available, as a Unix timestamp (in seconds since the Unix\nEpoch).',
    }),
  },
  {
    description:
      "Notice that the `model` requested is scheduled for retirement. Only present when the\nrequest pins a model that has an expiry time. From the expiry time, new jobs that pin the\nmodel fail with the `model_retired` error code and don't include this notice. Canva doesn't\nguarantee a minimum notice period, so handle this notice as soon as it appears: switch to a\ndifferent model, or omit `model` to let Canva select one.",
  },
)

export const CreateImageGenerationJobResponseSchema = t.Object({
  job: ImageGenerationJobSchema,
  model_expiry: t.Optional(ImageGenerationModelExpirySchema),
})

export const GetImageGenerationJobResponseSchema = t.Object({ job: ImageGenerationJobSchema })

export const BackgroundRemovalImageTransformationSchema = t.Object(
  {
    type: t.Literal('background_removal', {
      example: 'background_removal',
      description:
        'The type of transformation to apply. Currently, the only supported value is\n`background_removal`.',
    }),
  },
  {
    description:
      'Removes the background from an image, keeping the foreground subject. The resulting\nimage has a transparent background. This transformation takes no parameters.\n\nThe output image is limited to a maximum of 25 megapixels. If the source image is\nlarger, the output image is scaled down to stay within this limit.\n\nRequires the user to have the `background_removal` capability. To check this before\ncreating a job, use the\n[Get user capabilities API](https://www.canva.dev/docs/apps/rest-apis/reference/users/get-user-capabilities/).',
  },
)

export const ImageTransformationTypeSchema = BackgroundRemovalImageTransformationSchema

export const CreateImageTransformationJobRequestSchema = t.Object({
  asset_id: t.String({
    pattern: '^[a-zA-Z0-9_-]{1,50}$',
    example: 'Msd59349ff',
    description:
      "The ID of the source asset to transform. The asset must be an image asset;\nreferencing any other asset type (such as a video) fails with an\n`unsupported_content_type` error.\n\nThe asset must also have finished uploading. An asset that is still uploading has no\nimage to transform yet and fails with an `asset_not_ready` error. If you've just\ncreated the asset, poll its upload job — for example with the\n[Get asset upload job](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-asset-upload-job/)\nendpoint — until it returns a `success` status before starting a transformation.",
  }),
  name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      example: 'My Awesome Upload with the background removed',
      description:
        "A name for the new image asset that the job produces. Canva doesn't localize this\nvalue, so provide a name in the user's language. When omitted, the new asset inherits\nthe name of the source asset.",
    }),
  ),
  transformations: t.Array(ImageTransformationTypeSchema, {
    minItems: 1,
    maxItems: 20,
    description:
      "The transformations to apply, in order. Must contain at least one transformation.\nEach transformation is stacked on the result of the previous one. The job's result\nis a single new image asset with all of the transformations applied; intermediate\nresults are not returned.",
  }),
  idempotency_key: t.Optional(
    t.String({
      format: 'uuid',
      example: '550e8400-e29b-41d4-a716-446655440000',
      description:
        "A key that makes the request idempotent. If you retry a request with the same key,\nthe API returns the original job instead of starting a new transformation, even if\nthe other request parameters differ. Canva keeps each key for 24 hours after the job\nis created. If you don't specify a key, each request starts a new job.",
    }),
  ),
})

export const ImageTransformationJobStatusSchema = t.UnionEnum(
  ['failed', 'in_progress', 'success'],
  {
    description:
      "The status of the image transformation job. A newly created job will be `in_progress`\nand will eventually become `success` or `failed`. A job may also complete\nimmediately, returning `success` or `failed` from job creation. If the status is\n`success`, the job's `result` is present.",
    default: undefined,
  },
)

export const ImageTransformationJobResultSchema = t.Object(
  {
    asset: AssetSchema,
    url: t.Optional(
      t.String({
        example: 'https://media-private.canva.com/Vczz9/zF9vzVtdADc/1/p.png?<query-string>',
        description:
          "A URL for retrieving the transformed image at full resolution.\nThis URL is temporary and includes a query string that's required for retrieving the\nimage. To get a new URL, call the\n[Get image transformation job](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/)\nAPI again.\n\nOnly present if the user is allowed to access the transformed image at full\nresolution. For example, it's omitted if the source asset contains premium content\nthat the user doesn't have a license for.",
      }),
    ),
  },
  {
    description:
      'Result of the image transformation job. Only present if the job status is `success`.',
  },
)

export const ImageTransformationErrorCodeSchema = t.UnionEnum(
  ['no_foreground_found', 'quota_exceeded', 'internal_error'],
  {
    description: 'Error code indicating what went wrong with the image transformation.',
    default: undefined,
  },
)

export const ImageTransformationErrorSchema = t.Object(
  {
    code: ImageTransformationErrorCodeSchema,
    message: t.String({ description: 'A human-readable description of what went wrong.' }),
  },
  {
    description:
      'If the image transformation job fails, this object provides details about the error.\nOnly present if the job status is `failed`.',
  },
)

export const ImageTransformationJobSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_-]{1,50}$',
        description:
          'The image transformation job ID. Only present if the job status is `in_progress`.\nA job that completes immediately returns its `result` or `error` directly and has\nno ID to poll.',
      }),
    ),
    status: ImageTransformationJobStatusSchema,
    result: t.Optional(ImageTransformationJobResultSchema),
    error: t.Optional(ImageTransformationErrorSchema),
  },
  {
    description:
      "Details about the image transformation job. If the job status is `success`, the job's\n`result` is present.",
  },
)

export const CreateImageTransformationJobResponseSchema = t.Object({
  job: ImageTransformationJobSchema,
})

export const GetImageTransformationJobResponseSchema = t.Object({
  job: ImageTransformationJobSchema,
})

export const JsonWebKeySetSchema = t.Object({
  keys: t.Array(JsonWebKeySchema, {
    description: 'An array of JSON Web Key values. The order of keys has no meaning.',
  }),
})

export const DesignMergeSourceForInsertPagesOperationSchema = t.Object(
  {
    type: t.Literal('design', {
      example: 'design',
      description: 'The type of source to insert pages from.',
    }),
    design_id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'DAFVztcvd9z',
      description: 'The ID of the source design.',
    }),
    page_numbers: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
        minItems: 1,
        example: [1, 2],
        description:
          'One-based page numbers to insert from the source design. If omitted, all pages from the design are inserted.',
      }),
    ),
  },
  { description: 'A design source from which pages are inserted.' },
)

export const MergeSourceForInsertPagesOperationSchema =
  DesignMergeSourceForInsertPagesOperationSchema

export const InsertPagesDesignMergeOperationSchema = t.Object(
  {
    type: t.Literal('insert_pages', {
      example: 'insert_pages',
      description: 'The type of merge operation.',
    }),
    source: MergeSourceForInsertPagesOperationSchema,
    after_page_number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 2,
        description:
          'Insert after this one-based page number in the evolving target layout. Use 0 to insert at the beginning, and the default is inserting at the end (append).\n',
      }),
    ),
  },
  { description: 'Inserts pages from a source design into the target design.' },
)

export const MovePagesDesignMergeOperationSchema = t.Object(
  {
    type: t.Literal('move_pages', {
      example: 'move_pages',
      description: 'The type of merge operation.',
    }),
    from_page_numbers: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
      minItems: 1,
      example: [1, 3],
      description:
        'One-based number of the pages to move (evaluated at the time this operation runs). Pages are moved in order.',
    }),
    to_after_page_number: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 2,
      description:
        'Destination position: insert the moved pages after this one-based page number. Use 0 to move to the beginning.\n',
    }),
  },
  { description: 'Moves pages within the target design to a new position.' },
)

export const DeletePagesDesignMergeOperationSchema = t.Object(
  {
    type: t.Literal('delete_pages', {
      example: 'delete_pages',
      description: 'The type of merge operation.',
    }),
    page_numbers: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), {
      minItems: 1,
      example: [2, 4],
      description:
        'One-based numbers of the pages to delete (evaluated at the time this operation runs). Pages are deleted in reverse order to maintain page numbers.',
    }),
  },
  { description: 'Deletes pages from the target design.' },
)

export const DesignMergeOperationSchema = t.Union([
  InsertPagesDesignMergeOperationSchema,
  MovePagesDesignMergeOperationSchema,
  DeletePagesDesignMergeOperationSchema,
])

export const NewDesignCreateDesignMergeJobRequestSchema = t.Object(
  {
    type: t.Literal('create_new_design', {
      example: 'create_new_design',
      description: 'The type of merge job to create.',
    }),
    operations: t.Array(DesignMergeOperationSchema, {
      minItems: 1,
      maxItems: 500,
      description: 'For this job type, only insert operations are supported.',
    }),
    title: t.String({
      minLength: 1,
      maxLength: 255,
      example: 'My merged design',
      description: 'Title for the new design.',
    }),
  },
  { description: 'Creates a new design by inserting pages from other designs.' },
)

export const ModifyDesignCreateDesignMergeJobRequestSchema = t.Object(
  {
    type: t.Literal('modify_existing_design', {
      example: 'modify_existing_design',
      description: 'The type of merge job to create.',
    }),
    design_id: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'DAFVztcvd9z',
      description: 'The ID of the design to modify.',
    }),
    operations: t.Array(DesignMergeOperationSchema, {
      minItems: 1,
      maxItems: 500,
      description: 'Supports insert, move, and delete operations.',
    }),
    title: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        example: 'My updated design',
        description: 'Optional new title for the design.',
      }),
    ),
  },
  { description: 'Modifies an existing design by inserting, moving, or deleting pages.' },
)

export const CreateDesignMergeJobRequestSchema = t.Union([
  NewDesignCreateDesignMergeJobRequestSchema,
  ModifyDesignCreateDesignMergeJobRequestSchema,
])

export const DesignMergeJobStatusSchema = t.UnionEnum(['in_progress', 'success', 'failed'], {
  default: undefined,
})

export const DesignMergeJobResultSchema = t.Object({ design: DesignSummarySchema })

export const DesignMergeErrorCodeSchema = t.UnionEnum(
  ['thumbnail_generation_error', 'merge_error', 'create_design_error', 'modify_design_error'],
  { default: undefined },
)

export const DesignMergeErrorSchema = t.Object(
  {
    code: DesignMergeErrorCodeSchema,
    message: t.String({
      example: 'The merge job failed due to an internal error.',
      description: 'A human-readable description of what went wrong.',
    }),
  },
  { description: 'If the merge job fails, this object provides details about the error.' },
)

export const DesignMergeJobSchema = t.Object(
  {
    id: t.String({ example: 'a7by3wd-abc123', description: 'The ID of the design merge job.' }),
    status: DesignMergeJobStatusSchema,
    result: t.Optional(DesignMergeJobResultSchema),
    error: t.Optional(DesignMergeErrorSchema),
  },
  { description: 'The details of a design merge job.' },
)

export const CreateDesignMergeJobResponseSchema = t.Object({ job: DesignMergeJobSchema })

export const GetDesignMergeJobResponseSchema = t.Object({ job: DesignMergeJobSchema })

export const ExchangeAuthCodeRequestSchema = t.Object({
  grant_type: t.Literal('authorization_code', {
    example: 'authorization_code',
    description: 'For exchanging an authorization code for an access token.',
  }),
  code_verifier: t.String({
    example: 'i541qdcfkb4htnork0w92lnu43en99ls5a48ittv6udqgiflqon8vusojojakbq4',
    description:
      'The `code_verifier` value that you generated when creating the user authorization URL.',
  }),
  code: t.String({
    example:
      'kp8nnroja7qnx00.opyc1p76rcbyflsxbycjqfp3ub8vzsvltpzwafy9q5l45dn5fxzhe7i7a6mg1i2t8jpsa6sebdeumkzzhicskabgevrxsssec4dvjwfvhq4gs3ugghguar0voiqpfb7axsapiojoter8v3w2s5s3st84jpv2l06h667iw241xngy9c8=vu1tnjp7sz',
    description: 'The authorization code you received after the user authorized the app.',
  }),
  client_id: t.Optional(
    t.String({
      example: 'OC-FAB12-AbCdEf',
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
    }),
  ),
  client_secret: t.Optional(
    t.String({
      example: 'cnvcaAbcdefg12345_hijklm6789',
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
    }),
  ),
  redirect_uri: t.Optional(
    t.String({
      example: 'https://example.com/process-auth',
      description:
        'Only required if a redirect URL was supplied when you [created the user authorization URL](https://www.canva.dev/docs/apps/rest-apis/authentication/#create-the-authorization-url).\n\nMust be one of those already specified by the client. If not supplied, the first redirect_uri defined for the client will be used by default.\n',
    }),
  ),
})

export const ExchangeRefreshTokenRequestSchema = t.Object({
  grant_type: t.Literal('refresh_token', {
    example: 'refresh_token',
    description: 'For generating an access token using a refresh token.',
  }),
  client_id: t.Optional(
    t.String({
      example: 'OC-FAB12-AbCdEf',
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
    }),
  ),
  client_secret: t.Optional(
    t.String({
      example: 'cnvcaAbcdefg12345_hijklm6789',
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
    }),
  ),
  refresh_token: t.String({
    example:
      'JABix5nolsk9k8n2r0f8nq1gw4zjo40ht6sb4i573wgdzmkwdmiy6muh897hp0bxyab276wtgqkvtob2mg9aidt5d6rcltcbcgs101',
    description:
      'The refresh token to be exchanged. You can copy this value from the successful response received when generating an access token.',
  }),
  scope: t.Optional(
    t.String({
      example: 'design:meta:read',
      description:
        'Optional scope value when refreshing an access token. Separate multiple [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) with a single space between each scope.\n\nThe requested scope cannot include any permissions not already granted, so this parameter allows you to limit the scope when refreshing a token. If omitted, the scope for the token remains unchanged.\n',
    }),
  ),
})

export const ExchangeClientCredentialsRequestSchema = t.Object({
  grant_type: t.Literal('client_credentials', {
    example: 'client_credentials',
    description:
      "For generating an access token using your app's client credentials. Only service apps can use this grant type.",
  }),
  client_id: t.Optional(
    t.String({
      example: 'OC-FAB12-AbCdEf',
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
    }),
  ),
  client_secret: t.Optional(
    t.String({
      example: 'cnvcaAbcdefg12345_hijklm6789',
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
    }),
  ),
  scope: t.Optional(
    t.String({
      example: 'service:design:meta:read',
      description:
        'Optional scope value when generating an access token using client credentials. Separate multiple [scopes for service apps](https://www.canva.dev/docs/apps/rest-apis/scopes/#scopes-for-service-apps) with a single space between each scope.\n\nThe requested scopes must be enabled for your app in the Developer Portal. If omitted, the token is granted all the scopes that are enabled for your app.\n',
    }),
  ),
})

export const ExchangeAccessTokenRequestSchema = t.Union([
  ExchangeAuthCodeRequestSchema,
  ExchangeRefreshTokenRequestSchema,
  ExchangeClientCredentialsRequestSchema,
])

export const ExchangeAccessTokenResponseSchema = t.Object(
  {
    access_token: t.String({
      example:
        'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
      description:
        'The bearer access token to use to authenticate to Canva REST API endpoints. If requested using `authorization_code` or `refresh_token`, this allows you to act on behalf of a user. If requested using `client_credentials`, this allows your service app to act on its own behalf.',
    }),
    refresh_token: t.String({
      example:
        'JABix5nolsk9k8n2r0f8nq1gw4zjo40ht6sb4i573wgdzmkwdmiy6muh897hp0bxyab276wtgqkvtob2mg9aidt5d6rcltcbcgs101',
      description:
        "The token that you can use to refresh the access token.\n\nThis is only returned when the access token was requested using `authorization_code` or `refresh_token`. Access tokens requested using `client_credentials` don't have a refresh token, so service apps generate a new access token instead.\n",
    }),
    token_type: t.String({
      example: 'Bearer',
      description: 'The token type returned. This is always `Bearer`.',
    }),
    expires_in: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 14400,
      description: 'The expiry time (in seconds) for the access token.',
    }),
    scope: t.Optional(
      t.String({
        example: 'asset:read design:meta:read design:permission:read folder:read',
        description:
          'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
      }),
    ),
  },
  { description: 'Exchange auth token to access token.' },
)

export const IntrospectTokenRequestSchema = t.Object({
  token: t.String({
    example:
      'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
    description: 'The token to introspect.',
  }),
  client_id: t.Optional(
    t.String({
      example: 'OC-FAB12-AbCdEf',
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
    }),
  ),
  client_secret: t.Optional(
    t.String({
      example: 'cnvcaAbcdefg12345_hijklm6789',
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
    }),
  ),
})

export const IntrospectTokenResponseSchema = t.Object(
  {
    active: t.Boolean({
      example: true,
      description:
        'Whether the access token is active.\n\nIf `true`, the access token is valid and active. If `false`, the access token is invalid.\n',
    }),
    scope: t.Optional(
      t.String({
        example: 'asset:read design:meta:read design:permission:read folder:read',
        description:
          'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
      }),
    ),
    client: t.Optional(
      t.String({
        example: 'OC-FAB12-AbCdEf',
        description: 'The ID of the client that requested the token.',
      }),
    ),
    exp: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1712216144,
        description:
          'The expiration time of the token, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
      }),
    ),
    iat: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1712201744,
        description:
          'When the token was issued, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
      }),
    ),
    nbf: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1712201744,
        description:
          'The "not before" time of the token, which specifies the time before which the access token most not be accepted, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
      }),
    ),
    jti: t.Optional(
      t.String({
        example: 'AbC1d-efgHIJKLMN2oPqrS',
        description: 'A unique ID for the access token.',
      }),
    ),
    sub: t.Optional(
      t.String({
        example: 'oBCdEF1Gh2i3jkLmno-pq',
        description:
          'The subject of the claim. This is the ID of the Canva user that the access token acts on behalf of.\n\nThis is an obfuscated value, so a single user has a unique ID for each app. If the same user authorizes another app, their ID in that other app is different.\n',
      }),
    ),
  },
  { description: 'Introspection result of access or refresh tokens' },
)

export const RevokeTokensRequestSchema = t.Object(
  {
    token: t.String({
      example:
        'agALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
      description: 'The token to revoke.',
    }),
    client_id: t.Optional(
      t.String({
        example: 'OC-FAB12-AbCdEf',
        description:
          "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      }),
    ),
    client_secret: t.Optional(
      t.String({
        example: 'cnvcaAbcdefg12345_hijklm6789',
        description:
          "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      }),
    ),
  },
  { description: 'Supply an access token or refresh token to have its lineage revoked.' },
)

export const RevokeTokensResponseSchema = t.Object(
  {},
  { description: 'The response on a successful token revocation.' },
)

export const ScopeResponseSchema = t.String({
  example: 'asset:read design:meta:read design:permission:read folder:read',
  description:
    'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
})

export const ClientIdSchema = t.String({
  example: 'OC-FAB12-AbCdEf',
  description:
    "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
})

export const ClientSecretSchema = t.String({
  example: 'cnvcaAbcdefg12345_hijklm6789',
  description:
    "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
})

export const UserInfoResponseSchema = t.Object(
  {
    sub: t.String({ description: 'Identifier for the End-User at the Issuer.' }),
    name: t.Optional(
      t.String({
        description:
          "End-User's full name in displayable form including all name parts, possibly including\ntitles and suffixes, ordered according to the End-User's locale and preferences.",
      }),
    ),
    given_name: t.Optional(
      t.String({
        description:
          'Given name(s) or first name(s) of the End-User. Note that in some cultures, people can\nhave multiple given names; all can be present, with the names being separated by space\ncharacters.',
      }),
    ),
    family_name: t.Optional(
      t.String({
        description:
          'Surname(s) or last name(s) of the End-User. Note that in some cultures, people can have\nmultiple family names or no family name; all can be present, with the names being\nseparated by space characters.',
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        description:
          "End-User's preferred e-mail address. Its value MUST conform to the RFC 5322 [RFC5322]\naddr-spec syntax. The RP MUST NOT rely upon this value being unique, as discussed in\nSection 5.7.",
      }),
    ),
    email_verified: t.Optional(
      t.Boolean({
        description:
          "True if the End-User's e-mail address has been verified; otherwise false. When this\nClaim Value is true, this means that the OP took affirmative steps to ensure that this\ne-mail address was controlled by the End-User at the time the verification was\nperformed. The means by which an e-mail address is verified is context specific,\nand dependent upon the trust framework or contractual agreements within which the\nparties are operating.",
      }),
    ),
  },
  {
    example: {
      sub: 'UAAAAAAAAA',
      name: 'Alice Person',
      given_name: 'Alice',
      family_name: 'Person',
      email: 'alice.person@example.com',
      email_verified: true,
    },
  },
)

export const IntervalSchema = t.UnionEnum(['day', 'week', 'month', 'year', 'never'], {
  description:
    "The interval at which the usage resets. 'never' means lifetime quota that never resets.",
  default: undefined,
})

export const FeatureIdSchema = t.String({
  pattern: '^[a-z0-9-]+\\.[a-z0-9-]+$',
  example: 'ingredient-generation.generate-image',
  description:
    'Unique identification string for the feature. Need to be in `{application-id}.{feature-name}` pattern',
})

export const FeatureQuotaLimitSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 2147483647,
  description:
    'The quota limit set by the caller for this feature. This limit is used to determine if usage exceeds the customer-defined threshold.\nIf not provided, we assume the usage is unlimited.\n',
})

export const CreateDesignResizeJobRequestSchema = t.Object(
  { design_id: t.String({ description: 'The design ID.' }), design_type: DesignTypeInputSchema },
  {
    description:
      'Body parameters for starting a resize job for a design.\nIt must include a design ID, and one of the supported design type.',
  },
)

export const DesignResizeStatusSchema = t.UnionEnum(['in_progress', 'success', 'failed'], {
  example: 'success',
  description: 'Status of the design resize job.',
  default: undefined,
})

export const TrialInformationSchema = t.Object(
  {
    uses_remaining: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 0,
      description: 'The number of uses remaining in the free trial.',
    }),
    upgrade_url: t.String({
      example: 'https://www.canva.com/?tailoringUpsellDialog=GENERIC_C4W',
      description: 'The URL for a user to upgrade their Canva account.',
    }),
  },
  {
    description:
      "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for non-qualifying users. Non-qualifying users have a limited number of\nresize uses. Once the trial is exhausted, users must upgrade to a Canva plan with premium\nfeatures (such as Canva Pro) to continue using the Resize API.",
  },
)

export const DesignResizeJobResultSchema = t.Object(
  { design: DesignSummarySchema, trial_information: t.Optional(TrialInformationSchema) },
  {
    description:
      "Design has been created and saved to user's root\n([projects](https://www.canva.com/help/find-designs-and-folders/)) folder.",
  },
)

export const DesignResizeErrorCodeSchema = t.UnionEnum(
  [
    'thumbnail_generation_error',
    'design_resize_error',
    'create_design_error',
    'trial_quota_exceeded',
  ],
  { default: undefined },
)

export const DesignResizeErrorSchema = t.Object(
  {
    code: DesignResizeErrorCodeSchema,
    message: t.String({ description: 'A human-readable description of what went wrong.' }),
  },
  { description: 'If the design resize job fails, this object provides details about the error.' },
)

export const DesignResizeJobSchema = t.Object(
  {
    id: t.String({
      example: 'bbd8dfcd-ead1-4871-81d5-962bfec82274',
      description: 'The design resize job ID.',
    }),
    status: DesignResizeStatusSchema,
    result: t.Optional(DesignResizeJobResultSchema),
    error: t.Optional(DesignResizeErrorSchema),
  },
  { description: 'Details about the design resize job.' },
)

export const CreateDesignResizeJobResponseSchema = t.Object({ job: DesignResizeJobSchema })

export const GetDesignResizeJobResponseSchema = t.Object({ job: DesignResizeJobSchema })

export const TeamSchema = t.Object(
  {
    id: t.String({ example: 'Oi2RJILTrKk0KRhRUZozX', description: 'The ID of the Canva Team.' }),
    display_name: t.String({
      example: 'Acme Corporation',
      description: 'The name of the Canva Team as shown in the Canva UI.',
    }),
    external: t.Boolean({
      description:
        "Is the user making the API call (the authenticated user) from the Canva Team shown?\n\n- When `true`, the user isn't in the Canva Team shown.\n- When `false`, the user is in the Canva Team shown.",
    }),
  },
  {
    description:
      "Metadata for the Canva Team, consisting of the Team ID,\ndisplay name, and whether it's an external Canva Team.",
  },
)

export const UserProfileSchema = t.Object(
  {
    display_name: t.Optional(
      t.String({
        example: 'Jane Doe',
        description: 'The name of the user as shown in the Canva UI.',
      }),
    ),
  },
  { description: 'Profile for the user, consisting of the display name and other attributes.' },
)

export const UsersMeResponseSchema = t.Object({ team_user: TeamUserSummarySchema })

export const UserProfileResponseSchema = t.Object({ profile: UserProfileSchema })

export const GetUserCapabilitiesResponseSchema = t.Object({
  capabilities: t.Optional(t.Array(CapabilitySchema)),
})

export const ShareActionSchema = t.Object(
  {
    message: t.String({
      example: 'Check this out!',
      description:
        'The optional message users can include when sharing something with another\nuser using the Canva UI.',
    }),
  },
  { description: 'Metadata about the share event.' },
)

export const ShareDesignNotificationContentSchema = t.Object(
  {
    type: t.Literal('share_design', { example: 'share_design' }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    share_url: t.String({
      example: 'https://www.canva.com/api/action?token=zWiz3GqRaWVkolwSgfBa9sKbsKgfHAoxv_mjs-mlX2M',
      description:
        'A URL that the user who receives the notification can use to access the shared design.',
    }),
    share: t.Optional(ShareActionSchema),
  },
  { description: 'The notification content for when someone shares a design.' },
)

export const ShareFolderNotificationContentSchema = t.Object(
  {
    type: t.Literal('share_folder', { example: 'share_folder' }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    folder: FolderSummarySchema,
    share: t.Optional(ShareActionSchema),
  },
  { description: 'The notification content for when someone shares a folder.' },
)

export const CommentNotificationContentSchema = t.Object(
  {
    type: t.Literal('comment', { example: 'comment' }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    comment_url: t.Optional(
      t.String({
        example:
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        description:
          'A URL to the design, focused on the new comment.\n\nThe `comment_url` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
        deprecated: true,
      }),
    ),
    comment: t.Optional(CommentEventDeprecatedSchema),
    comment_event: t.Optional(CommentEventSchema),
  },
  { description: 'The notification content for when someone comments on a design.' },
)

export const DesignAccessRequestedNotificationContentSchema = t.Object(
  {
    type: t.Literal('design_access_requested', { example: 'design_access_requested' }),
    triggering_user: TeamUserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    grant_access_url: t.String({
      example: 'https://www.canva.com/api/action?token=OosRN8M_eO2-QbLpUmP5JCwTMSXWfadtQYWuj9WKzoE',
      description:
        'A URL, which is scoped only to the user that can grant the requested access to the\ndesign, that approves the requested access.',
    }),
  },
  { description: 'The notification content for when someone requests access to a design.' },
)

export const ApprovalRequestActionSchema = t.Object(
  {
    message: t.Optional(
      t.String({
        example: 'LGTM!',
        description: 'The message included by the user when requesting a design approval.',
      }),
    ),
  },
  { description: 'Metadata about the design approval request.' },
)

export const DesignApprovalRequestedNotificationContentSchema = t.Object(
  {
    type: t.Literal('design_approval_requested', { example: 'design_approval_requested' }),
    triggering_user: UserSchema,
    initial_requesting_user: TeamUserSchema,
    receiving_team_user: TeamUserSchema,
    requested_groups: t.Array(GroupSchema),
    design: DesignSummarySchema,
    approve_url: t.String({
      example: 'https://canva.com/api/action?token=HZb0lLHaEhNkT1qQrAwoe0-8SqyXUgJ4vnHGvN2rLZ0',
      description:
        'A URL, which is scoped only to the user requested to review the design, that links to\nthe design with the approval UI opened.',
    }),
    approval_request: ApprovalRequestActionSchema,
  },
  {
    description:
      'The notification content for when someone requests a user to\n[approve a design](https://www.canva.com/help/get-approval/).',
  },
)

export const ApprovalResponseActionSchema = t.Object(
  {
    approved: t.Boolean({
      description:
        'Whether the design was approved. When `true`, the reviewer has approved\nthe design.',
    }),
    ready_to_publish: t.Optional(
      t.Boolean({
        description:
          'Whether the design is ready to publish. When `true`, the design has been approved\nby all reviewers and can be published.',
      }),
    ),
    message: t.Optional(
      t.String({
        description: 'The message included by a user responding to a design approval request.',
      }),
    ),
  },
  { description: 'Metadata about the design approval response.' },
)

export const DesignApprovalResponseNotificationContentSchema = t.Object(
  {
    type: t.Literal('design_approval_response', { example: 'design_approval_response' }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    initial_requesting_user: TeamUserSchema,
    responding_groups: t.Array(GroupSchema),
    design: DesignSummarySchema,
    approval_response: ApprovalResponseActionSchema,
  },
  { description: 'The notification content for when someone approves a design or gives feedback.' },
)

export const DesignApprovalReviewerInvalidatedNotificationContentSchema = t.Object(
  {
    type: t.Literal('design_approval_reviewer_invalidated', {
      example: 'design_approval_reviewer_invalidated',
    }),
    receiving_team_user: TeamUserSummarySchema,
    design: DesignSummarySchema,
  },
  { description: 'The notification content for when a reviewer in a design is invalidated.' },
)

export const DesignMentionNotificationContentSchema = t.Object(
  {
    type: t.Literal('design_mention', { example: 'design_mention' }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
  },
  {
    description:
      'The notification content for when someone mentions a user in a design.\n\nThe link to the design in this notification is valid for 30 days, and can only be opened by\nthe recipient of the notification.',
  },
)

export const TeamInviteNotificationContentSchema = t.Object(
  {
    type: t.Literal('team_invite', { example: 'team_invite' }),
    triggering_user: UserSchema,
    receiving_user: UserSchema,
    inviting_team: TeamSchema,
  },
  {
    description:
      'The notification content for when someone is invited to a\n[Canva team](https://www.canva.com/help/about-canva-for-teams/).',
  },
)

export const FolderAccessRequestedNotificationContentSchema = t.Object(
  {
    type: t.Literal('folder_access_requested', { example: 'folder_access_requested' }),
    triggering_user: TeamUserSchema,
    receiving_team_user: TeamUserSchema,
    folder: FolderSummarySchema,
  },
  { description: 'The notification content for when someone requests access to a folder.' },
)

export const SuggestionNotificationContentSchema = t.Object(
  {
    type: t.Literal('suggestion'),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    suggestion_event_type: SuggestionEventTypeSchema,
  },
  {
    description:
      'The notification content when someone does one of the following actions:\n\n - Suggests edits to a design.\n - Applies or rejects a suggestion.\n - Replies to a suggestion.\n - Mentions a user in a reply to a suggestion.',
  },
)

export const NotificationContentSchema = t.Union(
  [
    ShareDesignNotificationContentSchema,
    ShareFolderNotificationContentSchema,
    CommentNotificationContentSchema,
    DesignAccessRequestedNotificationContentSchema,
    DesignApprovalRequestedNotificationContentSchema,
    DesignApprovalResponseNotificationContentSchema,
    DesignApprovalReviewerInvalidatedNotificationContentSchema,
    DesignMentionNotificationContentSchema,
    TeamInviteNotificationContentSchema,
    FolderAccessRequestedNotificationContentSchema,
    SuggestionNotificationContentSchema,
  ],
  { description: 'The notification content object, which contains metadata about the event.' },
)

export const NotificationSchema = t.Object({
  id: t.String({ example: 'eb595730', description: 'The unique identifier for the notification.' }),
  created_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1377396000,
    description:
      'When the notification was created, as a UNIX timestamp (in seconds\nsince the UNIX epoch).',
  }),
  content: NotificationContentSchema,
})
