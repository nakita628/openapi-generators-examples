import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CreditQuotaUsageSummarySchema = z
  .object({
    used_percentage: z
      .int32()
      .min(0)
      .max(100)
      .meta({
        description:
          "The percentage of the caller's credit quota that has been consumed in the current\nbilling interval, from 0 to 100.",
      })
      .exactOptional(),
    resets_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Unix timestamp (seconds from the Unix epoch) of when the credit quota resets for\nthe caller.',
      })
      .exactOptional(),
    using_bonus_credits: z
      .boolean()
      .meta({
        description:
          'Whether the caller is currently consuming bonus credits (credits beyond their base\nplan allocation).',
      })
      .exactOptional(),
  })
  .meta({ description: "A summary of the caller's credit quota usage at the time of the request." })

export type CreditQuotaUsageSummary = z.infer<typeof CreditQuotaUsageSummarySchema>

export const CreditQuotaSuccessInfoSchema = z
  .intersection(
    CreditQuotaUsageSummarySchema,
    z.object({
      usage_review_link: z
        .string()
        .meta({
          description:
            'A URL to the Canva credit usage dashboard where the caller can review their\ncurrent credit consumption. Not present if unavailable.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Credit quota usage information returned on a successful generation request.',
  })

export type CreditQuotaSuccessInfo = z.infer<typeof CreditQuotaSuccessInfoSchema>

export const CreditQuotaErrorInfoSchema = z
  .intersection(
    CreditQuotaUsageSummarySchema,
    z.object({
      upgrade_url: z
        .string()
        .meta({
          description:
            "URL built from the user's current plan and eligibility for an AI pass. Not present\nif no upgrade path is available (e.g. already on highest plan or ineligible for AI pass).",
        })
        .exactOptional(),
      cooldown_ends_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Unix timestamp (seconds from the Unix epoch) of when the cooldown period ends. Only\nset when `code` is `credit_quota_cooldown`. Not present for `credit_quota_exceeded`\nerrors.',
        })
        .exactOptional(),
      is_admin: z
        .boolean()
        .meta({
          description:
            'Whether the caller is a team admin. Allows clients to tailor error messaging\n(e.g. "contact your admin" vs "upgrade your plan").',
        }),
      generation_pending: z
        .boolean()
        .meta({
          description:
            'True if another generation is currently in flight and consuming quota. Only\nmeaningful for paid users with cooldown enabled. Not present for free users where this\ncannot be determined.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Credit quota information returned when a request is rejected due to quota exhaustion\nor a cooldown period.',
  })

export type CreditQuotaErrorInfo = z.infer<typeof CreditQuotaErrorInfoSchema>

export const ErrorCodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'A short string indicating what failed. This field can be used to handle errors programmatically.\n',
  })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorSchema = z.object({
  code: ErrorCodeSchema,
  message: z.string().meta({ description: 'A human-readable description of what went wrong.' }),
})

export type Error = z.infer<typeof ErrorSchema>

export const CreditQuotaErrorSchema = z
  .intersection(
    ErrorSchema,
    z.object({
      quota_usage: CreditQuotaErrorInfoSchema.meta({
        description:
          'Credit quota usage at the time of the error. Not present if quota data is unavailable.',
      }).exactOptional(),
    }),
  )
  .meta({
    description:
      'Returned when a request is rejected because the caller has exceeded their credit quota\nor is in a cooldown period after heavy usage.',
  })

export type CreditQuotaError = z.infer<typeof CreditQuotaErrorSchema>

export const GetDesignAnalyticsResponseSchema = z
  .object({
    average_view_duration_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The average view duration in seconds.', examples: [42] })
      .exactOptional(),
    total_view_duration_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total view duration in seconds.', examples: [5040] })
      .exactOptional(),
    unique_view_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of unique viewers.', examples: [87] }),
    total_view_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of views.', examples: [120] }),
  })
  .meta({ description: 'Aggregated analytics metrics for a design.' })

export type GetDesignAnalyticsResponse = z.infer<typeof GetDesignAnalyticsResponseSchema>

export const TeamUserSchema = z
  .object({
    user_id: z
      .string()
      .meta({ description: 'The ID of the user.', examples: ['auDAbliZ2rQNNOsUl5OLu'] })
      .exactOptional(),
    team_id: z
      .string()
      .meta({
        description: "The ID of the user's Canva Team.",
        examples: ['Oi2RJILTrKk0KRhRUZozX'],
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The name of the user as shown in the Canva UI.',
        examples: ['Jane Doe'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata for the user, consisting of the User ID, Team ID, and display name.',
  })

export type TeamUser = z.infer<typeof TeamUserSchema>

export const DesignAnalyticsViewerTypeSchema = z
  .enum(['editor', 'commenter', 'viewer'])
  .meta({ description: 'How the viewer accessed the design.' })

export type DesignAnalyticsViewerType = z.infer<typeof DesignAnalyticsViewerTypeSchema>

export const DesignAnalyticsViewerVisibilitySchema = z
  .enum(['shown', 'anonymous', 'opt_out', 'another_team', 'deleted'])
  .meta({ description: 'How this viewer should be presented to the caller.' })

export type DesignAnalyticsViewerVisibility = z.infer<typeof DesignAnalyticsViewerVisibilitySchema>

export const DesignAnalyticsViewerFormFactorSchema = z
  .enum(['small', 'large'])
  .meta({ description: 'The device form factor used to view the design.' })

export type DesignAnalyticsViewerFormFactor = z.infer<typeof DesignAnalyticsViewerFormFactorSchema>

export const ViewerSchema = z
  .object({
    viewer_id: z
      .string()
      .meta({
        description:
          'An opaque identifier for the viewer. Use this value when filtering page view results by viewer.',
        examples: ['b2d44753-f996-46ff-8f01-d4143911550f'],
      }),
    user: TeamUserSchema.meta({
      description:
        'The user details of the viewer. This is omitted for viewers whose identity is not visible.',
    }).exactOptional(),
    last_viewed_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the viewer most recently opened the design, as a Unix timestamp (in seconds since the Unix Epoch).',
        examples: [1748044800],
      }),
    viewer_type: DesignAnalyticsViewerTypeSchema,
    visibility: DesignAnalyticsViewerVisibilitySchema,
    total_view_duration_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total time this viewer has spent viewing the design, in seconds.',
        examples: [312],
      })
      .exactOptional(),
    first_viewed_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the viewer first viewed the design, as a Unix timestamp (in seconds since the Unix Epoch).',
        examples: [1745452800],
      })
      .exactOptional(),
    pages_viewed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The number of pages this viewer viewed for more than one second.',
        examples: [8],
      })
      .exactOptional(),
    form_factor: DesignAnalyticsViewerFormFactorSchema.exactOptional(),
    device_operating_system: z
      .string()
      .meta({
        description: "The simplified operating system name for the viewer's device.",
        examples: ['macOS'],
      })
      .exactOptional(),
    city_country: z
      .string()
      .meta({
        description:
          'The viewer location as city and country. This is only returned for anonymous viewers.',
        examples: ['Sydney, Australia'],
      })
      .exactOptional(),
    total_view_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of times this viewer opened the design.', examples: [14] })
      .exactOptional(),
  })
  .meta({ description: 'A viewer and their engagement metrics for the design.' })

export type Viewer = z.infer<typeof ViewerSchema>

export const GetDesignAnalyticsViewersResponseSchema = z
  .object({
    items: z.array(ViewerSchema).meta({ description: 'The list of viewers.' }),
    continuation: z
      .string()
      .meta({
        description:
          'If the success response contains a continuation token, there are more viewers you can list. You can use this token as a query parameter and retrieve more viewers from the list, for example `/v1/designs/{designId}/analytics/viewers?continuation={continuation}`.\n\nTo retrieve all viewers, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Successful response from a `getDesignAnalyticsViewers` request.' })

export type GetDesignAnalyticsViewersResponse = z.infer<
  typeof GetDesignAnalyticsViewersResponseSchema
>

export const ViewsAtTimeSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of views in this bucket.', examples: [15] }),
    bucket_start_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When this time bucket starts, as a Unix timestamp (in seconds since the Unix Epoch).',
        examples: [1745452800],
      }),
  })
  .meta({ description: 'A single time bucket of view counts.' })

export type ViewsAtTime = z.infer<typeof ViewsAtTimeSchema>

export const GetDesignAnalyticsViewsOverTimeResponseSchema = z
  .object({
    items: z.array(ViewsAtTimeSchema).meta({ description: 'The list of time buckets.' }),
    continuation: z
      .string()
      .meta({
        description:
          'If the success response contains a continuation token, there are more time buckets you can list. You can use this token as a query parameter and retrieve more time buckets from the list, for example `/v1/designs/{designId}/analytics/views-over-time?continuation={continuation}`.\n\nTo retrieve all time buckets, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Successful response from a `getDesignAnalyticsViewsOverTime` request.' })

export type GetDesignAnalyticsViewsOverTimeResponse = z.infer<
  typeof GetDesignAnalyticsViewsOverTimeResponseSchema
>

export const PageViewFilterByViewerSchema = z.object({
  type: z.literal('by_viewer').meta({ examples: ['by_viewer'] }),
  link_id: z
    .string()
    .meta({
      description:
        'Filters to viewer traffic from a specific trackable link. Omit this field to target viewer traffic that did not come from a trackable link.',
      examples: ['hddb98a3716'],
    })
    .exactOptional(),
  viewer_id: z
    .string()
    .meta({
      description: 'The viewer ID to filter by.',
      examples: ['b2d44753-f996-46ff-8f01-d4143911550f'],
    }),
})

export type PageViewFilterByViewer = z.infer<typeof PageViewFilterByViewerSchema>

export const PageViewFilterForEditorSchema = z.object({
  type: z.literal('for_editor').meta({ examples: ['for_editor'] }),
})

export type PageViewFilterForEditor = z.infer<typeof PageViewFilterForEditorSchema>

export const PageViewFilterByLinkSchema = z.object({
  type: z.literal('by_link').meta({ examples: ['by_link'] }),
  link_id: z
    .string()
    .meta({ description: 'The trackable link ID to filter by.', examples: ['hddb98a3716'] }),
})

export type PageViewFilterByLink = z.infer<typeof PageViewFilterByLinkSchema>

export const PageViewFilterSchema = z
  .xor([
    z.intersection(PageViewFilterByViewerSchema, z.object({ type: z.literal('by_viewer') })),
    z.intersection(PageViewFilterForEditorSchema, z.object({ type: z.literal('for_editor') })),
    z.intersection(PageViewFilterByLinkSchema, z.object({ type: z.literal('by_link') })),
  ])
  .meta({ description: 'A filter for page view data.' })

export type PageViewFilter = z.infer<typeof PageViewFilterSchema>

export const GetDesignAnalyticsPageViewsRequestSchema = z
  .object({
    page_ids: z
      .array(z.string().meta({ examples: ['PBBKfZml7MRHRQVw'] }))
      .min(1)
      .max(100)
      .meta({
        description: 'The design page IDs to retrieve view duration data for.',
        examples: [['PBBKfZml7MRHRQVw', 'PBBKfZml7Mghjsdg']],
      }),
    limit: z
      .int32()
      .min(1)
      .max(100)
      .default(50)
      .meta({
        description: 'The maximum number of page results to return per page.',
        examples: [50],
      })
      .exactOptional(),
    continuation: z
      .string()
      .meta({
        description:
          'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      })
      .exactOptional(),
    filter: PageViewFilterSchema.exactOptional(),
  })
  .meta({ description: 'Filters and pagination controls for page-level analytics.' })

export type GetDesignAnalyticsPageViewsRequest = z.infer<
  typeof GetDesignAnalyticsPageViewsRequestSchema
>

export const PageViewDurationSchema = z
  .object({
    page_id: z
      .string()
      .meta({
        description: 'The page ID. This is omitted for design types that do not support page IDs.',
        examples: ['PBBKfZml7MRHRQVw'],
      })
      .exactOptional(),
    total_view_duration_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total time spent viewing this page, in seconds.',
        examples: [1860],
      }),
    average_duration_seconds: z
      .number()
      .meta({
        description:
          'The average time spent viewing this page, in seconds. This is omitted for `by_viewer` filters.',
        examples: [21.5],
      })
      .exactOptional(),
    unique_view_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of unique viewers for this page. This is omitted for `by_viewer` filters.',
        examples: [87],
      })
      .exactOptional(),
  })
  .meta({ description: 'View duration metrics for a single page.' })

export type PageViewDuration = z.infer<typeof PageViewDurationSchema>

export const GetDesignAnalyticsPageViewsResponseSchema = z
  .object({
    items: z
      .array(PageViewDurationSchema)
      .meta({ description: 'The list of page view durations.' }),
    continuation: z
      .string()
      .meta({
        description:
          'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Successful response from a `getDesignAnalyticsPageViews` request.' })

export type GetDesignAnalyticsPageViewsResponse = z.infer<
  typeof GetDesignAnalyticsPageViewsResponseSchema
>

export const TrackableLinkSchema = z
  .object({
    link_id: z
      .string()
      .meta({ description: 'The ID of the trackable link.', examples: ['hddb98a3716'] }),
    name: z
      .string()
      .meta({
        description: 'The user-visible name of the trackable link.',
        examples: ['Newsletter link'],
      })
      .exactOptional(),
    total_view_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of views for this link.', examples: [64] })
      .exactOptional(),
    unique_view_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of unique viewers for this link.', examples: [41] })
      .exactOptional(),
    total_view_duration_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total time this link has been viewed, in seconds.',
        examples: [2580],
      })
      .exactOptional(),
    average_view_duration_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The average time this link has been viewed, in seconds.',
        examples: [40],
      })
      .exactOptional(),
    last_viewed_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When this link was most recently viewed, as a Unix timestamp (in seconds since the Unix Epoch).',
        examples: [1748044800],
      })
      .exactOptional(),
  })
  .meta({ description: 'Metrics for a trackable link.' })

export type TrackableLink = z.infer<typeof TrackableLinkSchema>

export const GetDesignAnalyticsLinksResponseSchema = z
  .object({
    items: z.array(TrackableLinkSchema).meta({ description: 'The list of trackable links.' }),
    continuation: z
      .string()
      .meta({
        description:
          'If the success response contains a continuation token, there are more links you can list. You can use this token as a query parameter and retrieve more links from the list, for example `/v1/designs/{designId}/analytics/links?continuation={continuation}`.\n\nTo retrieve all links, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Successful response from a `getDesignAnalyticsLinks` request.' })

export type GetDesignAnalyticsLinksResponse = z.infer<typeof GetDesignAnalyticsLinksResponseSchema>

export const JsonWebKeySchema = z
  .object({
    alg: z
      .string()
      .meta({
        description:
          'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
      })
      .exactOptional(),
    kid: z
      .string()
      .meta({
        description:
          'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover. When "kid" values are used within a JWK Set,\ndifferent keys within the JWK Set SHOULD use distinct "kid" values.\nThe "kid" value is a case-sensitive string.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
      }),
    kty: z
      .string()
      .meta({
        description:
          'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". The "kty" value is a\ncase-sensitive string. At the moment, only "RSA" is supported.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
      }),
    n: z
      .string()
      .meta({
        description:
          'The "n" (modulus) parameter contains the modulus value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
      }),
    e: z
      .string()
      .meta({
        description:
          'The "e" (exponent) parameter contains the exponent value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
      }),
    use: z
      .string()
      .meta({
        description:
          'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Standard Json Web Key specification following https://www.rfc-editor.org/rfc/rfc7517 and\nhttps://www.rfc-editor.org/rfc/rfc7518.html.',
  })

export type JsonWebKey = z.infer<typeof JsonWebKeySchema>

export const GetAppJwksResponseSchema = z.object({
  keys: z
    .array(JsonWebKeySchema)
    .meta({
      description:
        'The value of the "keys" parameter is an array of JWK values. The order of keys has no\nmeaning.',
    }),
})

export type GetAppJwksResponse = z.infer<typeof GetAppJwksResponseSchema>

export const CreateUrlAssetUploadJobRequestSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ description: 'A name for the asset.', examples: ['My Awesome Asset'] }),
  url: z
    .string()
    .min(8)
    .max(2048)
    .meta({
      description:
        'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
      examples: ['https://example.com/my_asset_to_upload.jpg'],
    }),
})

export type CreateUrlAssetUploadJobRequest = z.infer<typeof CreateUrlAssetUploadJobRequestSchema>

export const AssetUploadStatusSchema = z
  .enum(['failed', 'in_progress', 'success'])
  .meta({ description: 'Status of the asset upload job.', examples: ['success'] })

export type AssetUploadStatus = z.infer<typeof AssetUploadStatusSchema>

export const AssetUploadErrorCodeSchema = z
  .enum(['file_too_big', 'import_failed', 'fetch_failed'])
  .meta({
    description:
      'A short string indicating why the upload failed. This field can be used to handle errors\nprogrammatically.',
    examples: ['file_too_big'],
  })

export type AssetUploadErrorCode = z.infer<typeof AssetUploadErrorCodeSchema>

export const AssetUploadErrorSchema = z
  .object({
    code: AssetUploadErrorCodeSchema,
    message: z
      .string()
      .meta({
        description: 'A human-readable description of what went wrong.',
        examples: ['Failed to import because the file is too big.'],
      }),
  })
  .meta({ description: 'If the upload fails, this object provides details about the error.' })

export type AssetUploadError = z.infer<typeof AssetUploadErrorSchema>

export const AssetTypeSchema = z
  .enum(['image', 'video'])
  .meta({ description: 'Type of an asset.', examples: ['image'] })

export type AssetType = z.infer<typeof AssetTypeSchema>

export const ImportStatusStateSchema = z
  .enum(['failed', 'in_progress', 'success'])
  .meta({
    description: 'State of the import job for an uploaded asset.',
    examples: ['success'],
    deprecated: true,
  })

export type ImportStatusState = z.infer<typeof ImportStatusStateSchema>

export const ImportErrorCodeSchema = z
  .enum(['file_too_big', 'import_failed'])
  .meta({
    description:
      'A short string indicating why the upload failed. This field can be used to handle errors programmatically.\n',
    deprecated: true,
  })

export type ImportErrorCode = z.infer<typeof ImportErrorCodeSchema>

export const ImportErrorSchema = z
  .object({
    code: ImportErrorCodeSchema,
    message: z.string().meta({ description: 'A human-readable description of what went wrong.' }),
  })
  .meta({
    description: 'If the import fails, this object provides details about the error.',
    deprecated: true,
  })

export type ImportError = z.infer<typeof ImportErrorSchema>

export const ImportStatusSchema = z
  .object({ state: ImportStatusStateSchema, error: ImportErrorSchema.exactOptional() })
  .meta({ description: 'The import status of the asset.', deprecated: true })

export type ImportStatus = z.infer<typeof ImportStatusSchema>

export const TeamUserSummarySchema = z
  .object({
    user_id: z
      .string()
      .meta({ description: 'The ID of the user.', examples: ['auDAbliZ2rQNNOsUl5OLu'] }),
    team_id: z
      .string()
      .meta({
        description: "The ID of the user's Canva Team.",
        examples: ['Oi2RJILTrKk0KRhRUZozX'],
      }),
  })
  .meta({ description: 'Metadata for the user, consisting of the User ID and Team ID.' })

export type TeamUserSummary = z.infer<typeof TeamUserSummarySchema>

export const ThumbnailSchema = z
  .object({
    width: z
      .int32()
      .meta({ description: 'The width of the thumbnail image in pixels.', examples: [595] }),
    height: z
      .int32()
      .meta({ description: 'The height of the thumbnail image in pixels.', examples: [335] }),
    url: z
      .string()
      .meta({
        description:
          "A URL for retrieving the thumbnail image.\nThis URL expires after 15 minutes. This URL includes a query string\nthat's required for retrieving the thumbnail.",
        examples: [
          'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
        ],
      }),
  })
  .meta({ description: 'A thumbnail image representing the object.' })

export type Thumbnail = z.infer<typeof ThumbnailSchema>

export const ImageMetadataSchema = z.object({
  type: z.literal('image'),
  width: z
    .int32()
    .meta({ description: 'The width of the image in pixels.', examples: [1920] })
    .exactOptional(),
  height: z
    .int32()
    .meta({ description: 'The height of the image in pixels.', examples: [1080] })
    .exactOptional(),
  smart_tags: z
    .array(z.string().max(50))
    .meta({
      description: 'AI-generated tags for the image.',
      examples: [['landscape', 'sunset', 'mountains', 'nature']],
    })
    .exactOptional(),
})

export type ImageMetadata = z.infer<typeof ImageMetadataSchema>

export const VideoMetadataSchema = z.object({
  type: z.literal('video'),
  width: z.int32().meta({ description: 'The width of the video in pixels.', examples: [1920] }),
  height: z.int32().meta({ description: 'The height of the video in pixels.', examples: [1080] }),
  duration: z
    .int32()
    .meta({ description: 'The duration of the video in seconds.', examples: [60] })
    .exactOptional(),
})

export type VideoMetadata = z.infer<typeof VideoMetadataSchema>

export const AssetMetadataSchema = z
  .xor([
    z.intersection(ImageMetadataSchema, z.object({ type: z.literal('image') })),
    z.intersection(VideoMetadataSchema, z.object({ type: z.literal('video') })),
  ])
  .meta({ description: 'Type-specific metadata for the asset.' })

export type AssetMetadata = z.infer<typeof AssetMetadataSchema>

export const AssetSchema = z
  .object({
    type: AssetTypeSchema,
    id: z.string().meta({ description: 'The ID of the asset.', examples: ['Msd59349ff'] }),
    name: z
      .string()
      .meta({ description: 'The name of the asset.', examples: ['My Awesome Upload'] }),
    tags: z
      .array(z.string())
      .meta({
        description:
          'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
        examples: [['image', 'holiday', 'best day ever']],
      }),
    import_status: ImportStatusSchema.exactOptional(),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
        examples: [1377396000],
      }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
        examples: [1692928800],
      }),
    owner: TeamUserSummarySchema,
    thumbnail: ThumbnailSchema.exactOptional(),
    metadata: AssetMetadataSchema.exactOptional(),
  })
  .meta({ description: 'The asset object, which contains metadata about the asset.' })

export type Asset = z.infer<typeof AssetSchema>

export const AssetUploadJobSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID of the asset upload job.',
        examples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'],
      }),
    status: AssetUploadStatusSchema,
    error: AssetUploadErrorSchema.exactOptional(),
    asset: AssetSchema.exactOptional(),
  })
  .meta({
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
  })

export type AssetUploadJob = z.infer<typeof AssetUploadJobSchema>

export const CreateUrlAssetUploadJobResponseSchema = z.object({ job: AssetUploadJobSchema })

export type CreateUrlAssetUploadJobResponse = z.infer<typeof CreateUrlAssetUploadJobResponseSchema>

export const GetUrlAssetUploadJobResponseSchema = z.object({ job: AssetUploadJobSchema })

export type GetUrlAssetUploadJobResponse = z.infer<typeof GetUrlAssetUploadJobResponseSchema>

export const GetAssetResponseSchema = z.object({ asset: AssetSchema })

export type GetAssetResponse = z.infer<typeof GetAssetResponseSchema>

export const UpdateAssetRequestSchema = z.object({
  name: z
    .string()
    .max(50)
    .meta({
      description:
        'The name of the asset. This is shown in the Canva UI.\nWhen this field is undefined or empty, nothing is updated.',
      examples: ['My Awesome Upload'],
    })
    .exactOptional(),
  tags: z
    .array(z.string().max(50))
    .max(50)
    .meta({
      description:
        'The replacement tags for the asset.\nWhen this field is undefined, nothing is updated.',
      examples: [['image', 'holiday', 'best day ever']],
    })
    .exactOptional(),
})

export type UpdateAssetRequest = z.infer<typeof UpdateAssetRequestSchema>

export const UpdateAssetResponseSchema = z.object({ asset: AssetSchema })

export type UpdateAssetResponse = z.infer<typeof UpdateAssetResponseSchema>

export const AssetSummarySchema = z
  .object({
    type: AssetTypeSchema,
    id: z.string().meta({ description: 'The ID of the asset.', examples: ['Msd59349ff'] }),
    name: z
      .string()
      .meta({ description: 'The name of the asset.', examples: ['My Awesome Upload'] }),
    tags: z
      .array(z.string())
      .meta({
        description:
          'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
        examples: [['image', 'holiday', 'best day ever']],
      }),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
        examples: [1377396000],
      }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
        examples: [1692928800],
      }),
    thumbnail: ThumbnailSchema.exactOptional(),
  })
  .meta({ description: 'An object representing an asset with associated metadata.' })

export type AssetSummary = z.infer<typeof AssetSummarySchema>

export const CreateAssetUploadJobResponseSchema = z.object({ job: AssetUploadJobSchema })

export type CreateAssetUploadJobResponse = z.infer<typeof CreateAssetUploadJobResponseSchema>

export const GetAssetUploadJobResponseSchema = z.object({ job: AssetUploadJobSchema })

export type GetAssetUploadJobResponse = z.infer<typeof GetAssetUploadJobResponseSchema>

export const AssetUploadMetadataSchema = z
  .object({
    name_base64: z
      .string()
      .min(1)
      .meta({
        description:
          'The asset\'s name, encoded in Base64.\n\nThe maximum length of an asset name in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows names containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Upload 🚀" Base64 encoded\nis `TXkgQXdlc29tZSBVcGxvYWQg8J+agA==`.',
        examples: ['TXkgQXdlc29tZSBVcGxvYWQg8J+agA=='],
      }),
  })
  .meta({ description: 'Metadata for the asset being uploaded.' })

export type AssetUploadMetadata = z.infer<typeof AssetUploadMetadataSchema>

export const DatasetImageValueSchema = z
  .object({
    type: z.literal('image'),
    asset_id: z
      .string()
      .meta({
        description: '`asset_id` of the image to insert into the template element.',
        examples: ['Msd59349ff'],
      }),
  })
  .meta({ description: 'If the data field is an image field.' })

export type DatasetImageValue = z.infer<typeof DatasetImageValueSchema>

export const DatasetVideoValueSchema = z
  .object({
    type: z.literal('video'),
    asset_id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({
        description: '`asset_id` of the video to insert into the template element.',
        examples: ['VAHCkrNUANI'],
      }),
  })
  .meta({ description: 'If autofilling a video into an image data field.' })

export type DatasetVideoValue = z.infer<typeof DatasetVideoValueSchema>

export const DatasetTextValueSchema = z
  .object({
    type: z.literal('text'),
    text: z
      .string()
      .meta({
        description: 'Text to insert into the template element.',
        examples: ['It was like this when I got here!'],
      }),
  })
  .meta({ description: 'If the data field is a text field.' })

export type DatasetTextValue = z.infer<typeof DatasetTextValueSchema>

export const ColumnDataTypeSchema = z
  .enum(['string', 'number', 'date', 'boolean', 'media', 'variant'])
  .meta({ description: 'Expected data type for cells in this column.' })

export type ColumnDataType = z.infer<typeof ColumnDataTypeSchema>

export const ColumnConfigSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name for the column, displayed as header text.' })
      .exactOptional(),
    type: ColumnDataTypeSchema,
  })
  .meta({ description: 'Configuration for a data table column.' })

export type ColumnConfig = z.infer<typeof ColumnConfigSchema>

export const StringDataTableCellSchema = z
  .object({ type: z.literal('string'), value: z.string().max(10000).exactOptional() })
  .meta({ description: 'A string tabular data cell.' })

export type StringDataTableCell = z.infer<typeof StringDataTableCellSchema>

export const NumberCellMetadataSchema = z
  .object({
    formatting: z
      .string()
      .meta({
        description:
          'Formatting pattern using Office Open XML Format.\n\nThese patterns control how numbers are displayed to users, including currency symbols,\ndecimal places, and separators.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Formatting metadata for number cells.' })

export type NumberCellMetadata = z.infer<typeof NumberCellMetadataSchema>

export const NumberDataTableCellSchema = z
  .object({
    type: z.literal('number'),
    value: z.number().exactOptional(),
    metadata: NumberCellMetadataSchema.exactOptional(),
  })
  .meta({ description: 'A number tabular data cell.' })

export type NumberDataTableCell = z.infer<typeof NumberDataTableCellSchema>

export const BooleanDataTableCellSchema = z
  .object({ type: z.literal('boolean'), value: z.boolean().exactOptional() })
  .meta({ description: 'A boolean tabular data cell.' })

export type BooleanDataTableCell = z.infer<typeof BooleanDataTableCellSchema>

export const DateDataTableCellSchema = z
  .object({
    type: z.literal('date'),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
    description:
      'A date tabular data cell.\n\nSpecified as a Unix timestamp (in seconds since the Unix Epoch).',
  })

export type DateDataTableCell = z.infer<typeof DateDataTableCellSchema>

export const DataTableImageMimeTypeSchema = z
  .enum(['image/jpeg', 'image/heic', 'image/png', 'image/svg+xml', 'image/webp', 'image/tiff'])
  .meta({ description: "The MIME type of an image file that's supported by Canva's backend." })

export type DataTableImageMimeType = z.infer<typeof DataTableImageMimeTypeSchema>

export const DataTableAiDisclosureSchema = z
  .enum(['app_generated', 'none'])
  .meta({ description: 'A disclosure identifying if the app generated this media asset using AI.' })

export type DataTableAiDisclosure = z.infer<typeof DataTableAiDisclosureSchema>

export const DataTableImageUploadSchema = z
  .object({
    type: z.literal('image_upload'),
    url: z
      .string()
      .meta({
        description:
          'The URL of the image file to upload.\nThis can be an external URL or a data URL.',
      }),
    thumbnail_url: z
      .string()
      .meta({
        description:
          'The URL of a thumbnail image to display while the image is queued for upload.\nThis can be an external URL or a data URL.',
      }),
    mime_type: DataTableImageMimeTypeSchema,
    width: z.int32().meta({ description: 'The width of the image in pixels.' }).exactOptional(),
    height: z.int32().meta({ description: 'The height of the image in pixels.' }).exactOptional(),
    ai_disclosure: DataTableAiDisclosureSchema,
  })
  .meta({ description: 'Options for uploading an image asset.' })

export type DataTableImageUpload = z.infer<typeof DataTableImageUploadSchema>

export const DataTableVideoMimeTypeSchema = z
  .enum([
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
  ])
  .meta({ description: "The MIME type of a video file that's supported by Canva's backend." })

export type DataTableVideoMimeType = z.infer<typeof DataTableVideoMimeTypeSchema>

export const DataTableVideoUploadSchema = z
  .object({
    type: z.literal('video_upload'),
    url: z.string().meta({ description: 'The URL of the video file to upload.' }),
    thumbnail_image_url: z
      .string()
      .meta({
        description:
          "The URL of a thumbnail image to use as a fallback if thumbnailVideoUrl isn't provided.\nThis can be an external URL or a data URL.",
      }),
    thumbnail_video_url: z
      .string()
      .meta({
        description:
          'The URL of a thumbnail video to display while the video is queued for upload.',
      })
      .exactOptional(),
    mime_type: DataTableVideoMimeTypeSchema,
    width: z.int32().meta({ description: 'The width of the video in pixels.' }).exactOptional(),
    height: z.int32().meta({ description: 'The height of the video in pixels.' }).exactOptional(),
    ai_disclosure: DataTableAiDisclosureSchema,
  })
  .meta({ description: 'Options for uploading a video asset.' })

export type DataTableVideoUpload = z.infer<typeof DataTableVideoUploadSchema>

export const DataTableMediaSchema = z.xor([
  z.intersection(DataTableImageUploadSchema, z.object({ type: z.literal('image_upload') })),
  z.intersection(DataTableVideoUploadSchema, z.object({ type: z.literal('video_upload') })),
])

export type DataTableMedia = z.infer<typeof DataTableMediaSchema>

export const MediaCollectionDataTableCellSchema = z
  .object({
    type: z.literal('media'),
    value: z
      .array(DataTableMediaSchema)
      .max(20)
      .meta({
        description: 'Media collection values.\n\nProvide an empty array for an empty cell.',
      }),
  })
  .meta({ description: 'Cell containing a media collection.' })

export type MediaCollectionDataTableCell = z.infer<typeof MediaCollectionDataTableCellSchema>

export const DataTableCellSchema = z
  .xor([
    z.intersection(StringDataTableCellSchema, z.object({ type: z.literal('string') })),
    z.intersection(NumberDataTableCellSchema, z.object({ type: z.literal('number') })),
    z.intersection(BooleanDataTableCellSchema, z.object({ type: z.literal('boolean') })),
    z.intersection(DateDataTableCellSchema, z.object({ type: z.literal('date') })),
    z.intersection(MediaCollectionDataTableCellSchema, z.object({ type: z.literal('media') })),
  ])
  .meta({ description: 'A single tabular data cell.' })

export type DataTableCell = z.infer<typeof DataTableCellSchema>

export const DataTableRowSchema = z
  .object({
    cells: z
      .array(DataTableCellSchema)
      .meta({
        description: 'Cells of data in row.\n\nAll rows must have the same number of cells.',
      }),
  })
  .meta({ description: 'A single row of tabular data.' })

export type DataTableRow = z.infer<typeof DataTableRowSchema>

export const DataTableSchema = z
  .object({
    column_configs: z
      .array(ColumnConfigSchema)
      .meta({ description: 'Column definitions with names and data types.' })
      .exactOptional(),
    rows: z.array(DataTableRowSchema).meta({ description: 'Rows of data.' }),
  })
  .meta({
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
  })

export type DataTable = z.infer<typeof DataTableSchema>

export const DatasetChartValueSchema = z
  .object({ type: z.literal('chart'), chart_data: DataTableSchema })
  .meta({
    description:
      'If the data field is a chart.\n\nNote the following behavior:\n- If `column_configs` is not provided, the first row is assumed to contain column headers where applicable.\n- Chart autofill supports a maximum of 100 rows and 20 columns.\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for chart autofill and will result in an error response.',
  })

export type DatasetChartValue = z.infer<typeof DatasetChartValueSchema>

export const DatasetSheetValueSchema = z
  .object({ type: z.literal('sheet'), sheet_data: DataTableSchema })
  .meta({
    description:
      'If the data field is a sheet element.\n\nNote the following behavior:\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for sheet autofill and will result in an error response.',
  })

export type DatasetSheetValue = z.infer<typeof DatasetSheetValueSchema>

export const DatasetValueSchema = z
  .xor([
    z.intersection(DatasetImageValueSchema, z.object({ type: z.literal('image') })),
    z.intersection(DatasetVideoValueSchema, z.object({ type: z.literal('video') })),
    z.intersection(DatasetTextValueSchema, z.object({ type: z.literal('text') })),
    z.intersection(DatasetChartValueSchema, z.object({ type: z.literal('chart') })),
    z.intersection(DatasetSheetValueSchema, z.object({ type: z.literal('sheet') })),
  ])
  .meta({ description: 'The data field to autofill.' })

export type DatasetValue = z.infer<typeof DatasetValueSchema>

export const CreateFromBrandTemplateAutofillJobRequestSchema = z
  .object({
    type: z
      .literal('create_from_brand_template')
      .meta({
        description:
          "For backward compatibility, if `type` isn't specified in the request, the request type is assumed to be `create_from_brand_template`.",
      }),
    brand_template_id: z
      .string()
      .meta({ description: 'ID of the input brand template.', examples: ['DAFVztcvd9z'] }),
    title: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description:
          'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the brand template.',
        examples: ['My autofilled design'],
      })
      .exactOptional(),
    data: z.record(z.string(), DatasetValueSchema).meta({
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
  })
  .meta({ description: 'Create a new autofilled design from a brand template.' })

export type CreateFromBrandTemplateAutofillJobRequest = z.infer<
  typeof CreateFromBrandTemplateAutofillJobRequestSchema
>

export const CreateFromDesignAutofillJobRequestSchema = z
  .object({
    type: z.literal('create_from_design'),
    design_id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({
        description: 'ID of the design to use as the autofill source.',
        examples: ['DAFVztcvd9z'],
      }),
    title: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description:
          'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the source design.',
        examples: ['My autofilled design'],
      })
      .exactOptional(),
    data: z.record(z.string(), DatasetValueSchema).meta({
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
  })
  .meta({
    description:
      'Create a new autofilled design from an existing design that contains autofill data fields.',
  })

export type CreateFromDesignAutofillJobRequest = z.infer<
  typeof CreateFromDesignAutofillJobRequestSchema
>

export const UpdateDesignAutofillJobRequestSchema = z
  .object({
    type: z.literal('update_design'),
    design_id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({ description: 'ID of the design to autofill in place.', examples: ['DAFVztcvd9z'] }),
    data: z.record(z.string(), DatasetValueSchema).meta({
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
  })
  .meta({ description: 'Autofill an existing design in place with the provided data.' })

export type UpdateDesignAutofillJobRequest = z.infer<typeof UpdateDesignAutofillJobRequestSchema>

export const CreateDesignAutofillJobRequestSchema = z
  .xor([
    z.intersection(
      CreateFromBrandTemplateAutofillJobRequestSchema,
      z.object({ type: z.literal('create_from_brand_template') }),
    ),
    z.intersection(
      CreateFromDesignAutofillJobRequestSchema,
      z.object({ type: z.literal('create_from_design') }),
    ),
    z.intersection(
      UpdateDesignAutofillJobRequestSchema,
      z.object({ type: z.literal('update_design') }),
    ),
  ])
  .meta({
    description:
      "Body parameters for creating a new autofill job. Use the `type` discriminator to choose\nthe autofill mode:\n\n- Use `create_from_brand_template` to create a new design from a brand template.\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type is assumed to be `create_from_brand_template`.",
  })

export type CreateDesignAutofillJobRequest = z.infer<typeof CreateDesignAutofillJobRequestSchema>

export const DesignAutofillStatusSchema = z
  .enum(['in_progress', 'success', 'failed'])
  .meta({ description: 'Status of the design autofill job.', examples: ['success'] })

export type DesignAutofillStatus = z.infer<typeof DesignAutofillStatusSchema>

export const DesignLinksSchema = z
  .object({
    edit_url: z
      .string()
      .meta({
        description:
          'A temporary editing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.',
        examples: [
          'https://www.canva.com/api/design/eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwiZXhwaXJ5IjoxNzQyMDk5NDAzMDc5fQ..GKLx2hrJa3wSSDKQ.hk3HA59qJyxehR-ejzt2DThBW0cbRdMBz7Fb5uCpwD-4o485pCf4kcXt_ypUYX0qMHVeZ131YvfwGPIhbk-C245D8c12IIJSDbZUZTS7WiCOJZQ.sNz3mPSQxsETBvl_-upMYA/edit',
        ],
      }),
    view_url: z
      .string()
      .meta({
        description:
          'A temporary viewing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.\n',
        examples: [
          'https://www.canva.com/api/design/eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwiZXhwaXJ5IjoxNzQyMDk5NDAzMDc5fQ..GKLx2hrJa3wSSDKQ.hk3HA59qJyxehR-ejzt2DThBW0cbRdMBz7Fb5uCpwD-4o485pCf4kcXt_ypUYX0qMHVeZ131YvfwGPIhbk-C245D8c12IIJSDbZUZTS7WiCOJZQ.sNz3mPSQxsETBvl_-upMYA/view',
        ],
      }),
  })
  .meta({ description: 'A temporary set of URLs for viewing or editing the design.' })

export type DesignLinks = z.infer<typeof DesignLinksSchema>

export const DesignSummarySchema = z
  .object({
    id: z.string().meta({ description: 'The design ID.', examples: ['DAFVztcvd9z'] }),
    title: z
      .string()
      .meta({ description: 'The design title.', examples: ['My summer holiday'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'URL of the design.',
        examples: ['https://www.canva.com/design/DAFVztcvd9z/edit'],
      })
      .exactOptional(),
    thumbnail: ThumbnailSchema.exactOptional(),
    urls: DesignLinksSchema,
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
        examples: [1377396000],
      }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
        examples: [1692928800],
      }),
    page_count: z
      .int32()
      .min(0)
      .meta({
        description:
          "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
        examples: [3],
      })
      .exactOptional(),
  })
  .meta({ description: "Basic details about the design, such as the design's ID, title, and URL." })

export type DesignSummary = z.infer<typeof DesignSummarySchema>

export const AutofillTrialInformationSchema = z
  .object({
    uses_remaining: z
      .int32()
      .min(0)
      .meta({ description: 'The number of uses remaining in the free trial.', examples: [0] }),
    upgrade_url: z
      .string()
      .meta({
        description:
          'The URL for a user to upgrade their Canva account to a plan with autofill access.',
        examples: ['https://www.canva.com/pro/'],
      }),
  })
  .meta({
    description:
      "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for users on a Canva plan that doesn't include autofill access. These\nusers have a limited number of autofill uses. Once the trial is exhausted, users must\nupgrade their Canva plan (such as to Canva Pro, Canva Teams, or Canva Enterprise) to\ncontinue using the Autofill API.",
  })

export type AutofillTrialInformation = z.infer<typeof AutofillTrialInformationSchema>

export const CreateDesignAutofillJobResultSchema = z
  .object({
    type: z.literal('create_design'),
    design: DesignSummarySchema,
    trial_information: AutofillTrialInformationSchema.exactOptional(),
  })
  .meta({
    description: "A new autofilled design has been created and saved to the user's root folder.",
  })

export type CreateDesignAutofillJobResult = z.infer<typeof CreateDesignAutofillJobResultSchema>

export const UpdateDesignAutofillJobResultSchema = z
  .object({ type: z.literal('update_design'), design: DesignSummarySchema })
  .meta({ description: 'The existing design has been autofilled in place.' })

export type UpdateDesignAutofillJobResult = z.infer<typeof UpdateDesignAutofillJobResultSchema>

export const DesignAutofillJobResultSchema = z
  .xor([
    z.intersection(
      CreateDesignAutofillJobResultSchema,
      z.object({ type: z.literal('create_design') }),
    ),
    z.intersection(
      UpdateDesignAutofillJobResultSchema,
      z.object({ type: z.literal('update_design') }),
    ),
  ])
  .meta({
    description: 'Result of the design autofill job. Only present if job status is `success`.',
  })

export type DesignAutofillJobResult = z.infer<typeof DesignAutofillJobResultSchema>

export const AutofillErrorCodeSchema = z.enum([
  'autofill_error',
  'thumbnail_generation_error',
  'create_design_error',
  'design_approval_error',
  'trial_quota_exceeded',
  'design_update_error',
])

export type AutofillErrorCode = z.infer<typeof AutofillErrorCodeSchema>

export const AutofillErrorSchema = z
  .object({
    code: AutofillErrorCodeSchema,
    message: z.string().meta({ description: 'A human-readable description of what went wrong.' }),
  })
  .meta({ description: 'If the autofill job fails, this object provides details about the error.' })

export type AutofillError = z.infer<typeof AutofillErrorSchema>

export const DesignAutofillJobSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'ID of the asynchronous job that is creating the design using the provided data.',
        examples: ['450a76e7-f96f-43ae-9c37-0e1ce492ac72'],
      }),
    status: DesignAutofillStatusSchema,
    result: DesignAutofillJobResultSchema.exactOptional(),
    error: AutofillErrorSchema.exactOptional(),
  })
  .meta({ description: 'Details about the autofill job.' })

export type DesignAutofillJob = z.infer<typeof DesignAutofillJobSchema>

export const CreateDesignAutofillJobResponseSchema = z.object({ job: DesignAutofillJobSchema })

export type CreateDesignAutofillJobResponse = z.infer<typeof CreateDesignAutofillJobResponseSchema>

export const DatasetSchema = z.record(z.string(), DatasetValueSchema).meta({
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

export type Dataset = z.infer<typeof DatasetSchema>

export const GetDesignAutofillJobResponseSchema = z.object({ job: DesignAutofillJobSchema })

export type GetDesignAutofillJobResponse = z.infer<typeof GetDesignAutofillJobResponseSchema>

export const DatasetFilterSchema = z.enum(['any', 'non_empty']).default('any')

export type DatasetFilter = z.infer<typeof DatasetFilterSchema>

export const BrandTemplateSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({ description: 'The brand template ID.', examples: ['DEMzWSwy3BI'] }),
    title: z
      .string()
      .meta({
        description: 'The brand template title, as shown in the Canva UI.',
        examples: ['Advertisement Template'],
      }),
    view_url: z
      .string()
      .meta({
        description: 'A URL Canva users can visit to view the brand template.',
        examples: ['https://www.canva.com/design/DAE35hE8FA4/view'],
      }),
    create_url: z
      .string()
      .meta({
        description: 'A URL Canva users can visit to create a new design from the template.',
        examples: ['https://www.canva.com/design/DAE35hE8FA4/remix'],
      }),
    thumbnail: ThumbnailSchema.exactOptional(),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1704110400],
      }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1719835200],
      }),
  })
  .meta({ description: 'An object representing a brand template with associated metadata.' })

export type BrandTemplate = z.infer<typeof BrandTemplateSchema>

export const ListBrandTemplatesResponseSchema = z.object({
  continuation: z
    .string()
    .meta({
      description:
        'If the success response contains a continuation token, the user has access to more\nbrand templates you can list. You can use this token as a query parameter and retrieve\nmore templates from the list, for example\n`/v1/brand-templates?continuation={continuation}`.\nTo retrieve all the brand templates available to the user, you might need to make\nmultiple requests.',
      examples: ['RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN'],
    })
    .exactOptional(),
  items: z.array(BrandTemplateSchema).meta({ description: 'The list of brand templates.' }),
})

export type ListBrandTemplatesResponse = z.infer<typeof ListBrandTemplatesResponseSchema>

export const GetBrandTemplateResponseSchema = z
  .object({ brand_template: BrandTemplateSchema })
  .meta({ description: 'Successful response from a `getBrandTemplate` request.' })

export type GetBrandTemplateResponse = z.infer<typeof GetBrandTemplateResponseSchema>

export const BrandTemplateSummarySchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({ description: 'The brand template ID.', examples: ['DEMzWSwy3BI'] }),
    title: z
      .string()
      .meta({
        description: 'The brand template title, as shown in the Canva UI.',
        examples: ['Advertisement Template'],
      }),
    view_url: z
      .string()
      .meta({
        description: 'A URL Canva users can visit to view the brand template.',
        examples: ['https://www.canva.com/design/DAE35hE8FA4/view'],
      }),
    create_url: z
      .string()
      .meta({
        description: 'A URL Canva users can visit to create a new design from the template.',
        examples: ['https://www.canva.com/design/DAE35hE8FA4/remix'],
      }),
    thumbnail: ThumbnailSchema.exactOptional(),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1704110400],
      }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1719835200],
      }),
  })
  .meta({ description: 'An object representing a brand template with associated metadata.' })

export type BrandTemplateSummary = z.infer<typeof BrandTemplateSummarySchema>

export const ImageDataFieldSchema = z
  .object({ type: z.literal('image') })
  .meta({
    description:
      'An image data field. You can autofill it with an image by providing its `asset_id`.\n\nYou can also autofill it with a video asset.',
  })

export type ImageDataField = z.infer<typeof ImageDataFieldSchema>

export const TextDataFieldSchema = z
  .object({ type: z.literal('text') })
  .meta({ description: 'A text data field. You can autofill it with a text value.' })

export type TextDataField = z.infer<typeof TextDataFieldSchema>

export const ChartDataFieldSchema = z
  .object({ type: z.literal('chart') })
  .meta({ description: 'A chart data field. You can autofill it with tabular data.' })

export type ChartDataField = z.infer<typeof ChartDataFieldSchema>

export const SheetDataFieldSchema = z
  .object({ type: z.literal('sheet') })
  .meta({ description: 'A sheet data field. You can autofill it with tabular sheet data.' })

export type SheetDataField = z.infer<typeof SheetDataFieldSchema>

export const DataFieldSchema = z
  .xor([
    z.intersection(ImageDataFieldSchema, z.object({ type: z.literal('image') })),
    z.intersection(TextDataFieldSchema, z.object({ type: z.literal('text') })),
    z.intersection(ChartDataFieldSchema, z.object({ type: z.literal('chart') })),
    z.intersection(SheetDataFieldSchema, z.object({ type: z.literal('sheet') })),
  ])
  .meta({ description: 'A named data field that can be autofilled.' })

export type DataField = z.infer<typeof DataFieldSchema>

export const GetBrandTemplateDatasetResponseSchema = z
  .object({
    dataset: z
      .record(z.string(), DataFieldSchema)
      .meta({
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
      .exactOptional(),
  })
  .meta({ description: 'Successful response from a `getBrandTemplateDataset` request.' })

export type GetBrandTemplateDatasetResponse = z.infer<typeof GetBrandTemplateDatasetResponseSchema>

export const PublishBrandTemplateRequestSchema = z
  .object({
    design_id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({
        description:
          'The ID of the design to publish as a brand template. If this design is a draft of an existing brand template, that template will be updated. Otherwise, a new brand template is created.',
        examples: ['DABCdesign123'],
      }),
  })
  .meta({ description: 'Request body for publishing a design as a brand template' })

export type PublishBrandTemplateRequest = z.infer<typeof PublishBrandTemplateRequestSchema>

export const PublishBrandTemplateResponseSchema = z
  .object({ brand_template: BrandTemplateSchema })
  .meta({
    description:
      'Response from a successful publishBrandTemplate request. Contains the published brand template with all its metadata. Note that the `thumbnail` field might be `null` initially as thumbnails are generated asynchronously.',
  })

export type PublishBrandTemplateResponse = z.infer<typeof PublishBrandTemplateResponseSchema>

export const CapabilitySchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Some APIs are annotated with required capabilities. These endpoints require the user to\npossess the required capabilities in order to be called successfully.',
  })

export type Capability = z.infer<typeof CapabilitySchema>

export const DesignCommentObjectInputSchema = z
  .object({
    type: z.literal('design'),
    design_id: z
      .string()
      .meta({
        description: 'The ID of the design you want to attach this comment to.',
        examples: ['DAFVztcvd9z'],
      }),
  })
  .meta({ description: 'If the comment is attached to a Canva Design.' })

export type DesignCommentObjectInput = z.infer<typeof DesignCommentObjectInputSchema>

export const CommentObjectInputSchema = z
  .xor([z.intersection(DesignCommentObjectInputSchema, z.object({ type: z.literal('design') }))])
  .meta({
    description:
      'An object containing identifying information for the design or other object you want to\nattach the comment to.',
    examples: [{ design_id: 'DAFVztcvd9z', type: 'design' }],
  })

export type CommentObjectInput = z.infer<typeof CommentObjectInputSchema>

export const CreateCommentRequestSchema = z.object({
  attached_to: CommentObjectInputSchema,
  message: z
    .string()
    .min(1)
    .max(2048)
    .meta({
      description:
        'The comment message. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
      examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
    }),
  assignee_id: z
    .string()
    .meta({
      description:
        'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
      examples: ['oUnPjZ2k2yuhftbWF7873o'],
    })
    .exactOptional(),
})

export type CreateCommentRequest = z.infer<typeof CreateCommentRequestSchema>

export const CreateReplyV2RequestSchema = z.object({
  message_plaintext: z
    .string()
    .min(1)
    .max(2048)
    .meta({
      description:
        'The comment message of the reply in plaintext. This is the reply comment shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`.',
      examples: ['Thanks!'],
    }),
})

export type CreateReplyV2Request = z.infer<typeof CreateReplyV2RequestSchema>

export const DesignCommentObjectSchema = z
  .object({
    type: z.literal('design'),
    design_id: z
      .string()
      .meta({
        description: 'The ID of the design this comment is attached to.',
        examples: ['DAFVztcvd9z'],
      }),
  })
  .meta({ description: 'If the comment is attached to a Canva Design.', deprecated: true })

export type DesignCommentObject = z.infer<typeof DesignCommentObjectSchema>

export const CommentObjectSchema = z
  .xor([z.intersection(DesignCommentObjectSchema, z.object({ type: z.literal('design') }))])
  .meta({
    description:
      'Identifying information about the object (such as a design) that the comment is attached to.',
    examples: [{ design_id: 'DAFVztcvd9z', type: 'design' }],
    deprecated: true,
  })

export type CommentObject = z.infer<typeof CommentObjectSchema>

export const UserSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The ID of the user.', examples: ['uKakKUfI03Fg8k2gZ6OkT'] }),
    display_name: z
      .string()
      .meta({
        description: 'The name of the user as shown in the Canva UI.',
        examples: ['John Doe'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for the user, consisting of the User ID and display name.' })

export type User = z.infer<typeof UserSchema>

export const ParentCommentSchema = z
  .object({
    type: z.literal('parent'),
    id: z
      .string()
      .meta({
        description:
          'The ID of the comment.\n\nYou can use this ID to create replies to the comment using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
        examples: ['KeAbiEAjZEj'],
      }),
    attached_to: CommentObjectSchema.exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
        examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
      }),
    author: UserSchema,
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1692928800],
      })
      .exactOptional(),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1692928900],
      })
      .exactOptional(),
    mentions: z
      .record(z.string(), TeamUserSchema)
      .meta({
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
    assignee: UserSchema.exactOptional(),
    resolver: UserSchema.exactOptional(),
  })
  .meta({
    description:
      'Data about the comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
    deprecated: true,
  })

export type ParentComment = z.infer<typeof ParentCommentSchema>

export const CreateCommentResponseSchema = z.object({ comment: ParentCommentSchema })

export type CreateCommentResponse = z.infer<typeof CreateCommentResponseSchema>

export const CommentContentSchema = z
  .object({
    plaintext: z
      .string()
      .meta({
        description:
          'The content in plaintext.\nAny user mention tags are shown in the format `[user_id:team_id]`.',
        examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
      }),
    markdown: z
      .string()
      .meta({
        description:
          'The content in markdown.\nAny user mention tags are shown in the format `[user_id:team_id]`',
        examples: ['*_Great work_* [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The content of a comment thread or reply.' })

export type CommentContent = z.infer<typeof CommentContentSchema>

export const UserMentionSchema = z
  .object({
    tag: z
      .string()
      .meta({
        description:
          "The mention tag for the user mentioned in the comment thread or reply content. This has the format of the user's user ID and team ID separated by a colon (`user_id:team_id`).",
        examples: ['oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP'],
      }),
    user: TeamUserSchema,
  })
  .meta({
    description:
      "Information about the user mentioned in a comment thread or reply. Each user mention is keyed using the user's user ID and team ID separated by a colon (`user_id:team_id`).",
  })

export type UserMention = z.infer<typeof UserMentionSchema>

export const CommentThreadTypeSchema = z
  .object({
    type: z.literal('comment'),
    content: CommentContentSchema,
    mentions: z
      .record(z.string(), UserMentionSchema)
      .meta({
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
    assignee: UserSchema.exactOptional(),
    resolver: UserSchema.exactOptional(),
  })
  .meta({ description: 'A comment thread.' })

export type CommentThreadType = z.infer<typeof CommentThreadTypeSchema>

export const AddSuggestedEditSchema = z
  .object({ type: z.literal('add'), text: z.string().meta({ examples: ['fantastic'] }) })
  .meta({ description: 'A suggestion to add some text.' })

export type AddSuggestedEdit = z.infer<typeof AddSuggestedEditSchema>

export const DeleteSuggestedEditSchema = z
  .object({ type: z.literal('delete'), text: z.string().meta({ examples: ['just'] }) })
  .meta({ description: 'A suggestion to delete some text.' })

export type DeleteSuggestedEdit = z.infer<typeof DeleteSuggestedEditSchema>

export const SuggestionFormatSchema = z
  .enum([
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
  ])
  .meta({ description: 'The suggested format change.', examples: ['font_style'] })

export type SuggestionFormat = z.infer<typeof SuggestionFormatSchema>

export const FormatSuggestedEditSchema = z
  .object({ type: z.literal('format'), format: SuggestionFormatSchema })
  .meta({ description: 'A suggestion to format some text.' })

export type FormatSuggestedEdit = z.infer<typeof FormatSuggestedEditSchema>

export const SuggestedEditSchema = z
  .xor([
    z.intersection(AddSuggestedEditSchema, z.object({ type: z.literal('add') })),
    z.intersection(DeleteSuggestedEditSchema, z.object({ type: z.literal('delete') })),
    z.intersection(FormatSuggestedEditSchema, z.object({ type: z.literal('format') })),
  ])
  .meta({
    description: 'The type of the suggested edit, along with additional type-specific properties.',
  })

export type SuggestedEdit = z.infer<typeof SuggestedEditSchema>

export const SuggestionStatusSchema = z
  .enum(['open', 'accepted', 'rejected'])
  .meta({ description: 'The current status of the suggestion.' })

export type SuggestionStatus = z.infer<typeof SuggestionStatusSchema>

export const SuggestionThreadTypeSchema = z
  .object({
    type: z.literal('suggestion'),
    suggested_edits: z.array(SuggestedEditSchema).min(1),
    status: SuggestionStatusSchema,
  })
  .meta({ description: 'A suggestion thread.' })

export type SuggestionThreadType = z.infer<typeof SuggestionThreadTypeSchema>

export const ThreadTypeSchema = z
  .xor([
    z.intersection(CommentThreadTypeSchema, z.object({ type: z.literal('comment') })),
    z.intersection(SuggestionThreadTypeSchema, z.object({ type: z.literal('suggestion') })),
  ])
  .meta({
    description:
      'The type of the discussion thread, along with additional type-specific properties.',
  })

export type ThreadType = z.infer<typeof ThreadTypeSchema>

export const ThreadSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The ID of the thread.\n\nYou can use this ID to create replies to the thread using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
        examples: ['KeAbiEAjZEj'],
      }),
    design_id: z
      .string()
      .meta({
        description: 'The ID of the design that the discussion thread is on.',
        examples: ['DAFVztcvd9z'],
      }),
    thread_type: ThreadTypeSchema,
    author: UserSchema.exactOptional(),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the thread was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1692928800],
      }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the thread was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1692928900],
      }),
  })
  .meta({
    description:
      'A discussion thread on a design.\n\nThe `type` of the thread can be found in the `thread_type` object, along with additional type-specific properties.\nThe `author` of the thread might be missing if that user account no longer exists.',
  })

export type Thread = z.infer<typeof ThreadSchema>

export const CreateThreadResponseSchema = z.object({ thread: ThreadSchema })

export type CreateThreadResponse = z.infer<typeof CreateThreadResponseSchema>

export const CreateThreadRequestSchema = z.object({
  message_plaintext: z
    .string()
    .min(1)
    .max(2048)
    .meta({
      description:
        'The comment message in plaintext. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
      examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
    }),
  assignee_id: z
    .string()
    .meta({
      description:
        'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
      examples: ['oUnPjZ2k2yuhftbWF7873o'],
    })
    .exactOptional(),
})

export type CreateThreadRequest = z.infer<typeof CreateThreadRequestSchema>

export const ReplySchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the reply.', examples: ['KeAZEAjijEb'] }),
    design_id: z
      .string()
      .meta({
        description: 'The ID of the design that the thread for this reply is attached to.',
        examples: ['DAFVztcvd9z'],
      }),
    thread_id: z
      .string()
      .meta({ description: 'The ID of the thread this reply is in.', examples: ['KeAbiEAjZEj'] }),
    author: UserSchema.exactOptional(),
    content: CommentContentSchema,
    mentions: z
      .record(z.string(), UserMentionSchema)
      .meta({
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
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1692929800],
      }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1692929900],
      }),
  })
  .meta({
    description:
      'A reply to a thread.\n\nThe `author` of the reply might be missing if that user account no longer exists.',
  })

export type Reply = z.infer<typeof ReplySchema>

export const CreateReplyV2ResponseSchema = z.object({ reply: ReplySchema })

export type CreateReplyV2Response = z.infer<typeof CreateReplyV2ResponseSchema>

export const ReplyCommentSchema = z
  .object({
    type: z.literal('reply'),
    id: z.string().meta({ description: 'The ID of the comment.', examples: ['KeAZEAjijEb'] }),
    attached_to: CommentObjectSchema.exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
        examples: ['Thanks!'],
      }),
    author: UserSchema,
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1692929800],
      })
      .exactOptional(),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        examples: [1692929900],
      })
      .exactOptional(),
    mentions: z
      .record(z.string(), TeamUserSchema)
      .meta({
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
    thread_id: z
      .string()
      .meta({
        description:
          'The ID of the comment thread this reply is in. This ID is the same as the `id` of the\nparent comment.',
        examples: ['KeAbiEAjZEj'],
      }),
  })
  .meta({
    description:
      'Data about the reply comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
    deprecated: true,
  })

export type ReplyComment = z.infer<typeof ReplyCommentSchema>

export const CommentSchema = z
  .xor([
    z.intersection(ParentCommentSchema, z.object({ type: z.literal('parent') })),
    z.intersection(ReplyCommentSchema, z.object({ type: z.literal('reply') })),
  ])
  .meta({
    description:
      'The comment object, which contains metadata about the comment.\nDeprecated in favor of the new `thread` object.',
    deprecated: true,
  })

export type Comment = z.infer<typeof CommentSchema>

export const GetThreadResponseSchema = z
  .object({ comment: CommentSchema.exactOptional(), thread: ThreadSchema.exactOptional() })
  .meta({
    description:
      'Successful response from a `getThread` request.\n\nThe `comment` property is deprecated.\nFor details of a comment thread, please use the `thread` property.',
  })

export type GetThreadResponse = z.infer<typeof GetThreadResponseSchema>

export const GetReplyResponseSchema = z
  .object({ reply: ReplySchema })
  .meta({ description: 'Successful response from a `getReply` request.' })

export type GetReplyResponse = z.infer<typeof GetReplyResponseSchema>

export const CommentEventTypeEnumSchema = z
  .enum(['comment', 'reply', 'mention', 'assign', 'resolve'])
  .meta({ description: 'The type of comment event.', deprecated: true })

export type CommentEventTypeEnum = z.infer<typeof CommentEventTypeEnumSchema>

export const CommentEventDeprecatedSchema = z
  .object({ type: CommentEventTypeEnumSchema, data: CommentSchema })
  .meta({
    description:
      'Basic details about the comment.\n\nThe `comment` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
    deprecated: true,
  })

export type CommentEventDeprecated = z.infer<typeof CommentEventDeprecatedSchema>

export const MentionsSchema = z
  .record(z.string(), TeamUserSchema)
  .meta({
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

export type Mentions = z.infer<typeof MentionsSchema>

export const NewCommentEventSchema = z
  .object({
    type: z.literal('new'),
    comment_url: z
      .string()
      .meta({
        description: 'A URL to the design, focused on the comment thread.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    comment: ThreadSchema,
  })
  .meta({ description: 'Event type for a new comment thread.' })

export type NewCommentEvent = z.infer<typeof NewCommentEventSchema>

export const AssignedCommentEventSchema = z
  .object({
    type: z.literal('assigned'),
    comment_url: z
      .string()
      .meta({
        description: 'A URL to the design, focused on the comment thread.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    comment: ThreadSchema,
  })
  .meta({ description: 'Event type for a comment thread that has been assigned.' })

export type AssignedCommentEvent = z.infer<typeof AssignedCommentEventSchema>

export const ResolvedCommentEventSchema = z
  .object({
    type: z.literal('resolved'),
    comment_url: z
      .string()
      .meta({
        description: 'A URL to the design, focused on the comment thread.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    comment: ThreadSchema,
  })
  .meta({ description: 'Event type for a comment thread that has been resolved.' })

export type ResolvedCommentEvent = z.infer<typeof ResolvedCommentEventSchema>

export const ReplyCommentEventSchema = z
  .object({
    type: z.literal('reply'),
    reply_url: z
      .string()
      .meta({
        description: 'A URL to the design, focused on the comment reply.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    reply: ReplySchema,
  })
  .meta({ description: 'Event type for a reply to a comment thread.' })

export type ReplyCommentEvent = z.infer<typeof ReplyCommentEventSchema>

export const ThreadMentionEventContentSchema = z
  .object({
    type: z.literal('thread'),
    comment_url: z
      .string()
      .meta({
        description: 'A URL to the design, focused on the comment thread.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    comment: ThreadSchema,
  })
  .meta({ description: 'Content for a mention in a comment thread.' })

export type ThreadMentionEventContent = z.infer<typeof ThreadMentionEventContentSchema>

export const ReplyMentionEventContentSchema = z
  .object({
    type: z.literal('reply'),
    reply_url: z
      .string()
      .meta({
        description: 'A URL to the design, focused on the comment reply.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    reply: ReplySchema,
  })
  .meta({ description: 'Content for a mention in a comment reply.' })

export type ReplyMentionEventContent = z.infer<typeof ReplyMentionEventContentSchema>

export const MentionEventContentSchema = z
  .xor([
    z.intersection(ThreadMentionEventContentSchema, z.object({ type: z.literal('thread') })),
    z.intersection(ReplyMentionEventContentSchema, z.object({ type: z.literal('reply') })),
  ])
  .meta({
    description:
      'The type of mention event content, along with additional type-specific properties.',
  })

export type MentionEventContent = z.infer<typeof MentionEventContentSchema>

export const MentionCommentEventSchema = z
  .object({ type: z.literal('mention'), content: MentionEventContentSchema })
  .meta({ description: 'Event type for a mention in a comment thread or reply.' })

export type MentionCommentEvent = z.infer<typeof MentionCommentEventSchema>

export const CommentEventSchema = z
  .xor([
    z.intersection(NewCommentEventSchema, z.object({ type: z.literal('new') })),
    z.intersection(AssignedCommentEventSchema, z.object({ type: z.literal('assigned') })),
    z.intersection(ResolvedCommentEventSchema, z.object({ type: z.literal('resolved') })),
    z.intersection(ReplyCommentEventSchema, z.object({ type: z.literal('reply') })),
    z.intersection(MentionCommentEventSchema, z.object({ type: z.literal('mention') })),
  ])
  .meta({
    description: 'The type of comment event, including additional type-specific properties.',
  })

export type CommentEvent = z.infer<typeof CommentEventSchema>

export const ListRepliesResponseSchema = z
  .object({
    continuation: z
      .string()
      .meta({
        description:
          'If the success response contains a continuation token, the list contains more items\nyou can list. You can use this token as a query parameter and retrieve more items\nfrom the list, for example `?continuation={continuation}`.\n\nTo retrieve all items, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      })
      .exactOptional(),
    items: z.array(ReplySchema),
  })
  .meta({ description: 'Successful response from a `listReplies` request.' })

export type ListRepliesResponse = z.infer<typeof ListRepliesResponseSchema>

export const NewSuggestionEventTypeSchema = z
  .object({
    type: z.literal('new'),
    suggestion_url: z
      .string()
      .meta({
        description: 'A URL to the design, focused on the suggestion.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    suggestion: ThreadSchema,
  })
  .meta({ description: 'Event type for a new suggestion.' })

export type NewSuggestionEventType = z.infer<typeof NewSuggestionEventTypeSchema>

export const AcceptedSuggestionEventTypeSchema = z
  .object({
    type: z.literal('accepted'),
    suggestion_url: z
      .string()
      .meta({
        description: 'A URL to the design, focused on the suggestion.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    suggestion: ThreadSchema,
  })
  .meta({ description: 'Event type for a suggestion that has been accepted.' })

export type AcceptedSuggestionEventType = z.infer<typeof AcceptedSuggestionEventTypeSchema>

export const RejectedSuggestionEventTypeSchema = z
  .object({
    type: z.literal('rejected'),
    suggestion_url: z
      .string()
      .meta({
        description: 'A URL to the design, focused on the suggestion.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    suggestion: ThreadSchema,
  })
  .meta({ description: 'Event type for a suggestion that has been rejected.' })

export type RejectedSuggestionEventType = z.infer<typeof RejectedSuggestionEventTypeSchema>

export const ReplySuggestionEventTypeSchema = z
  .object({
    type: z.literal('reply'),
    reply_url: z
      .string()
      .meta({
        description: 'A URL to the design, focused on the suggestion reply.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    reply: ReplySchema,
  })
  .meta({ description: 'Event type for a reply to a suggestion.' })

export type ReplySuggestionEventType = z.infer<typeof ReplySuggestionEventTypeSchema>

export const MentionSuggestionEventTypeSchema = z
  .object({
    type: z.literal('mention'),
    reply_url: z
      .string()
      .meta({
        description: 'A URL to the design, focused on the suggestion reply.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    reply: ReplySchema,
  })
  .meta({ description: 'Event type for a mention in a reply to a suggestion.' })

export type MentionSuggestionEventType = z.infer<typeof MentionSuggestionEventTypeSchema>

export const SuggestionEventTypeSchema = z
  .xor([
    z.intersection(NewSuggestionEventTypeSchema, z.object({ type: z.literal('new') })),
    z.intersection(AcceptedSuggestionEventTypeSchema, z.object({ type: z.literal('accepted') })),
    z.intersection(RejectedSuggestionEventTypeSchema, z.object({ type: z.literal('rejected') })),
    z.intersection(ReplySuggestionEventTypeSchema, z.object({ type: z.literal('reply') })),
    z.intersection(MentionSuggestionEventTypeSchema, z.object({ type: z.literal('mention') })),
  ])
  .meta({
    description: 'The type of suggestion event, along with additional type-specific properties.',
  })

export type SuggestionEventType = z.infer<typeof SuggestionEventTypeSchema>

export const UserMentionsSchema = z
  .record(z.string(), UserMentionSchema)
  .meta({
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

export type UserMentions = z.infer<typeof UserMentionsSchema>

export const EdDsaJwkSchema = z
  .object({
    kid: z
      .string()
      .meta({
        description:
          'The `kid` (key ID) is a unique identifier for a public key. When the keys used\nto sign webhooks are rotated, you can use this ID to select the correct key\nwithin a JWK Set during the key rollover. The `kid` value is case-sensitive.',
      }),
    kty: z
      .string()
      .meta({
        description:
          'The `kty` (key type) identifies the cryptographic algorithm family used with\nthe key, such as "RSA" or "EC". Only Octet Key Pairs\n(`OKPs`) are supported.\nThe `kty` value is case-sensitive. For more information on the `kty` property\nand OKPs, see [RFC-8037 — "kty" (Key Type)\nParameter](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
      }),
    crv: z
      .string()
      .meta({
        description:
          'The `crv` (curve) property identifies the curve used for elliptical curve\nencryptions. Only "Ed25519" is supported. For more information on the `crv`\nproperty, see [RFC-8037 — Key Type\n"OKP"](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
      }),
    x: z
      .string()
      .meta({
        description:
          'The `x` property is the public key of an elliptical curve encryption. The key\nis Base64urlUInt-encoded. For more information on the `x` property, see\n[RFC-8037 — "x" (X Coordinate)\nParameter](https://www.rfc-editor.org/rfc/rfc8037#section-2).',
      }),
  })
  .meta({
    description:
      'A JSON Web Key Set (JWKS) using the Edwards-curve Digital Signature Algorithm (EdDSA), as\ndescribed in [RFC-8037](https://www.rfc-editor.org/rfc/rfc8037.html#appendix-A).',
  })

export type EdDsaJwk = z.infer<typeof EdDsaJwkSchema>

export const GetSigningPublicKeysResponseSchema = z.object({
  keys: z.array(EdDsaJwkSchema).meta({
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
})

export type GetSigningPublicKeysResponse = z.infer<typeof GetSigningPublicKeysResponseSchema>

export const SortByTypeSchema = z
  .enum([
    'relevance',
    'modified_descending',
    'modified_ascending',
    'title_descending',
    'title_ascending',
  ])
  .default('relevance')

export type SortByType = z.infer<typeof SortByTypeSchema>

export const OwnershipTypeSchema = z.enum(['any', 'owned', 'shared']).default('any')

export type OwnershipType = z.infer<typeof OwnershipTypeSchema>

export const DesignTypeOutputNameSchema = z
  .enum(['doc', 'email', 'presentation', 'sheet', 'whiteboard', 'custom', 'unknown'])
  .meta({
    description:
      "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
    examples: ['presentation'],
  })

export type DesignTypeOutputName = z.infer<typeof DesignTypeOutputNameSchema>

export const DesignSchema = z
  .object({
    id: z.string().meta({ description: 'The design ID.', examples: ['DAFVztcvd9z'] }),
    title: z
      .string()
      .meta({ description: 'The design title.', examples: ['My summer holiday'] })
      .exactOptional(),
    owner: TeamUserSummarySchema,
    thumbnail: ThumbnailSchema.exactOptional(),
    urls: DesignLinksSchema,
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
        examples: [1377396000],
      }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
        examples: [1692928800],
      }),
    page_count: z
      .int32()
      .min(0)
      .meta({
        description:
          "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
        examples: [5],
      })
      .exactOptional(),
    design_types: z
      .array(DesignTypeOutputNameSchema)
      .meta({
        description:
          "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
        examples: [['presentation']],
      }),
  })
  .meta({ description: 'The design object, which contains metadata about the design.' })

export type Design = z.infer<typeof DesignSchema>

export const GetListDesignResponseSchema = z.object({
  continuation: z
    .string()
    .meta({
      description:
        "A continuation token.\nIf the success response contains a continuation token, the list contains more designs\nyou can list. You can use this token as a query parameter and retrieve more\ndesigns from the list, for example\n`/v1/designs?continuation={continuation}`.\n\nTo retrieve all of a user's designs, you might need to make multiple requests.",
      examples: ['RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN'],
    })
    .exactOptional(),
  items: z.array(DesignSchema).meta({ description: 'The list of designs.' }),
})

export type GetListDesignResponse = z.infer<typeof GetListDesignResponseSchema>

export const PresetDesignTypeNameSchema = z
  .enum(['doc', 'email', 'presentation', 'whiteboard'])
  .meta({ description: 'The name of the design type.' })

export type PresetDesignTypeName = z.infer<typeof PresetDesignTypeNameSchema>

export const PresetDesignTypeInputSchema = z
  .object({ type: z.literal('preset'), name: PresetDesignTypeNameSchema })
  .meta({ description: 'Provide the common design type.' })

export type PresetDesignTypeInput = z.infer<typeof PresetDesignTypeInputSchema>

export const CustomDesignTypeInputSchema = z
  .object({
    type: z.literal('custom'),
    width: z
      .int32()
      .min(40)
      .max(8000)
      .meta({ description: 'The width of the design, in pixels.', examples: [320] }),
    height: z
      .int32()
      .min(40)
      .max(8000)
      .meta({ description: 'The height of the design, in pixels.', examples: [200] }),
  })
  .meta({
    description:
      'Provide the width and height to define a custom design type.\n\nEach dimension must be between 40 and 8000 pixels, and the\ntotal area (width × height) must not exceed 25,000,000 pixels\nsquared. For example, a design with a width of 8000 pixels can\nhave a maximum height of 3125 pixels.',
  })

export type CustomDesignTypeInput = z.infer<typeof CustomDesignTypeInputSchema>

export const DesignTypeInputSchema = z
  .xor([
    z.intersection(PresetDesignTypeInputSchema, z.object({ type: z.literal('preset') })),
    z.intersection(CustomDesignTypeInputSchema, z.object({ type: z.literal('custom') })),
  ])
  .meta({ description: 'The desired design type.' })

export type DesignTypeInput = z.infer<typeof DesignTypeInputSchema>

export const DesignTypeCreateDesignRequestSchema = z
  .object({
    type: z
      .literal('type_and_asset')
      .meta({
        description:
          "For backward compatibility, if `type` isn't specified in the request, the request type will be assumed to be `type_and_asset`.",
      }),
    design_type: DesignTypeInputSchema.exactOptional(),
    asset_id: z
      .string()
      .meta({
        description:
          'The ID of an asset to insert into the created design. Currently, this only supports image assets.',
        examples: ['Msd59349ff'],
      })
      .exactOptional(),
    title: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The name of the design.', examples: ['My Holiday Presentation'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Create a design by specifying the design type and/or an asset.\nAt least one of `design_type` or `asset_id` must be defined.',
  })

export type DesignTypeCreateDesignRequest = z.infer<typeof DesignTypeCreateDesignRequestSchema>

export const DesignCreateDesignRequestSchema = z
  .object({
    type: z.literal('design'),
    design_id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({ description: 'The ID of the design to copy.', examples: ['DAFVztcvetc'] }),
    page_numbers: z
      .array(z.int32().min(1))
      .min(1)
      .meta({
        description:
          'The pages to copy from the source design. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "<Warning>\n\nCreating a copy of an existing design is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy of an existing design.",
  })

export type DesignCreateDesignRequest = z.infer<typeof DesignCreateDesignRequestSchema>

export const BrandTemplateCreateDesignRequestSchema = z
  .object({
    type: z.literal('brand_template'),
    brand_template_id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({
        description: 'The ID of the brand template used to create a design copy.',
        examples: ['EDMzWSwy3BI'],
      }),
    page_numbers: z
      .array(z.int32().min(1))
      .min(1)
      .meta({
        description:
          'The pages to copy from the brand template. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "<Warning>\n\nCreating a copy from a brand template is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy from a brand template.",
  })

export type BrandTemplateCreateDesignRequest = z.infer<
  typeof BrandTemplateCreateDesignRequestSchema
>

export const CreateDesignRequestSchema = z
  .xor([
    z.intersection(
      DesignTypeCreateDesignRequestSchema,
      z.object({ type: z.literal('type_and_asset') }),
    ),
    z.intersection(DesignCreateDesignRequestSchema, z.object({ type: z.literal('design') })),
    z.intersection(
      BrandTemplateCreateDesignRequestSchema,
      z.object({ type: z.literal('brand_template') }),
    ),
  ])
  .meta({
    description:
      "Body parameters for creating a new design. Use the `type` discriminator to choose the creation mode:\n\n- Use `type_and_asset` to create a design by specifying the design type and/or an asset.\n- Use `design` to create a copy of an existing design (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n- Use `brand_template` to create a design from a brand template (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type will be assumed to be `type_and_asset`.",
  })

export type CreateDesignRequest = z.infer<typeof CreateDesignRequestSchema>

export const CreateDesignResponseSchema = z
  .object({ design: DesignSchema })
  .meta({ description: 'Details about the new design.' })

export type CreateDesignResponse = z.infer<typeof CreateDesignResponseSchema>

export const PrintPartnerDesignDimensionsUnitsSchema = z
  .enum(['in', 'cm', 'mm'])
  .meta({ description: 'The units of the dimensions.' })

export type PrintPartnerDesignDimensionsUnits = z.infer<
  typeof PrintPartnerDesignDimensionsUnitsSchema
>

export const PrintPartnerDesignDimensionsSchema = z
  .object({
    width: z
      .number()
      .min(1)
      .meta({ description: 'The width of the design.', examples: [595] }),
    height: z
      .number()
      .min(1)
      .meta({ description: 'The height of the design.', examples: [1295] }),
    units: PrintPartnerDesignDimensionsUnitsSchema,
  })
  .meta({
    description:
      'Dimensions of the design. Used to match a product type, or to create a custom-size design if\nno product matches.\n\nWhen no matching product is found, the dimensions of each side, converted to pixels, must be\nbetween 40 and 8000, and the total area (width × height) must not exceed 25,000,000 pixels\nsquared.',
  })

export type PrintPartnerDesignDimensions = z.infer<typeof PrintPartnerDesignDimensionsSchema>

export const PrintPartnerDimensionsDesignSourceSchema = z
  .object({
    type: z.literal('dimensions'),
    dimensions: PrintPartnerDesignDimensionsSchema,
    product_type: z
      .string()
      .meta({
        description:
          "The product type is used alongside your dimensions to find a matching product in Canva Print's product catalogue, and templates for that product are recommended. If no match is found, only dimensions are used, so templates may include unrelated product types.",
        examples: ['tshirt'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Creates a design that matches your dimensions. Add a product type for more precise template matches.',
  })

export type PrintPartnerDimensionsDesignSource = z.infer<
  typeof PrintPartnerDimensionsDesignSourceSchema
>

export const PrintPartnerProductIdDesignSourceSchema = z
  .object({
    type: z.literal('partner_product_id'),
    partner_product_id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({ description: 'The ID of the partner-defined product.', examples: ['CVAFDC1091'] }),
  })
  .meta({ description: 'Creates a design using an external partner product ID.' })

export type PrintPartnerProductIdDesignSource = z.infer<
  typeof PrintPartnerProductIdDesignSourceSchema
>

export const PrintPartnerDesignSourceSchema = z
  .xor([
    z.intersection(
      PrintPartnerDimensionsDesignSourceSchema,
      z.object({ type: z.literal('dimensions') }),
    ),
    z.intersection(
      PrintPartnerProductIdDesignSourceSchema,
      z.object({ type: z.literal('partner_product_id') }),
    ),
  ])
  .meta({ description: 'The desired source for the design creation.' })

export type PrintPartnerDesignSource = z.infer<typeof PrintPartnerDesignSourceSchema>

export const CreatePrintPartnerDesignRequestSchema = z
  .object({
    design_source: PrintPartnerDesignSourceSchema,
    title: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The name of the design.', examples: ['My Holiday Presentation'] })
      .exactOptional(),
    bleed: z
      .int32()
      .min(0)
      .max(150000)
      .default(3000)
      .meta({
        description:
          'Bleed in microns to apply around the design in the editor. Bleed is the area\noutside the trim line used to avoid white edges after cutting. Use 0 for no bleed. If bleed is not\nspecified, a default of 3000 microns is used.',
      })
      .exactOptional(),
    min_pages: z
      .int32()
      .min(1)
      .max(500)
      .meta({
        description:
          'Minimum number of pages the design must have in the editor. The user cannot\nreduce the page count below this value. If both min_pages and max_pages are\nprovided, min_pages must be less than or equal to max_pages.',
      })
      .exactOptional(),
    max_pages: z
      .int32()
      .min(1)
      .max(500)
      .meta({
        description:
          'Maximum number of pages the design can have in the editor. The user cannot\nadd pages beyond this value. If both min_pages and max_pages are provided,\nmin_pages must be less than or equal to max_pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Body parameters for creating a new design for a Print Partner.' })

export type CreatePrintPartnerDesignRequest = z.infer<typeof CreatePrintPartnerDesignRequestSchema>

export const CreatePrintPartnerDesignResponseSchema = z
  .object({ design: DesignSchema })
  .meta({ description: 'Details about the new design.' })

export type CreatePrintPartnerDesignResponse = z.infer<
  typeof CreatePrintPartnerDesignResponseSchema
>

export const GetDesignResponseSchema = z
  .object({ design: DesignSchema })
  .meta({ description: 'Successful response from a `getDesign` request.' })

export type GetDesignResponse = z.infer<typeof GetDesignResponseSchema>

export const GetPrintPartnerDesignResponseSchema = z
  .object({ design: DesignSchema })
  .meta({ description: 'Successful response from a `getPrintPartnerDesign` request.' })

export type GetPrintPartnerDesignResponse = z.infer<typeof GetPrintPartnerDesignResponseSchema>

export const PageDimensionsSchema = z
  .object({
    width: z
      .number()
      .meta({ description: 'The width of the design page in pixels.', examples: [595] }),
    height: z
      .number()
      .meta({ description: 'The height of the design page in pixels.', examples: [1295] }),
  })
  .meta({
    description:
      'The dimensions of a design page, if it is bounded. Design pages for non-bounded designs like Whiteboards and Docs will not include this property.',
  })

export type PageDimensions = z.infer<typeof PageDimensionsSchema>

export const DesignPageSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The ID of the page. This ID is unique within the design and can be used to\ncorrelate a page with per-page data from other APIs.\n\nSome designs might not have page IDs, in which case this property is omitted.',
        examples: ['PB2NFQ9W78kLDFCK'],
      })
      .exactOptional(),
    index: z
      .int32()
      .min(1)
      .max(500)
      .meta({
        description:
          'WARNING: This property is deprecated. Use `page_number` instead, which returns an identical value.\n\nThe index of the page in the design. The first page in a design has the index value `1`.',
        deprecated: true,
      }),
    page_number: z
      .int32()
      .min(1)
      .max(500)
      .meta({
        description:
          'The 1-based page number within the design. The first page in a design has the value `1`.',
        examples: [1],
      }),
    dimensions: PageDimensionsSchema.exactOptional(),
    thumbnail: ThumbnailSchema.exactOptional(),
    design_type: DesignTypeOutputNameSchema,
  })
  .meta({
    description: 'Basic details about a page in a design, such as the page number and thumbnail.',
  })

export type DesignPage = z.infer<typeof DesignPageSchema>

export const GetDesignPagesResponseSchema = z
  .object({ items: z.array(DesignPageSchema).meta({ description: 'The list of pages.' }) })
  .meta({ description: 'Successful response from a `getDesignPages` request.' })

export type GetDesignPagesResponse = z.infer<typeof GetDesignPagesResponseSchema>

export const PdfExportFormatOptionSchema = z
  .object({
    page_numbers: z
      .array(z.int32().min(1))
      .meta({
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Whether the design can be exported as a PDF.' })

export type PdfExportFormatOption = z.infer<typeof PdfExportFormatOptionSchema>

export const JpgExportFormatOptionSchema = z
  .object({
    page_numbers: z
      .array(z.int32().min(1))
      .meta({
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Whether the design can be exported as a JPEG.' })

export type JpgExportFormatOption = z.infer<typeof JpgExportFormatOptionSchema>

export const PngExportFormatOptionSchema = z
  .object({
    page_numbers: z
      .array(z.int32().min(1))
      .meta({
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Whether the design can be exported as a PNG.' })

export type PngExportFormatOption = z.infer<typeof PngExportFormatOptionSchema>

export const SvgExportFormatOptionSchema = z
  .object({
    page_numbers: z
      .array(z.int32().min(1))
      .meta({
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Whether the design can be exported as an SVG.' })

export type SvgExportFormatOption = z.infer<typeof SvgExportFormatOptionSchema>

export const PptxExportFormatOptionSchema = z
  .object({
    page_numbers: z
      .array(z.int32().min(1))
      .meta({
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Whether the design can be exported as a PPTX.' })

export type PptxExportFormatOption = z.infer<typeof PptxExportFormatOptionSchema>

export const GifExportFormatOptionSchema = z
  .object({
    page_numbers: z
      .array(z.int32().min(1))
      .meta({
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Whether the design can be exported as a GIF.' })

export type GifExportFormatOption = z.infer<typeof GifExportFormatOptionSchema>

export const Mp4ExportFormatOptionSchema = z
  .object({
    page_numbers: z
      .array(z.int32().min(1))
      .meta({
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Whether the design can be exported as an MP4.' })

export type Mp4ExportFormatOption = z.infer<typeof Mp4ExportFormatOptionSchema>

export const HtmlBundleExportFormatOptionSchema = z
  .object({
    page_numbers: z
      .array(z.int32().min(1))
      .meta({
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Whether the design can be exported as an HTML bundle.' })

export type HtmlBundleExportFormatOption = z.infer<typeof HtmlBundleExportFormatOptionSchema>

export const HtmlStandaloneExportFormatOptionSchema = z
  .object({
    page_numbers: z
      .array(z.int32().min(1))
      .meta({
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Whether the design can be exported as an standalone HTML file.' })

export type HtmlStandaloneExportFormatOption = z.infer<
  typeof HtmlStandaloneExportFormatOptionSchema
>

export const CsvExportFormatOptionSchema = z
  .object({
    page_numbers: z
      .array(z.int32().min(1))
      .meta({
        description:
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        examples: [[1, 2, 3]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Whether the design can be exported as a CSV file.' })

export type CsvExportFormatOption = z.infer<typeof CsvExportFormatOptionSchema>

export const ExportFormatOptionsSchema = z
  .object({
    pdf: PdfExportFormatOptionSchema.exactOptional(),
    jpg: JpgExportFormatOptionSchema.exactOptional(),
    png: PngExportFormatOptionSchema.exactOptional(),
    svg: SvgExportFormatOptionSchema.exactOptional(),
    pptx: PptxExportFormatOptionSchema.exactOptional(),
    gif: GifExportFormatOptionSchema.exactOptional(),
    mp4: Mp4ExportFormatOptionSchema.exactOptional(),
    html_bundle: HtmlBundleExportFormatOptionSchema.exactOptional(),
    html_standalone: HtmlStandaloneExportFormatOptionSchema.exactOptional(),
    csv: CsvExportFormatOptionSchema.exactOptional(),
  })
  .meta({ description: 'The available file formats for exporting the design.' })

export type ExportFormatOptions = z.infer<typeof ExportFormatOptionsSchema>

export const GetDesignExportFormatsResponseSchema = z
  .object({ formats: ExportFormatOptionsSchema })
  .meta({ description: 'Successful response from a `getDesignExportFormats` request.' })

export type GetDesignExportFormatsResponse = z.infer<typeof GetDesignExportFormatsResponseSchema>

export const PageNumberSchema = z
  .int32()
  .min(1)
  .max(500)
  .meta({
    description:
      'The 1-based page number within the design. The first page in a design has the value `1`.',
    examples: [1],
  })

export type PageNumber = z.infer<typeof PageNumberSchema>

export const GetDesignDatasetResponseSchema = z
  .object({
    dataset: z
      .record(z.string(), DataFieldSchema)
      .meta({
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
      .exactOptional(),
  })
  .meta({ description: 'Successful response from a `getDesignDataset` request.' })

export type GetDesignDatasetResponse = z.infer<typeof GetDesignDatasetResponseSchema>

export const DatasetDefinitionSchema = z
  .record(z.string(), DataFieldSchema)
  .meta({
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

export type DatasetDefinition = z.infer<typeof DatasetDefinitionSchema>

export const DesignGenerationDesignTypeV2Schema = z
  .literal('preset')
  .meta({ description: 'The kind of design type to generate.' })

export type DesignGenerationDesignTypeV2 = z.infer<typeof DesignGenerationDesignTypeV2Schema>

export const DesignGenerationDesignTypeNameV2Schema = z
  .enum(['doc', 'presentation'])
  .meta({ description: 'The name of the design type to generate.' })

export type DesignGenerationDesignTypeNameV2 = z.infer<
  typeof DesignGenerationDesignTypeNameV2Schema
>

export const DesignGenerationDesignTypeInputV2Schema = z
  .object({
    type: DesignGenerationDesignTypeV2Schema,
    name: DesignGenerationDesignTypeNameV2Schema,
  })
  .meta({ description: 'The preset Canva design type to generate.' })

export type DesignGenerationDesignTypeInputV2 = z.infer<
  typeof DesignGenerationDesignTypeInputV2Schema
>

export const DesignGenerationOutlineSectionV2Schema = z
  .object({
    title: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The slide title.', examples: ['The problem'] }),
    description: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description: 'A short description of what the slide should cover.',
        examples: ['Rooftop solar installations still take more than six weeks to quote.'],
      })
      .exactOptional(),
    points: z
      .array(z.string().min(1).max(1000))
      .max(50)
      .meta({ description: 'Optional individual points the slide should make.' })
      .exactOptional(),
  })
  .meta({ description: 'One slide in a presentation outline.' })

export type DesignGenerationOutlineSectionV2 = z.infer<
  typeof DesignGenerationOutlineSectionV2Schema
>

export const DesignGenerationOutlineV2Schema = z
  .object({ sections: z.array(DesignGenerationOutlineSectionV2Schema).min(1).max(100) })
  .meta({ description: 'The ordered slide structure for a generated presentation.' })

export type DesignGenerationOutlineV2 = z.infer<typeof DesignGenerationOutlineV2Schema>

export const CreateDesignGenerationJobRequestV2Schema = z
  .object({
    brief: z
      .string()
      .min(1)
      .max(5000)
      .meta({
        description:
          'A description of the design to generate, including its subject, purpose,\nrequired wording, tone, and visual direction.',
        examples: [
          'A 3-slide pitch deck for a solar-panel startup with an energetic, modern, blue-and-white visual direction.',
        ],
      }),
    design_type: DesignGenerationDesignTypeInputV2Schema.meta({
      description: 'The preset Canva design type to generate. Supports `doc` and `presentation`.',
    }),
    outline: DesignGenerationOutlineV2Schema.meta({
      description:
        'The slide structure to follow. This property is supported only when\n`design_type.name` is `presentation`.',
    }).exactOptional(),
  })
  .meta({
    description: 'The brief, design type, and optional presentation outline for generation.',
  })

export type CreateDesignGenerationJobRequestV2 = z.infer<
  typeof CreateDesignGenerationJobRequestV2Schema
>

export const DesignGenerationJobStatusV2Schema = z
  .enum(['failed', 'in_progress', 'success'])
  .meta({
    description:
      'The public status of the job. `result` is present only for `success`, and\n`error` is present only for `failed`.',
  })

export type DesignGenerationJobStatusV2 = z.infer<typeof DesignGenerationJobStatusV2Schema>

export const DesignGenerationJobResultV2Schema = z
  .object({ design: DesignSummarySchema })
  .meta({ description: 'Present only when the job status is `success`.' })

export type DesignGenerationJobResultV2 = z.infer<typeof DesignGenerationJobResultV2Schema>

export const DesignGenerationJobErrorCodeV2Schema = z
  .enum(['content_not_allowed', 'generation_failed'])
  .meta({ description: 'The reason the design generation job failed.' })

export type DesignGenerationJobErrorCodeV2 = z.infer<typeof DesignGenerationJobErrorCodeV2Schema>

export const DesignGenerationJobErrorV2Schema = z
  .object({
    code: DesignGenerationJobErrorCodeV2Schema,
    message: z.string().meta({ description: 'A human-readable description of what went wrong.' }),
  })
  .meta({ description: 'Details about a failed design generation job.' })

export type DesignGenerationJobErrorV2 = z.infer<typeof DesignGenerationJobErrorV2Schema>

export const DesignGenerationJobV2Schema = z
  .object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({
        description: 'The public design generation job ID.',
        examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
      }),
    status: DesignGenerationJobStatusV2Schema,
    result: DesignGenerationJobResultV2Schema.exactOptional(),
    error: DesignGenerationJobErrorV2Schema.exactOptional(),
  })
  .meta({ description: 'The status and result of a public design generation job.' })

export type DesignGenerationJobV2 = z.infer<typeof DesignGenerationJobV2Schema>

export const CreateDesignGenerationJobResponseV2Schema = z.object({
  job: DesignGenerationJobV2Schema,
})

export type CreateDesignGenerationJobResponseV2 = z.infer<
  typeof CreateDesignGenerationJobResponseV2Schema
>

export const GetDesignGenerationJobResponseV2Schema = z.object({ job: DesignGenerationJobV2Schema })

export type GetDesignGenerationJobResponseV2 = z.infer<
  typeof GetDesignGenerationJobResponseV2Schema
>

export const DesignImportMetadataSchema = z
  .object({
    title_base64: z
      .string()
      .min(1)
      .meta({
        description:
          'The design\'s title, encoded in Base64.\n\nThe maximum length of a design title in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows titles containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Design 😍" Base64 encoded\nis `TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ==`.',
        examples: ['TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ=='],
      }),
    mime_type: z
      .string()
      .meta({
        description:
          'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
        examples: ['application/pdf'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata about the design that you include as a header parameter when importing a design.',
  })

export type DesignImportMetadata = z.infer<typeof DesignImportMetadataSchema>

export const DesignImportStatusSchema = z
  .enum(['failed', 'in_progress', 'success'])
  .meta({ description: 'The status of the design import job.', examples: ['success'] })

export type DesignImportStatus = z.infer<typeof DesignImportStatusSchema>

export const DesignImportJobResultSchema = z.object({
  designs: z
    .array(DesignSummarySchema)
    .meta({
      description:
        'A list of designs imported from the external file. It usually contains one item.\nImports with a large number of pages or assets are split into multiple designs.',
    }),
})

export type DesignImportJobResult = z.infer<typeof DesignImportJobResultSchema>

export const DesignImportErrorCodeSchema = z
  .enum([
    'design_creation_throttled',
    'design_import_throttled',
    'duplicate_import',
    'internal_error',
    'invalid_file',
    'fetch_failed',
  ])
  .meta({
    description:
      'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
    examples: ['design_creation_throttled'],
  })

export type DesignImportErrorCode = z.infer<typeof DesignImportErrorCodeSchema>

export const DesignImportErrorSchema = z
  .object({
    code: DesignImportErrorCodeSchema,
    message: z
      .string()
      .meta({
        description: 'A human-readable description of what went wrong.',
        examples: ["We're sorry, but the file upload quota has exceeded. Please try again later."],
      }),
  })
  .meta({ description: 'If the import job fails, this object provides details about the error.' })

export type DesignImportError = z.infer<typeof DesignImportErrorSchema>

export const DesignImportJobSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({
        description: 'The ID of the design import job.',
        examples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'],
      }),
    status: DesignImportStatusSchema,
    result: DesignImportJobResultSchema.exactOptional(),
    error: DesignImportErrorSchema.exactOptional(),
  })
  .meta({ description: 'The status of the design import job.' })

export type DesignImportJob = z.infer<typeof DesignImportJobSchema>

export const CreateDesignImportJobResponseSchema = z.object({ job: DesignImportJobSchema })

export type CreateDesignImportJobResponse = z.infer<typeof CreateDesignImportJobResponseSchema>

export const GetDesignImportJobResponseSchema = z.object({ job: DesignImportJobSchema })

export type GetDesignImportJobResponse = z.infer<typeof GetDesignImportJobResponseSchema>

export const CreateUrlImportJobRequestSchema = z.object({
  title: z
    .string()
    .min(1)
    .max(255)
    .meta({ description: 'A title for the design.', examples: ['My Awesome Design'] }),
  url: z
    .string()
    .min(1)
    .max(2048)
    .meta({
      description:
        'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
    }),
  mime_type: z
    .string()
    .min(1)
    .max(100)
    .meta({
      description:
        'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
      examples: ['application/vnd.apple.keynote'],
    })
    .exactOptional(),
})

export type CreateUrlImportJobRequest = z.infer<typeof CreateUrlImportJobRequestSchema>

export const CreateUrlImportJobResponseSchema = z.object({ job: DesignImportJobSchema })

export type CreateUrlImportJobResponse = z.infer<typeof CreateUrlImportJobResponseSchema>

export const GetUrlImportJobResponseSchema = z.object({ job: DesignImportJobSchema })

export type GetUrlImportJobResponse = z.infer<typeof GetUrlImportJobResponseSchema>

export const ImageSourceSchema = z
  .object({
    asset_id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({
        description:
          "The ID of an image asset in the user's Canva account.\n\nThe asset must be one of the following image types: `png`, `jpeg`, `gif`,\n`webp`, `heic`, `heif`, `avif`, `tiff`, `jp2`, `jpx`, `jpm`, or `jxr`. Video\nassets are not supported.",
        examples: ['Msd59349ff'],
      }),
  })
  .meta({ description: 'The image to convert into a design.' })

export type ImageSource = z.infer<typeof ImageSourceSchema>

export const CreateImageToDesignImportJobRequestSchema = z.object({
  image: ImageSourceSchema,
  title: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description: 'A title for the created design. If not provided, Canva generates a title.',
      examples: ['My Image Design'],
    })
    .exactOptional(),
})

export type CreateImageToDesignImportJobRequest = z.infer<
  typeof CreateImageToDesignImportJobRequestSchema
>

export const ImageToDesignImportJobResultSchema = z.object({ design: DesignSummarySchema })

export type ImageToDesignImportJobResult = z.infer<typeof ImageToDesignImportJobResultSchema>

export const ImageToDesignImportErrorCodeSchema = z
  .enum([
    'bad_input',
    'moderation_error',
    'quota_exceeded',
    'design_creation_throttled',
    'internal_error',
  ])
  .meta({
    description:
      'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
    examples: ['bad_input'],
  })

export type ImageToDesignImportErrorCode = z.infer<typeof ImageToDesignImportErrorCodeSchema>

export const ImageToDesignImportErrorSchema = z
  .object({
    code: ImageToDesignImportErrorCodeSchema,
    message: z
      .string()
      .meta({
        description: 'A human-readable description of what went wrong.',
        examples: ['The image could not be converted into a design.'],
      }),
  })
  .meta({ description: 'If the import job fails, this object provides details about the error.' })

export type ImageToDesignImportError = z.infer<typeof ImageToDesignImportErrorSchema>

export const ImageToDesignImportJobSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({
        description: 'The ID of the image-to-design import job.',
        examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
      }),
    status: DesignImportStatusSchema,
    result: ImageToDesignImportJobResultSchema.exactOptional(),
    error: ImageToDesignImportErrorSchema.exactOptional(),
  })
  .meta({ description: 'The status and result of an image-to-design import job.' })

export type ImageToDesignImportJob = z.infer<typeof ImageToDesignImportJobSchema>

export const CreateImageToDesignImportJobResponseSchema = z.object({
  job: ImageToDesignImportJobSchema,
})

export type CreateImageToDesignImportJobResponse = z.infer<
  typeof CreateImageToDesignImportJobResponseSchema
>

export const GetImageToDesignImportJobResponseSchema = z.object({
  job: ImageToDesignImportJobSchema,
})

export type GetImageToDesignImportJobResponse = z.infer<
  typeof GetImageToDesignImportJobResponseSchema
>

export const FeatureQuotaExceededErrorSchema = z
  .intersection(
    ErrorSchema,
    z.object({
      upsell_url: z
        .string()
        .meta({
          description:
            'URL to redirect users to upgrade their Canva account and reset their quota.',
        }),
    }),
  )
  .meta({ description: 'Feature quota exceeded' })

export type FeatureQuotaExceededError = z.infer<typeof FeatureQuotaExceededErrorSchema>

export const OauthErrorSchema = z.object({
  error: ErrorCodeSchema,
  error_description: z
    .string()
    .meta({ description: 'A human-readable description of what went wrong.' }),
})

export type OauthError = z.infer<typeof OauthErrorSchema>

export const ExportQualitySchema = z
  .enum(['regular', 'pro'])
  .default('regular')
  .meta({ description: 'Specifies the export quality of the design.' })

export type ExportQuality = z.infer<typeof ExportQualitySchema>

export const ExportPageSizeSchema = z
  .enum(['a4', 'a3', 'letter', 'legal'])
  .default('a4')
  .meta({
    description:
      'The paper size of the export PDF file. The `size` attribute is only supported for Documents (Canva Docs).',
    examples: ['a4'],
  })

export type ExportPageSize = z.infer<typeof ExportPageSizeSchema>

export const PdfExportFormatSchema = z
  .object({
    type: z.literal('pdf'),
    export_quality: ExportQualitySchema.exactOptional(),
    size: ExportPageSizeSchema.exactOptional(),
    pages: z
      .array(z.int32().min(1))
      .meta({
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Export the design as a PDF. Providing a paper size is optional.' })

export type PdfExportFormat = z.infer<typeof PdfExportFormatSchema>

export const JpgExportFormatSchema = z
  .object({
    type: z.literal('jpg'),
    export_quality: ExportQualitySchema.exactOptional(),
    quality: z
      .int32()
      .min(1)
      .max(100)
      .meta({
        description:
          'For the `jpg` type, the `quality` of the exported JPEG determines how compressed the exported file should be. A _low_ `quality` value will create a file with a smaller file size, but the resulting file will have pixelated artifacts when compared to a file created with a _high_ `quality` value.',
        examples: [80],
      }),
    height: z
      .int32()
      .min(40)
      .max(25000)
      .meta({
        description:
          "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        examples: [400],
      })
      .exactOptional(),
    width: z
      .int32()
      .min(40)
      .max(25000)
      .meta({
        description:
          "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        examples: [400],
      })
      .exactOptional(),
    pages: z
      .array(z.int32().min(1))
      .meta({
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Export the design as a JPEG. Compression quality must be provided. Height or width (or both)\nmay be specified, otherwise the file will be exported at it's default size.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
  })

export type JpgExportFormat = z.infer<typeof JpgExportFormatSchema>

export const PngExportFormatSchema = z
  .object({
    type: z.literal('png'),
    export_quality: ExportQualitySchema.exactOptional(),
    height: z
      .int32()
      .min(40)
      .max(25000)
      .meta({
        description:
          "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        examples: [400],
      })
      .exactOptional(),
    width: z
      .int32()
      .min(40)
      .max(25000)
      .meta({
        description:
          "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        examples: [400],
      })
      .exactOptional(),
    lossless: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If set to `true` (default), the PNG is exported without compression.\n\nIf set to `false`, the PNG is compressed using a lossy compression algorithm.\n\nAVAILABILITY: Lossy PNG compression is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `false`, the export operation will fail.',
      })
      .exactOptional(),
    transparent_background: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If set to `true`, the PNG is exported with a transparent background.\n\nAVAILABILITY: This option is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `true`, the export operation will fail.',
      })
      .exactOptional(),
    as_single_image: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When `true`, multi-page designs are merged into a single image.\nWhen `false` (default), each page is exported as a separate image.',
      })
      .exactOptional(),
    pages: z
      .array(z.int32().min(1))
      .meta({
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Export the design as a PNG. Height or width (or both) may be specified, otherwise\nthe file will be exported at it's default size. You may also specify whether to export the\nfile losslessly, and whether to export a multi-page design as a single image.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
  })

export type PngExportFormat = z.infer<typeof PngExportFormatSchema>

export const PptxExportFormatSchema = z
  .object({
    type: z.literal('pptx'),
    pages: z
      .array(z.int32().min(1))
      .meta({
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Export the design as a PPTX.' })

export type PptxExportFormat = z.infer<typeof PptxExportFormatSchema>

export const GifExportFormatSchema = z
  .object({
    type: z.literal('gif'),
    export_quality: ExportQualitySchema.exactOptional(),
    height: z
      .int32()
      .min(40)
      .max(25000)
      .meta({
        description:
          "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        examples: [400],
      })
      .exactOptional(),
    width: z
      .int32()
      .min(40)
      .max(25000)
      .meta({
        description:
          "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        examples: [400],
      })
      .exactOptional(),
    pages: z
      .array(z.int32().min(1))
      .meta({
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Export the design as a GIF. Height or width (or both) may be specified, otherwise the file\nwill be exported at it's default size. Large designs will be scaled down, and aspect ratio\nwill always be maintained.",
  })

export type GifExportFormat = z.infer<typeof GifExportFormatSchema>

export const Mp4ExportQualitySchema = z
  .enum([
    'horizontal_480p',
    'horizontal_720p',
    'horizontal_1080p',
    'horizontal_4k',
    'vertical_480p',
    'vertical_720p',
    'vertical_1080p',
    'vertical_4k',
  ])
  .meta({
    description:
      "The resolution of the exported video, as a target number of pixels. The resolution is one of\n`480p`, `720p`, `1080p` or `4k`.\n\nThe exported video always has the same aspect ratio as the design, which matches creating a\ndownload from the Canva editor. The resolution sets how many pixels to target, and the\ndesign's aspect ratio decides how they're split between width and height, so the\n`horizontal` and `vertical` values of a given resolution produce the same output:\n\n- A 2160x3840 portrait design exported as `horizontal_4k` is 2160x3840, not 3840x2160. The\n  orientation in the value's name doesn't rotate or crop the design.\n- A 1000x2000 design exported as `horizontal_720p` is 678x1357, the 1:2 size closest to the\n  921,600 pixels of 1280x720. Aspect ratios that don't match a standard video size aren't\n  rounded to one.\n- A square design exported as `horizontal_4k` or `vertical_4k` is 2880x2880, the square with\n  the same number of pixels as 3840x2160.",
  })

export type Mp4ExportQuality = z.infer<typeof Mp4ExportQualitySchema>

export const Mp4ExportFormatSchema = z
  .object({
    type: z.literal('mp4'),
    export_quality: ExportQualitySchema.exactOptional(),
    quality: Mp4ExportQualitySchema,
    pages: z
      .array(z.int32().min(1))
      .meta({
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Export the design as an MP4. You must specify the quality of the exported video.',
  })

export type Mp4ExportFormat = z.infer<typeof Mp4ExportFormatSchema>

export const HtmlBundleExportFormatSchema = z
  .object({
    type: z.literal('html_bundle'),
    pages: z
      .array(z.int32().min(1))
      .length(1)
      .meta({
        description:
          'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
        examples: [[1]],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Export the email design as an HTML bundle. An HTML bundle is a zip file that contains an HTML file and the associated assets.',
  })

export type HtmlBundleExportFormat = z.infer<typeof HtmlBundleExportFormatSchema>

export const HtmlStandaloneExportFormatSchema = z
  .object({
    type: z.literal('html_standalone'),
    pages: z
      .array(z.int32().min(1))
      .length(1)
      .meta({
        description:
          'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
        examples: [[1]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Export the email design as a standalone HTML file with hosted assets.' })

export type HtmlStandaloneExportFormat = z.infer<typeof HtmlStandaloneExportFormatSchema>

export const CsvExportFormatSchema = z
  .object({
    type: z.literal('csv'),
    pages: z
      .array(z.int32().min(1))
      .meta({
        description:
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Export the design as a CSV file. CSV export is only available for designs that contain\ntabular data, such as Canva Sheets.',
  })

export type CsvExportFormat = z.infer<typeof CsvExportFormatSchema>

export const ExportFormatSchema = z
  .xor([
    z.intersection(PdfExportFormatSchema, z.object({ type: z.literal('pdf') })),
    z.intersection(JpgExportFormatSchema, z.object({ type: z.literal('jpg') })),
    z.intersection(PngExportFormatSchema, z.object({ type: z.literal('png') })),
    z.intersection(PptxExportFormatSchema, z.object({ type: z.literal('pptx') })),
    z.intersection(GifExportFormatSchema, z.object({ type: z.literal('gif') })),
    z.intersection(Mp4ExportFormatSchema, z.object({ type: z.literal('mp4') })),
    z.intersection(HtmlBundleExportFormatSchema, z.object({ type: z.literal('html_bundle') })),
    z.intersection(
      HtmlStandaloneExportFormatSchema,
      z.object({ type: z.literal('html_standalone') }),
    ),
    z.intersection(CsvExportFormatSchema, z.object({ type: z.literal('csv') })),
  ])
  .meta({ description: 'Details about the desired export format.' })

export type ExportFormat = z.infer<typeof ExportFormatSchema>

export const CreateDesignExportJobRequestSchema = z
  .object({
    design_id: z.string().meta({ description: 'The design ID.' }),
    format: ExportFormatSchema,
  })
  .meta({
    description:
      'Body parameters for starting an export job for a design.\nIt must include a design ID, and one of the supported export formats.',
    examples: [{ design_id: 'DAVZr1z5464', format: { type: 'pdf', size: 'a4', pages: [2, 3, 4] } }],
  })

export type CreateDesignExportJobRequest = z.infer<typeof CreateDesignExportJobRequestSchema>

export const DesignExportStatusSchema = z
  .enum(['failed', 'in_progress', 'success'])
  .meta({
    description:
      'The export status of the job. A newly created job will be `in_progress` and will eventually\nbecome `success` or `failed`.',
  })

export type DesignExportStatus = z.infer<typeof DesignExportStatusSchema>

export const ExportErrorCodeSchema = z
  .enum(['license_required', 'approval_required', 'internal_failure'])
  .meta({ description: 'If the export failed, this specifies the reason why it failed.' })

export type ExportErrorCode = z.infer<typeof ExportErrorCodeSchema>

export const ExportErrorSchema = z
  .object({
    code: ExportErrorCodeSchema,
    message: z.string().meta({ description: 'A human-readable description of what went wrong.' }),
  })
  .meta({ description: 'If the export fails, this object provides details about the error.' })

export type ExportError = z.infer<typeof ExportErrorSchema>

export const ExportJobSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The export job ID.',
        examples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'],
      }),
    status: DesignExportStatusSchema,
    urls: z
      .array(z.string())
      .meta({
        description:
          'Download URL(s) for the completed export job. These URLs expire after 24 hours.\n\nDepending on the design type and export format, there is a download URL for each page in the design. The list is sorted by page order.',
        examples: [['https://export-download.canva.com/...']],
      })
      .exactOptional(),
    error: ExportErrorSchema.exactOptional(),
  })
  .meta({ description: 'The status of the export job.' })

export type ExportJob = z.infer<typeof ExportJobSchema>

export const CreateDesignExportJobResponseSchema = z.object({ job: ExportJobSchema })

export type CreateDesignExportJobResponse = z.infer<typeof CreateDesignExportJobResponseSchema>

export const PrintPartnerExportDimensionsUnitsSchema = z
  .enum(['px', 'in', 'cm', 'mm'])
  .default('px')
  .meta({ description: 'The units of the dimensions. If no units are specified, pixels are used.' })

export type PrintPartnerExportDimensionsUnits = z.infer<
  typeof PrintPartnerExportDimensionsUnitsSchema
>

export const PrintPartnerExportDimensionsSchema = z
  .object({
    width: z
      .number()
      .min(1)
      .meta({
        description:
          "The width of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      })
      .exactOptional(),
    height: z
      .number()
      .min(1)
      .meta({
        description:
          "The height of the exported image.  Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      })
      .exactOptional(),
    units: PrintPartnerExportDimensionsUnitsSchema.exactOptional(),
  })
  .meta({
    description:
      'Dimensions of the export in the specified units. The design dimensions must be\nwithin a scale factor of 0.3 and 3 of the requested export dimensions.',
  })

export type PrintPartnerExportDimensions = z.infer<typeof PrintPartnerExportDimensionsSchema>

export const PrintPartnerPdfExportFormatSchema = z
  .object({
    type: z.literal('pdf'),
    bleed: z
      .int32()
      .min(0)
      .max(150000)
      .default(3000)
      .meta({
        description:
          'The size of the bleed that should be added to the design. The units of the bleed must be microns. This should match the bleed value used when creating the design with the [Create print partner design API](https://www.canva.dev/docs/apps/rest-apis/reference/print-partner/create-print-partner-design/). Use 0 for no bleed. If bleed is not specified, a default of 3000 microns is used.',
      })
      .exactOptional(),
    crop_marks: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether crop marks should be added to the image.' })
      .exactOptional(),
    cmyk: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the PDF color space should be converted to CMYK.' })
      .exactOptional(),
    pdfx: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the PDF standard should be updated to PDF/X, a printer friendly\nstandard.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Export the design as a Print-quality PDF.' })

export type PrintPartnerPdfExportFormat = z.infer<typeof PrintPartnerPdfExportFormatSchema>

export const PrintPartnerJpgExportFormatSchema = z
  .object({ type: z.literal('jpg') })
  .meta({ description: 'Export the design as a print-quality JPEG.' })

export type PrintPartnerJpgExportFormat = z.infer<typeof PrintPartnerJpgExportFormatSchema>

export const PrintPartnerPngExportFormatSchema = z
  .object({ type: z.literal('png') })
  .meta({ description: 'Export the design as a print-quality PNG.' })

export type PrintPartnerPngExportFormat = z.infer<typeof PrintPartnerPngExportFormatSchema>

export const PrintPartnerExportFormatSchema = z
  .xor([
    z.intersection(PrintPartnerPdfExportFormatSchema, z.object({ type: z.literal('pdf') })),
    z.intersection(PrintPartnerJpgExportFormatSchema, z.object({ type: z.literal('jpg') })),
    z.intersection(PrintPartnerPngExportFormatSchema, z.object({ type: z.literal('png') })),
  ])
  .meta({ description: 'Details about the desired export format.' })

export type PrintPartnerExportFormat = z.infer<typeof PrintPartnerExportFormatSchema>

export const CreatePrintPartnerDesignExportJobRequestSchema = z
  .object({
    design_id: z.string().meta({ description: 'The design ID.' }),
    dimensions: PrintPartnerExportDimensionsSchema.exactOptional(),
    format: PrintPartnerExportFormatSchema,
    pages: z
      .array(z.int32().min(1))
      .meta({
        description:
          "To specify which pages to export in a multi-page design, provide the page\nnumbers as an array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        examples: [[2, 3, 4]],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type CreatePrintPartnerDesignExportJobRequest = z.infer<
  typeof CreatePrintPartnerDesignExportJobRequestSchema
>

export const CreatePrintPartnerDesignExportJobResponseSchema = z.object({ job: ExportJobSchema })

export type CreatePrintPartnerDesignExportJobResponse = z.infer<
  typeof CreatePrintPartnerDesignExportJobResponseSchema
>

export const GetDesignExportJobResponseSchema = z.object({ job: ExportJobSchema })

export type GetDesignExportJobResponse = z.infer<typeof GetDesignExportJobResponseSchema>

export const ExportHeightSchema = z
  .int32()
  .min(40)
  .max(25000)
  .meta({
    description:
      "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
    examples: [400],
  })

export type ExportHeight = z.infer<typeof ExportHeightSchema>

export const ExportWidthSchema = z
  .int32()
  .min(40)
  .max(25000)
  .meta({
    description:
      "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
    examples: [400],
  })

export type ExportWidth = z.infer<typeof ExportWidthSchema>

export const FolderItemSortBySchema = z
  .enum([
    'created_ascending',
    'created_descending',
    'modified_ascending',
    'modified_descending',
    'title_ascending',
    'title_descending',
  ])
  .default('modified_descending')

export type FolderItemSortBy = z.infer<typeof FolderItemSortBySchema>

export const FolderItemTypeSchema = z.enum(['design', 'folder', 'image', 'brand_template'])

export type FolderItemType = z.infer<typeof FolderItemTypeSchema>

export const FolderItemPinStatusSchema = z
  .enum(['any', 'pinned'])
  .default('any')
  .meta({ description: 'Filter folder items by their pinned status.' })

export type FolderItemPinStatus = z.infer<typeof FolderItemPinStatusSchema>

export const FolderSchema = z
  .object({
    id: z.string().meta({ description: 'The folder ID.', examples: ['FAF2lZtloor'] }),
    name: z.string().meta({ description: 'The folder name.', examples: ['My awesome holiday'] }),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
        examples: [1377396000],
      }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
        examples: [1692928800],
      }),
    thumbnail: ThumbnailSchema.exactOptional(),
  })
  .meta({ description: 'The folder object, which contains metadata about the folder.' })

export type Folder = z.infer<typeof FolderSchema>

export const GetFolderResponseSchema = z
  .object({ folder: FolderSchema })
  .meta({ description: 'The folder ID.' })

export type GetFolderResponse = z.infer<typeof GetFolderResponseSchema>

export const CreateFolderRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The name of the folder.', examples: ['My awesome holiday'] }),
    parent_folder_id: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          "The folder ID of the parent folder. To create a new folder at the top level of a user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.\nTo create it in their Uploads folder, use `uploads`.",
        examples: ['FAF2lZtloor'],
      }),
  })
  .meta({ description: 'Body parameters for creating a new folder.' })

export type CreateFolderRequest = z.infer<typeof CreateFolderRequestSchema>

export const CreateFolderResponseSchema = z
  .object({ folder: FolderSchema.exactOptional() })
  .meta({ description: 'Details about the new folder.' })

export type CreateFolderResponse = z.infer<typeof CreateFolderResponseSchema>

export const UpdateFolderRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description: 'The folder name, as shown in the Canva UI.',
        examples: ['My awesome holiday'],
      }),
  })
  .meta({ description: "Body parameters for updating the folder's details." })

export type UpdateFolderRequest = z.infer<typeof UpdateFolderRequestSchema>

export const UpdateFolderResponseSchema = z
  .object({ folder: FolderSchema.exactOptional() })
  .meta({ description: 'Details about the updated folder.' })

export type UpdateFolderResponse = z.infer<typeof UpdateFolderResponseSchema>

export const FolderItemSchema = z
  .object({ type: z.literal('folder'), folder: FolderSchema })
  .meta({ description: 'Details about the folder.' })

export type FolderItem = z.infer<typeof FolderItemSchema>

export const DesignItemSchema = z
  .object({ type: z.literal('design'), design: DesignSummarySchema })
  .meta({ description: 'Details about the design.' })

export type DesignItem = z.infer<typeof DesignItemSchema>

export const ImageItemSchema = z
  .object({ type: z.literal('image'), image: AssetSummarySchema })
  .meta({ description: 'Details about the image asset.' })

export type ImageItem = z.infer<typeof ImageItemSchema>

export const BrandTemplateItemSchema = z
  .object({ type: z.literal('brand_template'), brand_template: BrandTemplateSummarySchema })
  .meta({ description: 'Details about the brand template.' })

export type BrandTemplateItem = z.infer<typeof BrandTemplateItemSchema>

export const FolderItemSummarySchema = z
  .xor([
    z.intersection(FolderItemSchema, z.object({ type: z.literal('folder') })),
    z.intersection(DesignItemSchema, z.object({ type: z.literal('design') })),
    z.intersection(ImageItemSchema, z.object({ type: z.literal('image') })),
    z.intersection(BrandTemplateItemSchema, z.object({ type: z.literal('brand_template') })),
  ])
  .meta({ description: 'Details about the folder item.' })

export type FolderItemSummary = z.infer<typeof FolderItemSummarySchema>

export const ListFolderItemsResponseSchema = z
  .object({
    items: z
      .array(FolderItemSummarySchema)
      .meta({ description: 'An array of items in the folder.' }),
    continuation: z
      .string()
      .meta({
        description:
          'If the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A list of the items in a folder.\nIf the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
  })

export type ListFolderItemsResponse = z.infer<typeof ListFolderItemsResponseSchema>

export const MoveFolderItemRequestSchema = z
  .object({
    to_folder_id: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          "The ID of the folder you want to move the item to (the destination folder).\nIf you want to move the item to the top level of a Canva user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.",
        examples: ['FAF2lZtloor'],
      }),
    item_id: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'The ID of the item you want to move. Currently, video assets are not supported.',
        examples: ['Msd59349ff'],
      }),
  })
  .meta({ description: 'Body parameters for moving the folder.' })

export type MoveFolderItemRequest = z.infer<typeof MoveFolderItemRequestSchema>

export const FolderSummarySchema = z
  .object({
    id: z.string().meta({ description: 'The folder ID.', examples: ['FAF2lZtloor'] }),
    title: z
      .string()
      .meta({
        description:
          'The folder name, as shown in the Canva UI. This property is deprecated, so you should\nuse the `name` property instead.',
        examples: ['My awesome holiday'],
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The folder name, as shown in the Canva UI.',
        examples: ['My awesome holiday'],
      }),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
        examples: [1377396000],
      }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
        examples: [1692928800],
      }),
    url: z
      .string()
      .meta({
        description: 'The folder URL.',
        examples: ['https://www.canva.com/folder/FAF2lZtloor'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This object contains some folder metadata. You can retrieve additional metadata\nusing the folder ID and the `/v1/folders/{folderId}` endpoint.',
  })

export type FolderSummary = z.infer<typeof FolderSummarySchema>

export const GroupSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID of the group with permissions to access the design.',
        examples: ['dl9n9SoWoExMsw6Ri1iTg'],
      }),
    display_name: z
      .string()
      .meta({ description: 'The display name of the group.', examples: ['Sales team'] })
      .exactOptional(),
    external: z
      .boolean()
      .meta({
        description:
          "Is the user making the API call (the authenticated user) and the Canva Group\nfrom different Canva Teams?\n\n- When `true`, the user and the group aren't in the same Canva Team.\n- When `false`, the user and the group are in the same Canva Team.",
      }),
  })
  .meta({
    description:
      "Metadata for the Canva Group, consisting of the Group ID,\ndisplay name, and whether it's an external Canva Group.",
  })

export type Group = z.infer<typeof GroupSchema>

export const ImageGenerationAspectRatioSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "The aspect ratio of the generated image. Every aspect ratio is supported by every model\nyou can select with `model`, so the choice of model never limits the aspect ratios you\ncan use. The pixel dimensions of the output depend on the model. The job result reports\nthe actual `width` and `height`. If you omit the aspect ratio, Canva chooses one for the\nimage. Don't rely on a specific default: set the aspect ratio when the shape matters.",
  })

export type ImageGenerationAspectRatio = z.infer<typeof ImageGenerationAspectRatioSchema>

export const ImageGenerationModelSchema = z
  .enum(['craft_v1_2k', 'lucid_origin', 'z_image_turbo'])
  .meta({
    description:
      "The model to use for image generation. We recommend omitting this parameter: Canva\nthen selects the best available model for the request and falls back to another\nmodel if one is temporarily unavailable. Set it only if you need a specific model's\noutput. If the requested model can't serve the request, the job fails. Canva never\nuses a different model to serve the request.\n\nThe model strengths below are based on Canva's evaluations. Results vary by\nprompt, so test with your own prompts before pinning a model.",
  })

export type ImageGenerationModel = z.infer<typeof ImageGenerationModelSchema>

export const NoneImageGenerationAssetUploadSchema = z
  .object({ type: z.literal('none') })
  .meta({
    description: "Don't save the generated image. The result contains only its download URL.",
  })

export type NoneImageGenerationAssetUpload = z.infer<typeof NoneImageGenerationAssetUploadSchema>

export const UploadImageGenerationAssetUploadSchema = z
  .object({
    type: z.literal('upload'),
    asset_name: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description:
          "A name for the image asset. Canva doesn't localize this value, so provide a name in\nthe user's language. If omitted, Canva generates a name for the asset.",
        examples: ['Red apple on a wooden table'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Save the generated image as an image asset in the user's Canva account. The asset appears\nin the user's Uploads, and the generated image in the result includes the `asset`\nalongside its download `url`.",
  })

export type UploadImageGenerationAssetUpload = z.infer<
  typeof UploadImageGenerationAssetUploadSchema
>

export const ImageGenerationAssetUploadSchema = z
  .xor([
    z.intersection(NoneImageGenerationAssetUploadSchema, z.object({ type: z.literal('none') })),
    z.intersection(UploadImageGenerationAssetUploadSchema, z.object({ type: z.literal('upload') })),
  ])
  .meta({
    description:
      "Whether to save the generated image as an image asset in the user's Canva account.\nOmitting `asset_upload` (or using `type: none`) returns only a download URL.\n\nSaving the asset (`type: upload`) requires a user access token.",
  })

export type ImageGenerationAssetUpload = z.infer<typeof ImageGenerationAssetUploadSchema>

export const CreateImageGenerationJobRequestSchema = z.object({
  prompt: z
    .string()
    .min(1)
    .max(10000)
    .meta({ description: 'A plain-text description of the image to generate.' }),
  aspect_ratio: ImageGenerationAspectRatioSchema.exactOptional(),
  model: ImageGenerationModelSchema.exactOptional(),
  idempotency_key: z
    .uuid()
    .meta({
      description:
        'A key to make create requests idempotent. Retrying with the same key returns the\noriginal job without creating a duplicate, even if the other request parameters\ndiffer. Keys are held for 24 hours from job creation.',
      examples: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
  asset_upload: ImageGenerationAssetUploadSchema.exactOptional(),
})

export type CreateImageGenerationJobRequest = z.infer<typeof CreateImageGenerationJobRequestSchema>

export const ImageGenerationJobStatusSchema = z
  .enum(['failed', 'in_progress', 'success'])
  .meta({
    description:
      "The status of the image generation job. A newly created job will be `in_progress` and\nwill eventually become `success` or `failed`. If the status is `success`, the job's\n`result` is present.",
  })

export type ImageGenerationJobStatus = z.infer<typeof ImageGenerationJobStatusSchema>

export const GeneratedImageSchema = z
  .object({
    url: z
      .string()
      .meta({
        description:
          'A download URL for the generated image. The download URL is only valid for 24\nhours.',
      }),
    asset: AssetSummarySchema.meta({
      description:
        "The image asset the generated image was saved as. Only present if the job was created\nwith `asset_upload` set to `type: upload` and the asset still exists (for example, it's\nabsent if the user has since deleted the asset).",
    }).exactOptional(),
    width: z
      .int32()
      .meta({ description: 'The width of the generated image in pixels.', examples: [1024] }),
    height: z
      .int32()
      .meta({ description: 'The height of the generated image in pixels.', examples: [1024] }),
  })
  .meta({ description: 'A generated image.' })

export type GeneratedImage = z.infer<typeof GeneratedImageSchema>

export const ImageGenerationJobResultSchema = z
  .object({ image: GeneratedImageSchema })
  .meta({
    description: 'Result of the image generation job. Only present if job status is `success`.',
  })

export type ImageGenerationJobResult = z.infer<typeof ImageGenerationJobResultSchema>

export const ImageGenerationErrorCodeSchema = z
  .enum(['unsafe_input', 'timeout', 'model_not_available', 'model_retired', 'internal_error'])
  .meta({ description: 'Error code indicating what went wrong with the image generation.' })

export type ImageGenerationErrorCode = z.infer<typeof ImageGenerationErrorCodeSchema>

export const ImageGenerationErrorSchema = z
  .object({
    code: ImageGenerationErrorCodeSchema,
    message: z.string().meta({ description: 'A human-readable description of what went wrong.' }),
  })
  .meta({
    description:
      'If the image generation job fails, this object provides details about the error. Only present if status is `failed`.',
  })

export type ImageGenerationError = z.infer<typeof ImageGenerationErrorSchema>

export const ImageGenerationJobSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({ description: 'The image generation job ID.' }),
    status: ImageGenerationJobStatusSchema,
    result: ImageGenerationJobResultSchema.exactOptional(),
    error: ImageGenerationErrorSchema.exactOptional(),
  })
  .meta({
    description:
      "Details about the image generation job. If the job status is `success`, the job's\n`result` is present.",
  })

export type ImageGenerationJob = z.infer<typeof ImageGenerationJobSchema>

export const ImageGenerationModelExpirySchema = z
  .object({
    model: ImageGenerationModelSchema,
    expires_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the model stops being available, as a Unix timestamp (in seconds since the Unix\nEpoch).',
        examples: [1798761600],
      }),
  })
  .meta({
    description:
      "Notice that the `model` requested is scheduled for retirement. Only present when the\nrequest pins a model that has an expiry time. From the expiry time, new jobs that pin the\nmodel fail with the `model_retired` error code and don't include this notice. Canva doesn't\nguarantee a minimum notice period, so handle this notice as soon as it appears: switch to a\ndifferent model, or omit `model` to let Canva select one.",
  })

export type ImageGenerationModelExpiry = z.infer<typeof ImageGenerationModelExpirySchema>

export const CreateImageGenerationJobResponseSchema = z.object({
  job: ImageGenerationJobSchema,
  model_expiry: ImageGenerationModelExpirySchema.exactOptional(),
})

export type CreateImageGenerationJobResponse = z.infer<
  typeof CreateImageGenerationJobResponseSchema
>

export const GetImageGenerationJobResponseSchema = z.object({ job: ImageGenerationJobSchema })

export type GetImageGenerationJobResponse = z.infer<typeof GetImageGenerationJobResponseSchema>

export const BackgroundRemovalImageTransformationSchema = z
  .object({
    type: z
      .literal('background_removal')
      .meta({
        description:
          'The type of transformation to apply. Currently, the only supported value is\n`background_removal`.',
        examples: ['background_removal'],
      }),
  })
  .meta({
    description:
      'Removes the background from an image, keeping the foreground subject. The resulting\nimage has a transparent background. This transformation takes no parameters.\n\nThe output image is limited to a maximum of 25 megapixels. If the source image is\nlarger, the output image is scaled down to stay within this limit.\n\nRequires the user to have the `background_removal` capability. To check this before\ncreating a job, use the\n[Get user capabilities API](https://www.canva.dev/docs/apps/rest-apis/reference/users/get-user-capabilities/).',
  })

export type BackgroundRemovalImageTransformation = z.infer<
  typeof BackgroundRemovalImageTransformationSchema
>

export const ImageTransformationTypeSchema = z
  .xor([
    z.intersection(
      BackgroundRemovalImageTransformationSchema,
      z.object({ type: z.literal('background_removal') }),
    ),
  ])
  .meta({
    description:
      'A transformation to apply to the image asset. Each transformation type is identified\nby its `type` value and declares its own parameters; `background_removal` takes no\nparameters.',
  })

export type ImageTransformationType = z.infer<typeof ImageTransformationTypeSchema>

export const CreateImageTransformationJobRequestSchema = z.object({
  asset_id: z
    .string()
    .regex(/^[a-zA-Z0-9_-]{1,50}$/)
    .meta({
      description:
        "The ID of the source asset to transform. The asset must be an image asset;\nreferencing any other asset type (such as a video) fails with an\n`unsupported_content_type` error.\n\nThe asset must also have finished uploading. An asset that is still uploading has no\nimage to transform yet and fails with an `asset_not_ready` error. If you've just\ncreated the asset, poll its upload job — for example with the\n[Get asset upload job](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-asset-upload-job/)\nendpoint — until it returns a `success` status before starting a transformation.",
      examples: ['Msd59349ff'],
    }),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        "A name for the new image asset that the job produces. Canva doesn't localize this\nvalue, so provide a name in the user's language. When omitted, the new asset inherits\nthe name of the source asset.",
      examples: ['My Awesome Upload with the background removed'],
    })
    .exactOptional(),
  transformations: z
    .array(ImageTransformationTypeSchema)
    .min(1)
    .max(20)
    .meta({
      description:
        "The transformations to apply, in order. Must contain at least one transformation.\nEach transformation is stacked on the result of the previous one. The job's result\nis a single new image asset with all of the transformations applied; intermediate\nresults are not returned.",
    }),
  idempotency_key: z
    .uuid()
    .meta({
      description:
        "A key that makes the request idempotent. If you retry a request with the same key,\nthe API returns the original job instead of starting a new transformation, even if\nthe other request parameters differ. Canva keeps each key for 24 hours after the job\nis created. If you don't specify a key, each request starts a new job.",
      examples: ['550e8400-e29b-41d4-a716-446655440000'],
    })
    .exactOptional(),
})

export type CreateImageTransformationJobRequest = z.infer<
  typeof CreateImageTransformationJobRequestSchema
>

export const ImageTransformationJobStatusSchema = z
  .enum(['failed', 'in_progress', 'success'])
  .meta({
    description:
      "The status of the image transformation job. A newly created job will be `in_progress`\nand will eventually become `success` or `failed`. A job may also complete\nimmediately, returning `success` or `failed` from job creation. If the status is\n`success`, the job's `result` is present.",
  })

export type ImageTransformationJobStatus = z.infer<typeof ImageTransformationJobStatusSchema>

export const ImageTransformationJobResultSchema = z
  .object({
    asset: AssetSchema.meta({
      description: 'The new image asset produced by applying all of the requested transformations.',
    }),
    url: z
      .string()
      .meta({
        description:
          "A URL for retrieving the transformed image at full resolution.\nThis URL is temporary and includes a query string that's required for retrieving the\nimage. To get a new URL, call the\n[Get image transformation job](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/)\nAPI again.\n\nOnly present if the user is allowed to access the transformed image at full\nresolution. For example, it's omitted if the source asset contains premium content\nthat the user doesn't have a license for.",
        examples: ['https://media-private.canva.com/Vczz9/zF9vzVtdADc/1/p.png?<query-string>'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Result of the image transformation job. Only present if the job status is `success`.',
  })

export type ImageTransformationJobResult = z.infer<typeof ImageTransformationJobResultSchema>

export const ImageTransformationErrorCodeSchema = z
  .enum(['no_foreground_found', 'quota_exceeded', 'internal_error'])
  .meta({ description: 'Error code indicating what went wrong with the image transformation.' })

export type ImageTransformationErrorCode = z.infer<typeof ImageTransformationErrorCodeSchema>

export const ImageTransformationErrorSchema = z
  .object({
    code: ImageTransformationErrorCodeSchema,
    message: z.string().meta({ description: 'A human-readable description of what went wrong.' }),
  })
  .meta({
    description:
      'If the image transformation job fails, this object provides details about the error.\nOnly present if the job status is `failed`.',
  })

export type ImageTransformationError = z.infer<typeof ImageTransformationErrorSchema>

export const ImageTransformationJobSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({
        description:
          'The image transformation job ID. Only present if the job status is `in_progress`.\nA job that completes immediately returns its `result` or `error` directly and has\nno ID to poll.',
      })
      .exactOptional(),
    status: ImageTransformationJobStatusSchema,
    result: ImageTransformationJobResultSchema.exactOptional(),
    error: ImageTransformationErrorSchema.exactOptional(),
  })
  .meta({
    description:
      "Details about the image transformation job. If the job status is `success`, the job's\n`result` is present.",
  })

export type ImageTransformationJob = z.infer<typeof ImageTransformationJobSchema>

export const CreateImageTransformationJobResponseSchema = z.object({
  job: ImageTransformationJobSchema,
})

export type CreateImageTransformationJobResponse = z.infer<
  typeof CreateImageTransformationJobResponseSchema
>

export const GetImageTransformationJobResponseSchema = z.object({
  job: ImageTransformationJobSchema,
})

export type GetImageTransformationJobResponse = z.infer<
  typeof GetImageTransformationJobResponseSchema
>

export const JsonWebKeySetSchema = z.object({
  keys: z
    .array(JsonWebKeySchema)
    .meta({ description: 'An array of JSON Web Key values. The order of keys has no meaning.' }),
})

export type JsonWebKeySet = z.infer<typeof JsonWebKeySetSchema>

export const DesignMergeSourceForInsertPagesOperationSchema = z
  .object({
    type: z
      .literal('design')
      .meta({ description: 'The type of source to insert pages from.', examples: ['design'] }),
    design_id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({ description: 'The ID of the source design.', examples: ['DAFVztcvd9z'] }),
    page_numbers: z
      .array(z.int32().min(1))
      .min(1)
      .meta({
        description:
          'One-based page numbers to insert from the source design. If omitted, all pages from the design are inserted.',
        examples: [[1, 2]],
      })
      .exactOptional(),
  })
  .meta({ description: 'A design source from which pages are inserted.' })

export type DesignMergeSourceForInsertPagesOperation = z.infer<
  typeof DesignMergeSourceForInsertPagesOperationSchema
>

export const MergeSourceForInsertPagesOperationSchema = z.xor([
  z.intersection(
    DesignMergeSourceForInsertPagesOperationSchema,
    z.object({ type: z.literal('design') }),
  ),
])

export type MergeSourceForInsertPagesOperation = z.infer<
  typeof MergeSourceForInsertPagesOperationSchema
>

export const InsertPagesDesignMergeOperationSchema = z
  .object({
    type: z
      .literal('insert_pages')
      .meta({ description: 'The type of merge operation.', examples: ['insert_pages'] }),
    source: MergeSourceForInsertPagesOperationSchema,
    after_page_number: z
      .int32()
      .min(0)
      .meta({
        description:
          'Insert after this one-based page number in the evolving target layout. Use 0 to insert at the beginning, and the default is inserting at the end (append).\n',
        examples: [2],
      })
      .exactOptional(),
  })
  .meta({ description: 'Inserts pages from a source design into the target design.' })

export type InsertPagesDesignMergeOperation = z.infer<typeof InsertPagesDesignMergeOperationSchema>

export const MovePagesDesignMergeOperationSchema = z
  .object({
    type: z
      .literal('move_pages')
      .meta({ description: 'The type of merge operation.', examples: ['move_pages'] }),
    from_page_numbers: z
      .array(z.int32().min(1))
      .min(1)
      .meta({
        description:
          'One-based number of the pages to move (evaluated at the time this operation runs). Pages are moved in order.',
        examples: [[1, 3]],
      }),
    to_after_page_number: z
      .int32()
      .min(0)
      .meta({
        description:
          'Destination position: insert the moved pages after this one-based page number. Use 0 to move to the beginning.\n',
        examples: [2],
      }),
  })
  .meta({ description: 'Moves pages within the target design to a new position.' })

export type MovePagesDesignMergeOperation = z.infer<typeof MovePagesDesignMergeOperationSchema>

export const DeletePagesDesignMergeOperationSchema = z
  .object({
    type: z
      .literal('delete_pages')
      .meta({ description: 'The type of merge operation.', examples: ['delete_pages'] }),
    page_numbers: z
      .array(z.int32().min(1))
      .min(1)
      .meta({
        description:
          'One-based numbers of the pages to delete (evaluated at the time this operation runs). Pages are deleted in reverse order to maintain page numbers.',
        examples: [[2, 4]],
      }),
  })
  .meta({ description: 'Deletes pages from the target design.' })

export type DeletePagesDesignMergeOperation = z.infer<typeof DeletePagesDesignMergeOperationSchema>

export const DesignMergeOperationSchema = z.xor([
  z.intersection(
    InsertPagesDesignMergeOperationSchema,
    z.object({ type: z.literal('insert_pages') }),
  ),
  z.intersection(MovePagesDesignMergeOperationSchema, z.object({ type: z.literal('move_pages') })),
  z.intersection(
    DeletePagesDesignMergeOperationSchema,
    z.object({ type: z.literal('delete_pages') }),
  ),
])

export type DesignMergeOperation = z.infer<typeof DesignMergeOperationSchema>

export const NewDesignCreateDesignMergeJobRequestSchema = z
  .object({
    type: z
      .literal('create_new_design')
      .meta({ description: 'The type of merge job to create.', examples: ['create_new_design'] }),
    operations: z
      .array(DesignMergeOperationSchema)
      .min(1)
      .max(500)
      .meta({ description: 'For this job type, only insert operations are supported.' }),
    title: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Title for the new design.', examples: ['My merged design'] }),
  })
  .meta({ description: 'Creates a new design by inserting pages from other designs.' })

export type NewDesignCreateDesignMergeJobRequest = z.infer<
  typeof NewDesignCreateDesignMergeJobRequestSchema
>

export const ModifyDesignCreateDesignMergeJobRequestSchema = z
  .object({
    type: z
      .literal('modify_existing_design')
      .meta({
        description: 'The type of merge job to create.',
        examples: ['modify_existing_design'],
      }),
    design_id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({ description: 'The ID of the design to modify.', examples: ['DAFVztcvd9z'] }),
    operations: z
      .array(DesignMergeOperationSchema)
      .min(1)
      .max(500)
      .meta({ description: 'Supports insert, move, and delete operations.' }),
    title: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Optional new title for the design.', examples: ['My updated design'] })
      .exactOptional(),
  })
  .meta({ description: 'Modifies an existing design by inserting, moving, or deleting pages.' })

export type ModifyDesignCreateDesignMergeJobRequest = z.infer<
  typeof ModifyDesignCreateDesignMergeJobRequestSchema
>

export const CreateDesignMergeJobRequestSchema = z.xor([
  z.intersection(
    NewDesignCreateDesignMergeJobRequestSchema,
    z.object({ type: z.literal('create_new_design') }),
  ),
  z.intersection(
    ModifyDesignCreateDesignMergeJobRequestSchema,
    z.object({ type: z.literal('modify_existing_design') }),
  ),
])

export type CreateDesignMergeJobRequest = z.infer<typeof CreateDesignMergeJobRequestSchema>

export const DesignMergeJobStatusSchema = z.enum(['in_progress', 'success', 'failed'])

export type DesignMergeJobStatus = z.infer<typeof DesignMergeJobStatusSchema>

export const DesignMergeJobResultSchema = z.object({ design: DesignSummarySchema })

export type DesignMergeJobResult = z.infer<typeof DesignMergeJobResultSchema>

export const DesignMergeErrorCodeSchema = z.enum([
  'thumbnail_generation_error',
  'merge_error',
  'create_design_error',
  'modify_design_error',
])

export type DesignMergeErrorCode = z.infer<typeof DesignMergeErrorCodeSchema>

export const DesignMergeErrorSchema = z
  .object({
    code: DesignMergeErrorCodeSchema,
    message: z
      .string()
      .meta({
        description: 'A human-readable description of what went wrong.',
        examples: ['The merge job failed due to an internal error.'],
      }),
  })
  .meta({ description: 'If the merge job fails, this object provides details about the error.' })

export type DesignMergeError = z.infer<typeof DesignMergeErrorSchema>

export const DesignMergeJobSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The ID of the design merge job.', examples: ['a7by3wd-abc123'] }),
    status: DesignMergeJobStatusSchema,
    result: DesignMergeJobResultSchema.exactOptional(),
    error: DesignMergeErrorSchema.exactOptional(),
  })
  .meta({ description: 'The details of a design merge job.' })

export type DesignMergeJob = z.infer<typeof DesignMergeJobSchema>

export const CreateDesignMergeJobResponseSchema = z.object({ job: DesignMergeJobSchema })

export type CreateDesignMergeJobResponse = z.infer<typeof CreateDesignMergeJobResponseSchema>

export const GetDesignMergeJobResponseSchema = z.object({ job: DesignMergeJobSchema })

export type GetDesignMergeJobResponse = z.infer<typeof GetDesignMergeJobResponseSchema>

export const ExchangeAuthCodeRequestSchema = z.object({
  grant_type: z
    .literal('authorization_code')
    .meta({
      description: 'For exchanging an authorization code for an access token.',
      examples: ['authorization_code'],
    }),
  code_verifier: z
    .string()
    .meta({
      description:
        'The `code_verifier` value that you generated when creating the user authorization URL.',
      examples: ['i541qdcfkb4htnork0w92lnu43en99ls5a48ittv6udqgiflqon8vusojojakbq4'],
    }),
  code: z
    .string()
    .meta({
      description: 'The authorization code you received after the user authorized the app.',
      examples: [
        'kp8nnroja7qnx00.opyc1p76rcbyflsxbycjqfp3ub8vzsvltpzwafy9q5l45dn5fxzhe7i7a6mg1i2t8jpsa6sebdeumkzzhicskabgevrxsssec4dvjwfvhq4gs3ugghguar0voiqpfb7axsapiojoter8v3w2s5s3st84jpv2l06h667iw241xngy9c8=vu1tnjp7sz',
      ],
    }),
  client_id: z
    .string()
    .meta({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      examples: ['OC-FAB12-AbCdEf'],
    })
    .exactOptional(),
  client_secret: z
    .string()
    .meta({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      examples: ['cnvcaAbcdefg12345_hijklm6789'],
    })
    .exactOptional(),
  redirect_uri: z
    .string()
    .meta({
      description:
        'Only required if a redirect URL was supplied when you [created the user authorization URL](https://www.canva.dev/docs/apps/rest-apis/authentication/#create-the-authorization-url).\n\nMust be one of those already specified by the client. If not supplied, the first redirect_uri defined for the client will be used by default.\n',
      examples: ['https://example.com/process-auth'],
    })
    .exactOptional(),
})

export type ExchangeAuthCodeRequest = z.infer<typeof ExchangeAuthCodeRequestSchema>

export const ExchangeRefreshTokenRequestSchema = z.object({
  grant_type: z
    .literal('refresh_token')
    .meta({
      description: 'For generating an access token using a refresh token.',
      examples: ['refresh_token'],
    }),
  client_id: z
    .string()
    .meta({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      examples: ['OC-FAB12-AbCdEf'],
    })
    .exactOptional(),
  client_secret: z
    .string()
    .meta({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      examples: ['cnvcaAbcdefg12345_hijklm6789'],
    })
    .exactOptional(),
  refresh_token: z
    .string()
    .meta({
      description:
        'The refresh token to be exchanged. You can copy this value from the successful response received when generating an access token.',
      examples: [
        'JABix5nolsk9k8n2r0f8nq1gw4zjo40ht6sb4i573wgdzmkwdmiy6muh897hp0bxyab276wtgqkvtob2mg9aidt5d6rcltcbcgs101',
      ],
    }),
  scope: z
    .string()
    .meta({
      description:
        'Optional scope value when refreshing an access token. Separate multiple [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) with a single space between each scope.\n\nThe requested scope cannot include any permissions not already granted, so this parameter allows you to limit the scope when refreshing a token. If omitted, the scope for the token remains unchanged.\n',
      examples: ['design:meta:read'],
    })
    .exactOptional(),
})

export type ExchangeRefreshTokenRequest = z.infer<typeof ExchangeRefreshTokenRequestSchema>

export const ExchangeClientCredentialsRequestSchema = z.object({
  grant_type: z
    .literal('client_credentials')
    .meta({
      description:
        "For generating an access token using your app's client credentials. Only service apps can use this grant type.",
      examples: ['client_credentials'],
    }),
  client_id: z
    .string()
    .meta({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      examples: ['OC-FAB12-AbCdEf'],
    })
    .exactOptional(),
  client_secret: z
    .string()
    .meta({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      examples: ['cnvcaAbcdefg12345_hijklm6789'],
    })
    .exactOptional(),
  scope: z
    .string()
    .meta({
      description:
        'Optional scope value when generating an access token using client credentials. Separate multiple [scopes for service apps](https://www.canva.dev/docs/apps/rest-apis/scopes/#scopes-for-service-apps) with a single space between each scope.\n\nThe requested scopes must be enabled for your app in the Developer Portal. If omitted, the token is granted all the scopes that are enabled for your app.\n',
      examples: ['service:design:meta:read'],
    })
    .exactOptional(),
})

export type ExchangeClientCredentialsRequest = z.infer<
  typeof ExchangeClientCredentialsRequestSchema
>

export const ExchangeAccessTokenRequestSchema = z.xor([
  z.intersection(
    ExchangeAuthCodeRequestSchema,
    z.object({ grant_type: z.literal('authorization_code') }),
  ),
  z.intersection(
    ExchangeRefreshTokenRequestSchema,
    z.object({ grant_type: z.literal('refresh_token') }),
  ),
  z.intersection(
    ExchangeClientCredentialsRequestSchema,
    z.object({ grant_type: z.literal('client_credentials') }),
  ),
])

export type ExchangeAccessTokenRequest = z.infer<typeof ExchangeAccessTokenRequestSchema>

export const ExchangeAccessTokenResponseSchema = z
  .object({
    access_token: z
      .string()
      .meta({
        description:
          'The bearer access token to use to authenticate to Canva REST API endpoints. If requested using `authorization_code` or `refresh_token`, this allows you to act on behalf of a user. If requested using `client_credentials`, this allows your service app to act on its own behalf.',
        examples: [
          'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
        ],
      }),
    refresh_token: z
      .string()
      .meta({
        description:
          "The token that you can use to refresh the access token.\n\nThis is only returned when the access token was requested using `authorization_code` or `refresh_token`. Access tokens requested using `client_credentials` don't have a refresh token, so service apps generate a new access token instead.\n",
        examples: [
          'JABix5nolsk9k8n2r0f8nq1gw4zjo40ht6sb4i573wgdzmkwdmiy6muh897hp0bxyab276wtgqkvtob2mg9aidt5d6rcltcbcgs101',
        ],
      }),
    token_type: z
      .string()
      .meta({
        description: 'The token type returned. This is always `Bearer`.',
        examples: ['Bearer'],
      }),
    expires_in: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The expiry time (in seconds) for the access token.',
        examples: [14400],
      }),
    scope: z
      .string()
      .meta({
        description:
          'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
        examples: ['asset:read design:meta:read design:permission:read folder:read'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Exchange auth token to access token.' })

export type ExchangeAccessTokenResponse = z.infer<typeof ExchangeAccessTokenResponseSchema>

export const IntrospectTokenRequestSchema = z.object({
  token: z
    .string()
    .meta({
      description: 'The token to introspect.',
      examples: [
        'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
      ],
    }),
  client_id: z
    .string()
    .meta({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      examples: ['OC-FAB12-AbCdEf'],
    })
    .exactOptional(),
  client_secret: z
    .string()
    .meta({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      examples: ['cnvcaAbcdefg12345_hijklm6789'],
    })
    .exactOptional(),
})

export type IntrospectTokenRequest = z.infer<typeof IntrospectTokenRequestSchema>

export const IntrospectTokenResponseSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description:
          'Whether the access token is active.\n\nIf `true`, the access token is valid and active. If `false`, the access token is invalid.\n',
        examples: [true],
      }),
    scope: z
      .string()
      .meta({
        description:
          'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
        examples: ['asset:read design:meta:read design:permission:read folder:read'],
      })
      .exactOptional(),
    client: z
      .string()
      .meta({
        description: 'The ID of the client that requested the token.',
        examples: ['OC-FAB12-AbCdEf'],
      })
      .exactOptional(),
    exp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The expiration time of the token, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        examples: [1712216144],
      })
      .exactOptional(),
    iat: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the token was issued, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        examples: [1712201744],
      })
      .exactOptional(),
    nbf: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The "not before" time of the token, which specifies the time before which the access token most not be accepted, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        examples: [1712201744],
      })
      .exactOptional(),
    jti: z
      .string()
      .meta({
        description: 'A unique ID for the access token.',
        examples: ['AbC1d-efgHIJKLMN2oPqrS'],
      })
      .exactOptional(),
    sub: z
      .string()
      .meta({
        description:
          'The subject of the claim. This is the ID of the Canva user that the access token acts on behalf of.\n\nThis is an obfuscated value, so a single user has a unique ID for each app. If the same user authorizes another app, their ID in that other app is different.\n',
        examples: ['oBCdEF1Gh2i3jkLmno-pq'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Introspection result of access or refresh tokens' })

export type IntrospectTokenResponse = z.infer<typeof IntrospectTokenResponseSchema>

export const RevokeTokensRequestSchema = z
  .object({
    token: z
      .string()
      .meta({
        description: 'The token to revoke.',
        examples: [
          'agALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
        ],
      }),
    client_id: z
      .string()
      .meta({
        description:
          "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        examples: ['OC-FAB12-AbCdEf'],
      })
      .exactOptional(),
    client_secret: z
      .string()
      .meta({
        description:
          "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        examples: ['cnvcaAbcdefg12345_hijklm6789'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Supply an access token or refresh token to have its lineage revoked.' })

export type RevokeTokensRequest = z.infer<typeof RevokeTokensRequestSchema>

export const RevokeTokensResponseSchema = z
  .object({})
  .meta({ description: 'The response on a successful token revocation.' })

export type RevokeTokensResponse = z.infer<typeof RevokeTokensResponseSchema>

export const ScopeResponseSchema = z
  .string()
  .meta({
    description:
      'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
    examples: ['asset:read design:meta:read design:permission:read folder:read'],
  })

export type ScopeResponse = z.infer<typeof ScopeResponseSchema>

export const ClientIdSchema = z
  .string()
  .meta({
    description:
      "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
    examples: ['OC-FAB12-AbCdEf'],
  })

export type ClientId = z.infer<typeof ClientIdSchema>

export const ClientSecretSchema = z
  .string()
  .meta({
    description:
      "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
    examples: ['cnvcaAbcdefg12345_hijklm6789'],
  })

export type ClientSecret = z.infer<typeof ClientSecretSchema>

export const UserInfoResponseSchema = z
  .object({
    sub: z.string().meta({ description: 'Identifier for the End-User at the Issuer.' }),
    name: z
      .string()
      .meta({
        description:
          "End-User's full name in displayable form including all name parts, possibly including\ntitles and suffixes, ordered according to the End-User's locale and preferences.",
      })
      .exactOptional(),
    given_name: z
      .string()
      .meta({
        description:
          'Given name(s) or first name(s) of the End-User. Note that in some cultures, people can\nhave multiple given names; all can be present, with the names being separated by space\ncharacters.',
      })
      .exactOptional(),
    family_name: z
      .string()
      .meta({
        description:
          'Surname(s) or last name(s) of the End-User. Note that in some cultures, people can have\nmultiple family names or no family name; all can be present, with the names being\nseparated by space characters.',
      })
      .exactOptional(),
    email: z
      .email()
      .meta({
        description:
          "End-User's preferred e-mail address. Its value MUST conform to the RFC 5322 [RFC5322]\naddr-spec syntax. The RP MUST NOT rely upon this value being unique, as discussed in\nSection 5.7.",
      })
      .exactOptional(),
    email_verified: z
      .boolean()
      .meta({
        description:
          "True if the End-User's e-mail address has been verified; otherwise false. When this\nClaim Value is true, this means that the OP took affirmative steps to ensure that this\ne-mail address was controlled by the End-User at the time the verification was\nperformed. The means by which an e-mail address is verified is context specific,\nand dependent upon the trust framework or contractual agreements within which the\nparties are operating.",
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type UserInfoResponse = z.infer<typeof UserInfoResponseSchema>

export const IntervalSchema = z
  .enum(['day', 'week', 'month', 'year', 'never'])
  .meta({
    description:
      "The interval at which the usage resets. 'never' means lifetime quota that never resets.",
  })

export type Interval = z.infer<typeof IntervalSchema>

export const FeatureIdSchema = z
  .string()
  .regex(/^[a-z0-9-]+\.[a-z0-9-]+$/)
  .meta({
    description:
      'Unique identification string for the feature. Need to be in `{application-id}.{feature-name}` pattern',
    examples: ['ingredient-generation.generate-image'],
  })

export type FeatureId = z.infer<typeof FeatureIdSchema>

export const FeatureQuotaLimitSchema = z
  .int32()
  .min(1)
  .meta({
    description:
      'The quota limit set by the caller for this feature. This limit is used to determine if usage exceeds the customer-defined threshold.\nIf not provided, we assume the usage is unlimited.\n',
  })

export type FeatureQuotaLimit = z.infer<typeof FeatureQuotaLimitSchema>

export const CreateDesignResizeJobRequestSchema = z
  .object({
    design_id: z.string().meta({ description: 'The design ID.' }),
    design_type: DesignTypeInputSchema,
  })
  .meta({
    description:
      'Body parameters for starting a resize job for a design.\nIt must include a design ID, and one of the supported design type.',
  })

export type CreateDesignResizeJobRequest = z.infer<typeof CreateDesignResizeJobRequestSchema>

export const DesignResizeStatusSchema = z
  .enum(['in_progress', 'success', 'failed'])
  .meta({ description: 'Status of the design resize job.', examples: ['success'] })

export type DesignResizeStatus = z.infer<typeof DesignResizeStatusSchema>

export const TrialInformationSchema = z
  .object({
    uses_remaining: z
      .int32()
      .min(0)
      .meta({ description: 'The number of uses remaining in the free trial.', examples: [0] }),
    upgrade_url: z
      .string()
      .meta({
        description: 'The URL for a user to upgrade their Canva account.',
        examples: ['https://www.canva.com/?tailoringUpsellDialog=GENERIC_C4W'],
      }),
  })
  .meta({
    description:
      "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for non-qualifying users. Non-qualifying users have a limited number of\nresize uses. Once the trial is exhausted, users must upgrade to a Canva plan with premium\nfeatures (such as Canva Pro) to continue using the Resize API.",
  })

export type TrialInformation = z.infer<typeof TrialInformationSchema>

export const DesignResizeJobResultSchema = z
  .object({
    design: DesignSummarySchema,
    trial_information: TrialInformationSchema.exactOptional(),
  })
  .meta({
    description:
      "Design has been created and saved to user's root\n([projects](https://www.canva.com/help/find-designs-and-folders/)) folder.",
  })

export type DesignResizeJobResult = z.infer<typeof DesignResizeJobResultSchema>

export const DesignResizeErrorCodeSchema = z.enum([
  'thumbnail_generation_error',
  'design_resize_error',
  'create_design_error',
  'trial_quota_exceeded',
])

export type DesignResizeErrorCode = z.infer<typeof DesignResizeErrorCodeSchema>

export const DesignResizeErrorSchema = z
  .object({
    code: DesignResizeErrorCodeSchema,
    message: z.string().meta({ description: 'A human-readable description of what went wrong.' }),
  })
  .meta({
    description: 'If the design resize job fails, this object provides details about the error.',
  })

export type DesignResizeError = z.infer<typeof DesignResizeErrorSchema>

export const DesignResizeJobSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The design resize job ID.',
        examples: ['bbd8dfcd-ead1-4871-81d5-962bfec82274'],
      }),
    status: DesignResizeStatusSchema,
    result: DesignResizeJobResultSchema.exactOptional(),
    error: DesignResizeErrorSchema.exactOptional(),
  })
  .meta({ description: 'Details about the design resize job.' })

export type DesignResizeJob = z.infer<typeof DesignResizeJobSchema>

export const CreateDesignResizeJobResponseSchema = z.object({ job: DesignResizeJobSchema })

export type CreateDesignResizeJobResponse = z.infer<typeof CreateDesignResizeJobResponseSchema>

export const GetDesignResizeJobResponseSchema = z.object({ job: DesignResizeJobSchema })

export type GetDesignResizeJobResponse = z.infer<typeof GetDesignResizeJobResponseSchema>

export const TeamSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The ID of the Canva Team.', examples: ['Oi2RJILTrKk0KRhRUZozX'] }),
    display_name: z
      .string()
      .meta({
        description: 'The name of the Canva Team as shown in the Canva UI.',
        examples: ['Acme Corporation'],
      }),
    external: z
      .boolean()
      .meta({
        description:
          "Is the user making the API call (the authenticated user) from the Canva Team shown?\n\n- When `true`, the user isn't in the Canva Team shown.\n- When `false`, the user is in the Canva Team shown.",
      }),
  })
  .meta({
    description:
      "Metadata for the Canva Team, consisting of the Team ID,\ndisplay name, and whether it's an external Canva Team.",
  })

export type Team = z.infer<typeof TeamSchema>

export const UserProfileSchema = z
  .object({
    display_name: z
      .string()
      .meta({
        description: 'The name of the user as shown in the Canva UI.',
        examples: ['Jane Doe'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Profile for the user, consisting of the display name and other attributes.',
  })

export type UserProfile = z.infer<typeof UserProfileSchema>

export const UsersMeResponseSchema = z.object({ team_user: TeamUserSummarySchema })

export type UsersMeResponse = z.infer<typeof UsersMeResponseSchema>

export const UserProfileResponseSchema = z.object({ profile: UserProfileSchema })

export type UserProfileResponse = z.infer<typeof UserProfileResponseSchema>

export const GetUserCapabilitiesResponseSchema = z.object({
  capabilities: z.array(CapabilitySchema).exactOptional(),
})

export type GetUserCapabilitiesResponse = z.infer<typeof GetUserCapabilitiesResponseSchema>

export const ShareActionSchema = z
  .object({
    message: z
      .string()
      .meta({
        description:
          'The optional message users can include when sharing something with another\nuser using the Canva UI.',
        examples: ['Check this out!'],
      }),
  })
  .meta({ description: 'Metadata about the share event.' })

export type ShareAction = z.infer<typeof ShareActionSchema>

export const ShareDesignNotificationContentSchema = z
  .object({
    type: z.literal('share_design').meta({ examples: ['share_design'] }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    share_url: z
      .string()
      .meta({
        description:
          'A URL that the user who receives the notification can use to access the shared design.',
        examples: [
          'https://www.canva.com/api/action?token=zWiz3GqRaWVkolwSgfBa9sKbsKgfHAoxv_mjs-mlX2M',
        ],
      }),
    share: ShareActionSchema.exactOptional(),
  })
  .meta({ description: 'The notification content for when someone shares a design.' })

export type ShareDesignNotificationContent = z.infer<typeof ShareDesignNotificationContentSchema>

export const ShareFolderNotificationContentSchema = z
  .object({
    type: z.literal('share_folder').meta({ examples: ['share_folder'] }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    folder: FolderSummarySchema,
    share: ShareActionSchema.exactOptional(),
  })
  .meta({ description: 'The notification content for when someone shares a folder.' })

export type ShareFolderNotificationContent = z.infer<typeof ShareFolderNotificationContentSchema>

export const CommentNotificationContentSchema = z
  .object({
    type: z.literal('comment').meta({ examples: ['comment'] }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    comment_url: z
      .string()
      .meta({
        description:
          'A URL to the design, focused on the new comment.\n\nThe `comment_url` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
        deprecated: true,
      })
      .exactOptional(),
    comment: CommentEventDeprecatedSchema.exactOptional(),
    comment_event: CommentEventSchema.exactOptional(),
  })
  .meta({ description: 'The notification content for when someone comments on a design.' })

export type CommentNotificationContent = z.infer<typeof CommentNotificationContentSchema>

export const DesignAccessRequestedNotificationContentSchema = z
  .object({
    type: z.literal('design_access_requested').meta({ examples: ['design_access_requested'] }),
    triggering_user: TeamUserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    grant_access_url: z
      .string()
      .meta({
        description:
          'A URL, which is scoped only to the user that can grant the requested access to the\ndesign, that approves the requested access.',
        examples: [
          'https://www.canva.com/api/action?token=OosRN8M_eO2-QbLpUmP5JCwTMSXWfadtQYWuj9WKzoE',
        ],
      }),
  })
  .meta({ description: 'The notification content for when someone requests access to a design.' })

export type DesignAccessRequestedNotificationContent = z.infer<
  typeof DesignAccessRequestedNotificationContentSchema
>

export const ApprovalRequestActionSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'The message included by the user when requesting a design approval.',
        examples: ['LGTM!'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about the design approval request.' })

export type ApprovalRequestAction = z.infer<typeof ApprovalRequestActionSchema>

export const DesignApprovalRequestedNotificationContentSchema = z
  .object({
    type: z.literal('design_approval_requested').meta({ examples: ['design_approval_requested'] }),
    triggering_user: UserSchema,
    initial_requesting_user: TeamUserSchema,
    receiving_team_user: TeamUserSchema,
    requested_groups: z.array(GroupSchema),
    design: DesignSummarySchema,
    approve_url: z
      .string()
      .meta({
        description:
          'A URL, which is scoped only to the user requested to review the design, that links to\nthe design with the approval UI opened.',
        examples: [
          'https://canva.com/api/action?token=HZb0lLHaEhNkT1qQrAwoe0-8SqyXUgJ4vnHGvN2rLZ0',
        ],
      }),
    approval_request: ApprovalRequestActionSchema,
  })
  .meta({
    description:
      'The notification content for when someone requests a user to\n[approve a design](https://www.canva.com/help/get-approval/).',
  })

export type DesignApprovalRequestedNotificationContent = z.infer<
  typeof DesignApprovalRequestedNotificationContentSchema
>

export const ApprovalResponseActionSchema = z
  .object({
    approved: z
      .boolean()
      .meta({
        description:
          'Whether the design was approved. When `true`, the reviewer has approved\nthe design.',
      }),
    ready_to_publish: z
      .boolean()
      .meta({
        description:
          'Whether the design is ready to publish. When `true`, the design has been approved\nby all reviewers and can be published.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'The message included by a user responding to a design approval request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about the design approval response.' })

export type ApprovalResponseAction = z.infer<typeof ApprovalResponseActionSchema>

export const DesignApprovalResponseNotificationContentSchema = z
  .object({
    type: z.literal('design_approval_response').meta({ examples: ['design_approval_response'] }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    initial_requesting_user: TeamUserSchema,
    responding_groups: z.array(GroupSchema),
    design: DesignSummarySchema,
    approval_response: ApprovalResponseActionSchema,
  })
  .meta({
    description: 'The notification content for when someone approves a design or gives feedback.',
  })

export type DesignApprovalResponseNotificationContent = z.infer<
  typeof DesignApprovalResponseNotificationContentSchema
>

export const DesignApprovalReviewerInvalidatedNotificationContentSchema = z
  .object({
    type: z
      .literal('design_approval_reviewer_invalidated')
      .meta({ examples: ['design_approval_reviewer_invalidated'] }),
    receiving_team_user: TeamUserSummarySchema,
    design: DesignSummarySchema,
  })
  .meta({ description: 'The notification content for when a reviewer in a design is invalidated.' })

export type DesignApprovalReviewerInvalidatedNotificationContent = z.infer<
  typeof DesignApprovalReviewerInvalidatedNotificationContentSchema
>

export const DesignMentionNotificationContentSchema = z
  .object({
    type: z.literal('design_mention').meta({ examples: ['design_mention'] }),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
  })
  .meta({
    description:
      'The notification content for when someone mentions a user in a design.\n\nThe link to the design in this notification is valid for 30 days, and can only be opened by\nthe recipient of the notification.',
  })

export type DesignMentionNotificationContent = z.infer<
  typeof DesignMentionNotificationContentSchema
>

export const TeamInviteNotificationContentSchema = z
  .object({
    type: z.literal('team_invite').meta({ examples: ['team_invite'] }),
    triggering_user: UserSchema,
    receiving_user: UserSchema,
    inviting_team: TeamSchema,
  })
  .meta({
    description:
      'The notification content for when someone is invited to a\n[Canva team](https://www.canva.com/help/about-canva-for-teams/).',
  })

export type TeamInviteNotificationContent = z.infer<typeof TeamInviteNotificationContentSchema>

export const FolderAccessRequestedNotificationContentSchema = z
  .object({
    type: z.literal('folder_access_requested').meta({ examples: ['folder_access_requested'] }),
    triggering_user: TeamUserSchema,
    receiving_team_user: TeamUserSchema,
    folder: FolderSummarySchema,
  })
  .meta({ description: 'The notification content for when someone requests access to a folder.' })

export type FolderAccessRequestedNotificationContent = z.infer<
  typeof FolderAccessRequestedNotificationContentSchema
>

export const SuggestionNotificationContentSchema = z
  .object({
    type: z.literal('suggestion'),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    suggestion_event_type: SuggestionEventTypeSchema,
  })
  .meta({
    description:
      'The notification content when someone does one of the following actions:\n\n - Suggests edits to a design.\n - Applies or rejects a suggestion.\n - Replies to a suggestion.\n - Mentions a user in a reply to a suggestion.',
  })

export type SuggestionNotificationContent = z.infer<typeof SuggestionNotificationContentSchema>

export const NotificationContentSchema = z
  .xor([
    z.intersection(
      ShareDesignNotificationContentSchema,
      z.object({ type: z.literal('share_design') }),
    ),
    z.intersection(
      ShareFolderNotificationContentSchema,
      z.object({ type: z.literal('share_folder') }),
    ),
    z.intersection(CommentNotificationContentSchema, z.object({ type: z.literal('comment') })),
    z.intersection(
      DesignAccessRequestedNotificationContentSchema,
      z.object({ type: z.literal('design_access_requested') }),
    ),
    z.intersection(
      DesignApprovalRequestedNotificationContentSchema,
      z.object({ type: z.literal('design_approval_requested') }),
    ),
    z.intersection(
      DesignApprovalResponseNotificationContentSchema,
      z.object({ type: z.literal('design_approval_response') }),
    ),
    z.intersection(
      DesignApprovalReviewerInvalidatedNotificationContentSchema,
      z.object({ type: z.literal('design_approval_reviewer_invalidated') }),
    ),
    z.intersection(
      DesignMentionNotificationContentSchema,
      z.object({ type: z.literal('design_mention') }),
    ),
    z.intersection(
      TeamInviteNotificationContentSchema,
      z.object({ type: z.literal('team_invite') }),
    ),
    z.intersection(
      FolderAccessRequestedNotificationContentSchema,
      z.object({ type: z.literal('folder_access_requested') }),
    ),
    z.intersection(
      SuggestionNotificationContentSchema,
      z.object({ type: z.literal('suggestion') }),
    ),
  ])
  .meta({
    description: 'The notification content object, which contains metadata about the event.',
  })

export type NotificationContent = z.infer<typeof NotificationContentSchema>

export const NotificationSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The unique identifier for the notification.', examples: ['eb595730'] }),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'When the notification was created, as a UNIX timestamp (in seconds\nsince the UNIX epoch).',
      examples: [1377396000],
    }),
  content: NotificationContentSchema,
})

export type Notification = z.infer<typeof NotificationSchema>

export const AppIdParamsSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/)
export const BrandTemplateIdParamsSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/)
export const ThreadIdParamsSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/)
export const ReplyIdParamsSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/)
export const DesignIdParamsSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/)
export const TransactionIdParameterParamsSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/)
export const PageIndicesParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(500),
          ),
        )
        .max(4),
    )
    .meta({ examples: [[2, 3, 4]] }),
)
export const ExportIdParamsSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/)
export const FileIdParameterParamsSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/)
export const FolderIdParameterParamsSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/)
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
  param: z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetDesignAnalyticsResponseSchema,
})

export const getV1DesignsDesignIdAnalyticsViewersHandler = defineHandler({
  param: z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  query: z.object({
    link_id: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({ examples: ['hddb98a3716'] })
      .exactOptional(),
    first_viewed_after: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [1745452800] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(50)
      .meta({ examples: [50] })
      .exactOptional(),
    continuation: z
      .string()
      .meta({
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      })
      .exactOptional(),
  }),
  response: GetDesignAnalyticsViewersResponseSchema,
})

export const getV1DesignsDesignIdAnalyticsViewsOverTimeHandler = defineHandler({
  param: z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  query: z.object({
    start_time: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [1745452800] })
      .exactOptional(),
    end_time: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [1748044800] })
      .exactOptional(),
    timezone: z
      .string()
      .default('+00:00')
      .meta({ examples: ['600'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(50)
      .meta({ examples: [50] })
      .exactOptional(),
    continuation: z
      .string()
      .meta({
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      })
      .exactOptional(),
  }),
  response: GetDesignAnalyticsViewsOverTimeResponseSchema,
})

export const postV1DesignsDesignIdAnalyticsPageViewsHandler = defineHandler({
  param: z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  json: GetDesignAnalyticsPageViewsRequestSchema,
  response: GetDesignAnalyticsPageViewsResponseSchema,
})

export const getV1DesignsDesignIdAnalyticsLinksHandler = defineHandler({
  param: z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(50)
      .meta({ examples: [50] })
      .exactOptional(),
    continuation: z
      .string()
      .meta({
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      })
      .exactOptional(),
  }),
  response: GetDesignAnalyticsLinksResponseSchema,
})

export const getV1AppsAppIdJwksHandler = defineHandler({
  param: z.object({ appId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetAppJwksResponseSchema,
})

export const getV1AssetsAssetIdHandler = defineHandler({
  param: z.object({ assetId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetAssetResponseSchema,
})

export const deleteV1AssetsAssetIdHandler = defineHandler({
  param: z.object({ assetId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
})

export const patchV1AssetsAssetIdHandler = defineHandler({
  param: z.object({ assetId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  json: UpdateAssetRequestSchema,
  response: UpdateAssetResponseSchema,
})

export const postV1AssetUploadsHandler = defineHandler({
  response: CreateAssetUploadJobResponseSchema,
})

export const getV1AssetUploadsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetAssetUploadJobResponseSchema,
})

export const postV1UrlAssetUploadsHandler = defineHandler({
  json: CreateUrlAssetUploadJobRequestSchema,
  response: CreateUrlAssetUploadJobResponseSchema,
})

export const getV1UrlAssetUploadsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetUrlAssetUploadJobResponseSchema,
})

export const postV1AutofillsHandler = defineHandler({
  json: CreateDesignAutofillJobRequestSchema,
  response: CreateDesignAutofillJobResponseSchema,
})

export const getV1AutofillsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetDesignAutofillJobResponseSchema,
})

export const getV1BrandTemplatesHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    continuation: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    ownership: OwnershipTypeSchema.exactOptional(),
    sort_by: SortByTypeSchema.exactOptional(),
    dataset: DatasetFilterSchema.exactOptional(),
  }),
  response: ListBrandTemplatesResponseSchema,
})

export const postV1BrandTemplatesHandler = defineHandler({
  json: PublishBrandTemplateRequestSchema,
  response: PublishBrandTemplateResponseSchema,
})

export const getV1BrandTemplatesBrandTemplateIdHandler = defineHandler({
  param: z.object({ brandTemplateId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetBrandTemplateResponseSchema,
})

export const getV1BrandTemplatesBrandTemplateIdDatasetHandler = defineHandler({
  param: z.object({ brandTemplateId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetBrandTemplateDatasetResponseSchema,
})

export const postV1CommentsHandler = defineHandler({
  json: CreateCommentRequestSchema,
  response: CreateCommentResponseSchema,
})

export const getV1DesignsDesignIdCommentsThreadIdRepliesHandler = defineHandler({
  param: z.object({
    designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
    threadId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(50)
      .meta({ description: 'The number of replies to return.' })
      .exactOptional(),
    continuation: z.string().exactOptional(),
  }),
  response: ListRepliesResponseSchema,
})

export const postV1DesignsDesignIdCommentsThreadIdRepliesHandler = defineHandler({
  param: z.object({
    designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
    threadId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
  }),
  json: CreateReplyV2RequestSchema,
  response: CreateReplyV2ResponseSchema,
})

export const getV1DesignsDesignIdCommentsThreadIdHandler = defineHandler({
  param: z.object({
    designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
    threadId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
  }),
  response: GetThreadResponseSchema,
})

export const getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdHandler = defineHandler({
  param: z.object({
    designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
    threadId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
    replyId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
  }),
  response: GetReplyResponseSchema,
})

export const postV1DesignsDesignIdCommentsHandler = defineHandler({
  param: z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  json: CreateThreadRequestSchema,
  response: CreateThreadResponseSchema,
})

export const getV1ConnectKeysHandler = defineHandler({
  response: GetSigningPublicKeysResponseSchema,
})

export const getV1DesignsHandler = defineHandler({
  query: z.object({
    query: z.string().max(255).exactOptional(),
    continuation: z.string().exactOptional(),
    ownership: OwnershipTypeSchema.exactOptional(),
    sort_by: SortByTypeSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
  }),
  response: GetListDesignResponseSchema,
})

export const postV1DesignsHandler = defineHandler({
  json: CreateDesignRequestSchema,
  response: CreateDesignResponseSchema,
})

export const getV1DesignsDesignIdHandler = defineHandler({
  param: z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetDesignResponseSchema,
})

export const getV1DesignsDesignIdPagesHandler = defineHandler({
  param: z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(500),
      )
      .default(1)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
  response: GetDesignPagesResponseSchema,
})

export const getV1DesignsDesignIdExportFormatsHandler = defineHandler({
  param: z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetDesignExportFormatsResponseSchema,
})

export const getV1DesignsDesignIdDatasetHandler = defineHandler({
  param: z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetDesignDatasetResponseSchema,
})

export const postV1PrintPartnerDesignsHandler = defineHandler({
  json: CreatePrintPartnerDesignRequestSchema,
  response: CreatePrintPartnerDesignResponseSchema,
})

export const getV1PrintPartnerDesignsDesignIdHandler = defineHandler({
  param: z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  query: z.object({
    bleed: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(150000),
      )
      .default(3000)
      .exactOptional(),
    min_pages: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(500),
      )
      .exactOptional(),
    max_pages: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(500),
      )
      .exactOptional(),
  }),
  response: GetPrintPartnerDesignResponseSchema,
})

export const postV1GenerationsHandler = defineHandler({
  json: CreateDesignGenerationJobRequestV2Schema,
  response: CreateDesignGenerationJobResponseV2Schema,
})

export const getV1GenerationsJobIdHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({ examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'] }),
  }),
  response: GetDesignGenerationJobResponseV2Schema,
})

export const postV1ImportsHandler = defineHandler({ response: CreateDesignImportJobResponseSchema })

export const getV1ImportsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetDesignImportJobResponseSchema,
})

export const postV1UrlImportsHandler = defineHandler({
  json: CreateUrlImportJobRequestSchema,
  response: CreateUrlImportJobResponseSchema,
})

export const getV1UrlImportsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetUrlImportJobResponseSchema,
})

export const postV1ImageToDesignImportsHandler = defineHandler({
  json: CreateImageToDesignImportJobRequestSchema,
  response: CreateImageToDesignImportJobResponseSchema,
})

export const getV1ImageToDesignImportsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetImageToDesignImportJobResponseSchema,
})

export const postV1ExportsHandler = defineHandler({
  json: CreateDesignExportJobRequestSchema,
  response: CreateDesignExportJobResponseSchema,
})

export const postV1PrintPartnerExportsHandler = defineHandler({
  json: CreatePrintPartnerDesignExportJobRequestSchema,
  response: CreatePrintPartnerDesignExportJobResponseSchema,
})

export const getV1ExportsExportIdHandler = defineHandler({
  param: z.object({ exportId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetDesignExportJobResponseSchema,
})

export const getV1FoldersFolderIdHandler = defineHandler({
  param: z.object({ folderId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetFolderResponseSchema,
})

export const deleteV1FoldersFolderIdHandler = defineHandler({
  param: z.object({ folderId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
})

export const patchV1FoldersFolderIdHandler = defineHandler({
  param: z.object({ folderId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  json: UpdateFolderRequestSchema,
  response: UpdateFolderResponseSchema,
})

export const getV1FoldersFolderIdItemsHandler = defineHandler({
  param: z.object({ folderId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  query: z.object({
    continuation: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(50)
      .meta({ description: 'The number of folder items to return.' })
      .exactOptional(),
    item_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(FolderItemTypeSchema),
      )
      .default(['design', 'folder', 'image'])
      .exactOptional(),
    sort_by: FolderItemSortBySchema.exactOptional(),
    pin_status: FolderItemPinStatusSchema.exactOptional(),
  }),
  response: ListFolderItemsResponseSchema,
})

export const postV1FoldersMoveHandler = defineHandler({ json: MoveFolderItemRequestSchema })

export const postV1FoldersHandler = defineHandler({
  json: CreateFolderRequestSchema,
  response: CreateFolderResponseSchema,
})

export const postV1ImageGenerationsHandler = defineHandler({
  json: CreateImageGenerationJobRequestSchema,
  response: CreateImageGenerationJobResponseSchema,
})

export const getV1ImageGenerationsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetImageGenerationJobResponseSchema,
})

export const postV1ImageTransformationsHandler = defineHandler({
  json: CreateImageTransformationJobRequestSchema,
  response: CreateImageTransformationJobResponseSchema,
})

export const getV1ImageTransformationsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetImageTransformationJobResponseSchema,
})

export const postV1MergesHandler = defineHandler({
  json: CreateDesignMergeJobRequestSchema,
  response: CreateDesignMergeJobResponseSchema,
})

export const getV1MergesJobIdHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{1,50}$/)
      .meta({ examples: ['a7by3wd-abc123'] }),
  }),
  response: GetDesignMergeJobResponseSchema,
})

export const postV1OauthTokenHandler = defineHandler({
  form: z.union([
    z.intersection(
      ExchangeAuthCodeRequestSchema,
      z.object({ grant_type: z.literal('authorization_code') }),
    ),
    z.intersection(
      ExchangeRefreshTokenRequestSchema,
      z.object({ grant_type: z.literal('refresh_token') }),
    ),
    z.intersection(
      ExchangeClientCredentialsRequestSchema,
      z.object({ grant_type: z.literal('client_credentials') }),
    ),
  ]),
  response: ExchangeAccessTokenResponseSchema,
})

export const postV1OauthIntrospectHandler = defineHandler({
  form: IntrospectTokenRequestSchema,
  response: IntrospectTokenResponseSchema,
})

export const postV1OauthRevokeHandler = defineHandler({
  form: RevokeTokensRequestSchema,
  response: RevokeTokensResponseSchema,
})

export const getV1OidcJwksHandler = defineHandler({ response: JsonWebKeySetSchema })

export const getV1OidcUserinfoHandler = defineHandler({ response: UserInfoResponseSchema })

export const postV1ResizesHandler = defineHandler({
  json: CreateDesignResizeJobRequestSchema,
  response: CreateDesignResizeJobResponseSchema,
})

export const getV1ResizesJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) }),
  response: GetDesignResizeJobResponseSchema,
})

export const getV1UsersMeHandler = defineHandler({ response: UsersMeResponseSchema })

export const getV1UsersMeCapabilitiesHandler = defineHandler({
  response: GetUserCapabilitiesResponseSchema,
})

export const getV1UsersMeProfileHandler = defineHandler({ response: UserProfileResponseSchema })
