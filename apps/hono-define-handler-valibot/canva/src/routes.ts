import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CreditQuotaUsageSummarySchema = v.pipe(
  v.partial(
    v.object({
      used_percentage: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(100),
        ),
        v.description(
          "The percentage of the caller's credit quota that has been consumed in the current\nbilling interval, from 0 to 100.",
        ),
      ),
      resets_at: v.pipe(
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
          'Unix timestamp (seconds from the Unix epoch) of when the credit quota resets for\nthe caller.',
        ),
      ),
      using_bonus_credits: v.pipe(
        v.boolean(),
        v.description(
          'Whether the caller is currently consuming bonus credits (credits beyond their base\nplan allocation).',
        ),
      ),
    }),
  ),
  v.description("A summary of the caller's credit quota usage at the time of the request."),
)

export type CreditQuotaUsageSummary = v.InferOutput<typeof CreditQuotaUsageSummarySchema>

export const CreditQuotaSuccessInfoSchema = v.pipe(
  v.intersect([
    CreditQuotaUsageSummarySchema,
    v.partial(
      v.object({
        usage_review_link: v.pipe(
          v.string(),
          v.description(
            'A URL to the Canva credit usage dashboard where the caller can review their\ncurrent credit consumption. Not present if unavailable.',
          ),
        ),
      }),
    ),
  ]),
  v.description('Credit quota usage information returned on a successful generation request.'),
)

export type CreditQuotaSuccessInfo = v.InferOutput<typeof CreditQuotaSuccessInfoSchema>

export const CreditQuotaErrorInfoSchema = v.pipe(
  v.intersect([
    CreditQuotaUsageSummarySchema,
    v.object({
      upgrade_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "URL built from the user's current plan and eligibility for an AI pass. Not present\nif no upgrade path is available (e.g. already on highest plan or ineligible for AI pass).",
          ),
        ),
      ),
      cooldown_ends_at: v.optional(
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
          v.description(
            'Unix timestamp (seconds from the Unix epoch) of when the cooldown period ends. Only\nset when `code` is `credit_quota_cooldown`. Not present for `credit_quota_exceeded`\nerrors.',
          ),
        ),
      ),
      is_admin: v.pipe(
        v.boolean(),
        v.description(
          'Whether the caller is a team admin. Allows clients to tailor error messaging\n(e.g. "contact your admin" vs "upgrade your plan").',
        ),
      ),
      generation_pending: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'True if another generation is currently in flight and consuming quota. Only\nmeaningful for paid users with cooldown enabled. Not present for free users where this\ncannot be determined.',
          ),
        ),
      ),
    }),
  ]),
  v.description(
    'Credit quota information returned when a request is rejected due to quota exhaustion\nor a cooldown period.',
  ),
)

export type CreditQuotaErrorInfo = v.InferOutput<typeof CreditQuotaErrorInfoSchema>

export const ErrorCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'A short string indicating what failed. This field can be used to handle errors programmatically.\n',
  ),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorSchema = v.object({
  code: ErrorCodeSchema,
  message: v.pipe(v.string(), v.description('A human-readable description of what went wrong.')),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const CreditQuotaErrorSchema = v.pipe(
  v.intersect([
    ErrorSchema,
    v.partial(
      v.object({
        quota_usage: v.pipe(
          CreditQuotaErrorInfoSchema,
          v.description(
            'Credit quota usage at the time of the error. Not present if quota data is unavailable.',
          ),
        ),
      }),
    ),
  ]),
  v.description(
    'Returned when a request is rejected because the caller has exceeded their credit quota\nor is in a cooldown period after heavy usage.',
  ),
)

export type CreditQuotaError = v.InferOutput<typeof CreditQuotaErrorSchema>

export const GetDesignAnalyticsResponseSchema = v.pipe(
  v.object({
    average_view_duration_seconds: v.optional(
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
        v.description('The average view duration in seconds.'),
        v.metadata({ examples: [42] }),
      ),
    ),
    total_view_duration_seconds: v.optional(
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
        v.description('The total view duration in seconds.'),
        v.metadata({ examples: [5040] }),
      ),
    ),
    unique_view_count: v.pipe(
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
      v.description('The number of unique viewers.'),
      v.metadata({ examples: [87] }),
    ),
    total_view_count: v.pipe(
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
      v.description('The total number of views.'),
      v.metadata({ examples: [120] }),
    ),
  }),
  v.description('Aggregated analytics metrics for a design.'),
)

export type GetDesignAnalyticsResponse = v.InferOutput<typeof GetDesignAnalyticsResponseSchema>

export const TeamUserSchema = v.pipe(
  v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.description('The ID of the user.'),
        v.metadata({ examples: ['auDAbliZ2rQNNOsUl5OLu'] }),
      ),
      team_id: v.pipe(
        v.string(),
        v.description("The ID of the user's Canva Team."),
        v.metadata({ examples: ['Oi2RJILTrKk0KRhRUZozX'] }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The name of the user as shown in the Canva UI.'),
        v.metadata({ examples: ['Jane Doe'] }),
      ),
    }),
  ),
  v.description('Metadata for the user, consisting of the User ID, Team ID, and display name.'),
)

export type TeamUser = v.InferOutput<typeof TeamUserSchema>

export const DesignAnalyticsViewerTypeSchema = v.pipe(
  v.picklist(['editor', 'commenter', 'viewer']),
  v.description('How the viewer accessed the design.'),
)

export type DesignAnalyticsViewerType = v.InferOutput<typeof DesignAnalyticsViewerTypeSchema>

export const DesignAnalyticsViewerVisibilitySchema = v.pipe(
  v.picklist(['shown', 'anonymous', 'opt_out', 'another_team', 'deleted']),
  v.description('How this viewer should be presented to the caller.'),
)

export type DesignAnalyticsViewerVisibility = v.InferOutput<
  typeof DesignAnalyticsViewerVisibilitySchema
>

export const DesignAnalyticsViewerFormFactorSchema = v.pipe(
  v.picklist(['small', 'large']),
  v.description('The device form factor used to view the design.'),
)

export type DesignAnalyticsViewerFormFactor = v.InferOutput<
  typeof DesignAnalyticsViewerFormFactorSchema
>

export const ViewerSchema = v.pipe(
  v.object({
    viewer_id: v.pipe(
      v.string(),
      v.description(
        'An opaque identifier for the viewer. Use this value when filtering page view results by viewer.',
      ),
      v.metadata({ examples: ['b2d44753-f996-46ff-8f01-d4143911550f'] }),
    ),
    user: v.optional(
      v.pipe(
        TeamUserSchema,
        v.description(
          'The user details of the viewer. This is omitted for viewers whose identity is not visible.',
        ),
      ),
    ),
    last_viewed_at: v.pipe(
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
        'When the viewer most recently opened the design, as a Unix timestamp (in seconds since the Unix Epoch).',
      ),
      v.metadata({ examples: [1748044800] }),
    ),
    viewer_type: DesignAnalyticsViewerTypeSchema,
    visibility: DesignAnalyticsViewerVisibilitySchema,
    total_view_duration_seconds: v.optional(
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
        v.description('The total time this viewer has spent viewing the design, in seconds.'),
        v.metadata({ examples: [312] }),
      ),
    ),
    first_viewed_at: v.optional(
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
        v.description(
          'When the viewer first viewed the design, as a Unix timestamp (in seconds since the Unix Epoch).',
        ),
        v.metadata({ examples: [1745452800] }),
      ),
    ),
    pages_viewed: v.optional(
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
        v.description('The number of pages this viewer viewed for more than one second.'),
        v.metadata({ examples: [8] }),
      ),
    ),
    form_factor: v.optional(DesignAnalyticsViewerFormFactorSchema),
    device_operating_system: v.optional(
      v.pipe(
        v.string(),
        v.description("The simplified operating system name for the viewer's device."),
        v.metadata({ examples: ['macOS'] }),
      ),
    ),
    city_country: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The viewer location as city and country. This is only returned for anonymous viewers.',
        ),
        v.metadata({ examples: ['Sydney, Australia'] }),
      ),
    ),
    total_view_count: v.optional(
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
        v.description('The number of times this viewer opened the design.'),
        v.metadata({ examples: [14] }),
      ),
    ),
  }),
  v.description('A viewer and their engagement metrics for the design.'),
)

export type Viewer = v.InferOutput<typeof ViewerSchema>

export const GetDesignAnalyticsViewersResponseSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(ViewerSchema), v.description('The list of viewers.')),
    continuation: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the success response contains a continuation token, there are more viewers you can list. You can use this token as a query parameter and retrieve more viewers from the list, for example `/v1/designs/{designId}/analytics/viewers?continuation={continuation}`.\n\nTo retrieve all viewers, you might need to make multiple requests.',
        ),
        v.metadata({
          examples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    ),
  }),
  v.description('Successful response from a `getDesignAnalyticsViewers` request.'),
)

export type GetDesignAnalyticsViewersResponse = v.InferOutput<
  typeof GetDesignAnalyticsViewersResponseSchema
>

export const ViewsAtTimeSchema = v.pipe(
  v.object({
    count: v.pipe(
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
      v.description('The number of views in this bucket.'),
      v.metadata({ examples: [15] }),
    ),
    bucket_start_at: v.pipe(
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
        'When this time bucket starts, as a Unix timestamp (in seconds since the Unix Epoch).',
      ),
      v.metadata({ examples: [1745452800] }),
    ),
  }),
  v.description('A single time bucket of view counts.'),
)

export type ViewsAtTime = v.InferOutput<typeof ViewsAtTimeSchema>

export const GetDesignAnalyticsViewsOverTimeResponseSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(ViewsAtTimeSchema), v.description('The list of time buckets.')),
    continuation: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the success response contains a continuation token, there are more time buckets you can list. You can use this token as a query parameter and retrieve more time buckets from the list, for example `/v1/designs/{designId}/analytics/views-over-time?continuation={continuation}`.\n\nTo retrieve all time buckets, you might need to make multiple requests.',
        ),
        v.metadata({
          examples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    ),
  }),
  v.description('Successful response from a `getDesignAnalyticsViewsOverTime` request.'),
)

export type GetDesignAnalyticsViewsOverTimeResponse = v.InferOutput<
  typeof GetDesignAnalyticsViewsOverTimeResponseSchema
>

export const PageViewFilterByViewerSchema = v.object({
  type: v.pipe(v.literal('by_viewer'), v.metadata({ examples: ['by_viewer'] })),
  link_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Filters to viewer traffic from a specific trackable link. Omit this field to target viewer traffic that did not come from a trackable link.',
      ),
      v.metadata({ examples: ['hddb98a3716'] }),
    ),
  ),
  viewer_id: v.pipe(
    v.string(),
    v.description('The viewer ID to filter by.'),
    v.metadata({ examples: ['b2d44753-f996-46ff-8f01-d4143911550f'] }),
  ),
})

export type PageViewFilterByViewer = v.InferOutput<typeof PageViewFilterByViewerSchema>

export const PageViewFilterForEditorSchema = v.object({
  type: v.pipe(v.literal('for_editor'), v.metadata({ examples: ['for_editor'] })),
})

export type PageViewFilterForEditor = v.InferOutput<typeof PageViewFilterForEditorSchema>

export const PageViewFilterByLinkSchema = v.object({
  type: v.pipe(v.literal('by_link'), v.metadata({ examples: ['by_link'] })),
  link_id: v.pipe(
    v.string(),
    v.description('The trackable link ID to filter by.'),
    v.metadata({ examples: ['hddb98a3716'] }),
  ),
})

export type PageViewFilterByLink = v.InferOutput<typeof PageViewFilterByLinkSchema>

export const PageViewFilterSchema = v.pipe(
  v.union([
    v.intersect([PageViewFilterByViewerSchema, v.object({ type: v.literal('by_viewer') })]),
    v.intersect([PageViewFilterForEditorSchema, v.object({ type: v.literal('for_editor') })]),
    v.intersect([PageViewFilterByLinkSchema, v.object({ type: v.literal('by_link') })]),
  ]),
  v.description('A filter for page view data.'),
)

export type PageViewFilter = v.InferOutput<typeof PageViewFilterSchema>

export const GetDesignAnalyticsPageViewsRequestSchema = v.pipe(
  v.object({
    page_ids: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['PBBKfZml7MRHRQVw'] }))),
        v.minLength(1),
        v.maxLength(100),
      ),
      v.description('The design page IDs to retrieve view duration data for.'),
      v.metadata({ examples: [['PBBKfZml7MRHRQVw', 'PBBKfZml7Mghjsdg']] }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        50,
      ),
      v.description('The maximum number of page results to return per page.'),
      v.metadata({ examples: [50] }),
    ),
    continuation: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
        ),
        v.metadata({
          examples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    ),
    filter: v.optional(PageViewFilterSchema),
  }),
  v.description('Filters and pagination controls for page-level analytics.'),
)

export type GetDesignAnalyticsPageViewsRequest = v.InferOutput<
  typeof GetDesignAnalyticsPageViewsRequestSchema
>

export const PageViewDurationSchema = v.pipe(
  v.object({
    page_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The page ID. This is omitted for design types that do not support page IDs.',
        ),
        v.metadata({ examples: ['PBBKfZml7MRHRQVw'] }),
      ),
    ),
    total_view_duration_seconds: v.pipe(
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
      v.description('The total time spent viewing this page, in seconds.'),
      v.metadata({ examples: [1860] }),
    ),
    average_duration_seconds: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The average time spent viewing this page, in seconds. This is omitted for `by_viewer` filters.',
        ),
        v.metadata({ examples: [21.5] }),
      ),
    ),
    unique_view_count: v.optional(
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
        v.description(
          'The number of unique viewers for this page. This is omitted for `by_viewer` filters.',
        ),
        v.metadata({ examples: [87] }),
      ),
    ),
  }),
  v.description('View duration metrics for a single page.'),
)

export type PageViewDuration = v.InferOutput<typeof PageViewDurationSchema>

export const GetDesignAnalyticsPageViewsResponseSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(PageViewDurationSchema),
      v.description('The list of page view durations.'),
    ),
    continuation: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
        ),
        v.metadata({
          examples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    ),
  }),
  v.description('Successful response from a `getDesignAnalyticsPageViews` request.'),
)

export type GetDesignAnalyticsPageViewsResponse = v.InferOutput<
  typeof GetDesignAnalyticsPageViewsResponseSchema
>

export const TrackableLinkSchema = v.pipe(
  v.object({
    link_id: v.pipe(
      v.string(),
      v.description('The ID of the trackable link.'),
      v.metadata({ examples: ['hddb98a3716'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The user-visible name of the trackable link.'),
        v.metadata({ examples: ['Newsletter link'] }),
      ),
    ),
    total_view_count: v.optional(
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
        v.description('The total number of views for this link.'),
        v.metadata({ examples: [64] }),
      ),
    ),
    unique_view_count: v.optional(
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
        v.description('The number of unique viewers for this link.'),
        v.metadata({ examples: [41] }),
      ),
    ),
    total_view_duration_seconds: v.optional(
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
        v.description('The total time this link has been viewed, in seconds.'),
        v.metadata({ examples: [2580] }),
      ),
    ),
    average_view_duration_seconds: v.optional(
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
        v.description('The average time this link has been viewed, in seconds.'),
        v.metadata({ examples: [40] }),
      ),
    ),
    last_viewed_at: v.optional(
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
        v.description(
          'When this link was most recently viewed, as a Unix timestamp (in seconds since the Unix Epoch).',
        ),
        v.metadata({ examples: [1748044800] }),
      ),
    ),
  }),
  v.description('Metrics for a trackable link.'),
)

export type TrackableLink = v.InferOutput<typeof TrackableLinkSchema>

export const GetDesignAnalyticsLinksResponseSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(TrackableLinkSchema), v.description('The list of trackable links.')),
    continuation: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the success response contains a continuation token, there are more links you can list. You can use this token as a query parameter and retrieve more links from the list, for example `/v1/designs/{designId}/analytics/links?continuation={continuation}`.\n\nTo retrieve all links, you might need to make multiple requests.',
        ),
        v.metadata({
          examples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    ),
  }),
  v.description('Successful response from a `getDesignAnalyticsLinks` request.'),
)

export type GetDesignAnalyticsLinksResponse = v.InferOutput<
  typeof GetDesignAnalyticsLinksResponseSchema
>

export const JsonWebKeySchema = v.pipe(
  v.object({
    alg: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
        ),
      ),
    ),
    kid: v.pipe(
      v.string(),
      v.description(
        'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover. When "kid" values are used within a JWK Set,\ndifferent keys within the JWK Set SHOULD use distinct "kid" values.\nThe "kid" value is a case-sensitive string.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
      ),
    ),
    kty: v.pipe(
      v.string(),
      v.description(
        'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". The "kty" value is a\ncase-sensitive string. At the moment, only "RSA" is supported.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
      ),
    ),
    n: v.pipe(
      v.string(),
      v.description(
        'The "n" (modulus) parameter contains the modulus value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
      ),
    ),
    e: v.pipe(
      v.string(),
      v.description(
        'The "e" (exponent) parameter contains the exponent value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
      ),
    ),
    use: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
        ),
      ),
    ),
  }),
  v.description(
    'Standard Json Web Key specification following https://www.rfc-editor.org/rfc/rfc7517 and\nhttps://www.rfc-editor.org/rfc/rfc7518.html.',
  ),
)

export type JsonWebKey = v.InferOutput<typeof JsonWebKeySchema>

export const GetAppJwksResponseSchema = v.object({
  keys: v.pipe(
    v.array(JsonWebKeySchema),
    v.description(
      'The value of the "keys" parameter is an array of JWK values. The order of keys has no\nmeaning.',
    ),
  ),
})

export type GetAppJwksResponse = v.InferOutput<typeof GetAppJwksResponseSchema>

export const CreateUrlAssetUploadJobRequestSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('A name for the asset.'),
    v.metadata({ examples: ['My Awesome Asset'] }),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(2048)),
    v.description(
      'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
    ),
    v.metadata({ examples: ['https://example.com/my_asset_to_upload.jpg'] }),
  ),
})

export type CreateUrlAssetUploadJobRequest = v.InferOutput<
  typeof CreateUrlAssetUploadJobRequestSchema
>

export const AssetUploadStatusSchema = v.pipe(
  v.picklist(['failed', 'in_progress', 'success']),
  v.description('Status of the asset upload job.'),
  v.metadata({ examples: ['success'] }),
)

export type AssetUploadStatus = v.InferOutput<typeof AssetUploadStatusSchema>

export const AssetUploadErrorCodeSchema = v.pipe(
  v.picklist(['file_too_big', 'import_failed', 'fetch_failed']),
  v.description(
    'A short string indicating why the upload failed. This field can be used to handle errors\nprogrammatically.',
  ),
  v.metadata({ examples: ['file_too_big'] }),
)

export type AssetUploadErrorCode = v.InferOutput<typeof AssetUploadErrorCodeSchema>

export const AssetUploadErrorSchema = v.pipe(
  v.object({
    code: AssetUploadErrorCodeSchema,
    message: v.pipe(
      v.string(),
      v.description('A human-readable description of what went wrong.'),
      v.metadata({ examples: ['Failed to import because the file is too big.'] }),
    ),
  }),
  v.description('If the upload fails, this object provides details about the error.'),
)

export type AssetUploadError = v.InferOutput<typeof AssetUploadErrorSchema>

export const AssetTypeSchema = v.pipe(
  v.picklist(['image', 'video']),
  v.description('Type of an asset.'),
  v.metadata({ examples: ['image'] }),
)

export type AssetType = v.InferOutput<typeof AssetTypeSchema>

export const ImportStatusStateSchema = v.pipe(
  v.picklist(['failed', 'in_progress', 'success']),
  v.description('State of the import job for an uploaded asset.'),
  v.metadata({ examples: ['success'], deprecated: true }),
)

export type ImportStatusState = v.InferOutput<typeof ImportStatusStateSchema>

export const ImportErrorCodeSchema = v.pipe(
  v.picklist(['file_too_big', 'import_failed']),
  v.description(
    'A short string indicating why the upload failed. This field can be used to handle errors programmatically.\n',
  ),
  v.metadata({ deprecated: true }),
)

export type ImportErrorCode = v.InferOutput<typeof ImportErrorCodeSchema>

export const ImportErrorSchema = v.pipe(
  v.object({
    code: ImportErrorCodeSchema,
    message: v.pipe(v.string(), v.description('A human-readable description of what went wrong.')),
  }),
  v.description('If the import fails, this object provides details about the error.'),
  v.metadata({ deprecated: true }),
)

export type ImportError = v.InferOutput<typeof ImportErrorSchema>

export const ImportStatusSchema = v.pipe(
  v.object({ state: ImportStatusStateSchema, error: v.optional(ImportErrorSchema) }),
  v.description('The import status of the asset.'),
  v.metadata({ deprecated: true }),
)

export type ImportStatus = v.InferOutput<typeof ImportStatusSchema>

export const TeamUserSummarySchema = v.pipe(
  v.object({
    user_id: v.pipe(
      v.string(),
      v.description('The ID of the user.'),
      v.metadata({ examples: ['auDAbliZ2rQNNOsUl5OLu'] }),
    ),
    team_id: v.pipe(
      v.string(),
      v.description("The ID of the user's Canva Team."),
      v.metadata({ examples: ['Oi2RJILTrKk0KRhRUZozX'] }),
    ),
  }),
  v.description('Metadata for the user, consisting of the User ID and Team ID.'),
)

export type TeamUserSummary = v.InferOutput<typeof TeamUserSummarySchema>

export const ThumbnailSchema = v.pipe(
  v.object({
    width: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The width of the thumbnail image in pixels.'),
      v.metadata({ examples: [595] }),
    ),
    height: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The height of the thumbnail image in pixels.'),
      v.metadata({ examples: [335] }),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        "A URL for retrieving the thumbnail image.\nThis URL expires after 15 minutes. This URL includes a query string\nthat's required for retrieving the thumbnail.",
      ),
      v.metadata({
        examples: [
          'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
        ],
      }),
    ),
  }),
  v.description('A thumbnail image representing the object.'),
)

export type Thumbnail = v.InferOutput<typeof ThumbnailSchema>

export const ImageMetadataSchema = v.object({
  type: v.literal('image'),
  width: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The width of the image in pixels.'),
      v.metadata({ examples: [1920] }),
    ),
  ),
  height: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The height of the image in pixels.'),
      v.metadata({ examples: [1080] }),
    ),
  ),
  smart_tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('AI-generated tags for the image.'),
      v.metadata({ examples: [['landscape', 'sunset', 'mountains', 'nature']] }),
    ),
  ),
})

export type ImageMetadata = v.InferOutput<typeof ImageMetadataSchema>

export const VideoMetadataSchema = v.object({
  type: v.literal('video'),
  width: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The width of the video in pixels.'),
    v.metadata({ examples: [1920] }),
  ),
  height: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The height of the video in pixels.'),
    v.metadata({ examples: [1080] }),
  ),
  duration: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The duration of the video in seconds.'),
      v.metadata({ examples: [60] }),
    ),
  ),
})

export type VideoMetadata = v.InferOutput<typeof VideoMetadataSchema>

export const AssetMetadataSchema = v.pipe(
  v.union([
    v.intersect([ImageMetadataSchema, v.object({ type: v.literal('image') })]),
    v.intersect([VideoMetadataSchema, v.object({ type: v.literal('video') })]),
  ]),
  v.description('Type-specific metadata for the asset.'),
)

export type AssetMetadata = v.InferOutput<typeof AssetMetadataSchema>

export const AssetSchema = v.pipe(
  v.object({
    type: AssetTypeSchema,
    id: v.pipe(
      v.string(),
      v.description('The ID of the asset.'),
      v.metadata({ examples: ['Msd59349ff'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the asset.'),
      v.metadata({ examples: ['My Awesome Upload'] }),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description(
        'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
      ),
      v.metadata({ examples: [['image', 'holiday', 'best day ever']] }),
    ),
    import_status: v.optional(ImportStatusSchema),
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
      v.description(
        'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      ),
      v.metadata({ examples: [1377396000] }),
    ),
    updated_at: v.pipe(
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
        'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      ),
      v.metadata({ examples: [1692928800] }),
    ),
    owner: TeamUserSummarySchema,
    thumbnail: v.optional(ThumbnailSchema),
    metadata: v.optional(AssetMetadataSchema),
  }),
  v.description('The asset object, which contains metadata about the asset.'),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssetUploadJobSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the asset upload job.'),
      v.metadata({ examples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'] }),
    ),
    status: AssetUploadStatusSchema,
    error: v.optional(AssetUploadErrorSchema),
    asset: v.optional(AssetSchema),
  }),
  v.description('The status of the asset upload job.'),
  v.metadata({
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
  }),
)

export type AssetUploadJob = v.InferOutput<typeof AssetUploadJobSchema>

export const CreateUrlAssetUploadJobResponseSchema = v.object({ job: AssetUploadJobSchema })

export type CreateUrlAssetUploadJobResponse = v.InferOutput<
  typeof CreateUrlAssetUploadJobResponseSchema
>

export const GetUrlAssetUploadJobResponseSchema = v.object({ job: AssetUploadJobSchema })

export type GetUrlAssetUploadJobResponse = v.InferOutput<typeof GetUrlAssetUploadJobResponseSchema>

export const GetAssetResponseSchema = v.object({ asset: AssetSchema })

export type GetAssetResponse = v.InferOutput<typeof GetAssetResponseSchema>

export const UpdateAssetRequestSchema = v.partial(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description(
        'The name of the asset. This is shown in the Canva UI.\nWhen this field is undefined or empty, nothing is updated.',
      ),
      v.metadata({ examples: ['My Awesome Upload'] }),
    ),
    tags: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(50))), v.maxLength(50)),
      v.description(
        'The replacement tags for the asset.\nWhen this field is undefined, nothing is updated.',
      ),
      v.metadata({ examples: [['image', 'holiday', 'best day ever']] }),
    ),
  }),
)

export type UpdateAssetRequest = v.InferOutput<typeof UpdateAssetRequestSchema>

export const UpdateAssetResponseSchema = v.object({ asset: AssetSchema })

export type UpdateAssetResponse = v.InferOutput<typeof UpdateAssetResponseSchema>

export const AssetSummarySchema = v.pipe(
  v.object({
    type: AssetTypeSchema,
    id: v.pipe(
      v.string(),
      v.description('The ID of the asset.'),
      v.metadata({ examples: ['Msd59349ff'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the asset.'),
      v.metadata({ examples: ['My Awesome Upload'] }),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description(
        'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
      ),
      v.metadata({ examples: [['image', 'holiday', 'best day ever']] }),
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
      v.description(
        'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      ),
      v.metadata({ examples: [1377396000] }),
    ),
    updated_at: v.pipe(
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
        'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      ),
      v.metadata({ examples: [1692928800] }),
    ),
    thumbnail: v.optional(ThumbnailSchema),
  }),
  v.description('An object representing an asset with associated metadata.'),
)

export type AssetSummary = v.InferOutput<typeof AssetSummarySchema>

export const CreateAssetUploadJobResponseSchema = v.object({ job: AssetUploadJobSchema })

export type CreateAssetUploadJobResponse = v.InferOutput<typeof CreateAssetUploadJobResponseSchema>

export const GetAssetUploadJobResponseSchema = v.object({ job: AssetUploadJobSchema })

export type GetAssetUploadJobResponse = v.InferOutput<typeof GetAssetUploadJobResponseSchema>

export const AssetUploadMetadataSchema = v.pipe(
  v.object({
    name_base64: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The asset\'s name, encoded in Base64.\n\nThe maximum length of an asset name in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows names containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Upload 🚀" Base64 encoded\nis `TXkgQXdlc29tZSBVcGxvYWQg8J+agA==`.',
      ),
      v.metadata({ examples: ['TXkgQXdlc29tZSBVcGxvYWQg8J+agA=='] }),
    ),
  }),
  v.description('Metadata for the asset being uploaded.'),
)

export type AssetUploadMetadata = v.InferOutput<typeof AssetUploadMetadataSchema>

export const DatasetImageValueSchema = v.pipe(
  v.object({
    type: v.literal('image'),
    asset_id: v.pipe(
      v.string(),
      v.description('`asset_id` of the image to insert into the template element.'),
      v.metadata({ examples: ['Msd59349ff'] }),
    ),
  }),
  v.description('If the data field is an image field.'),
)

export type DatasetImageValue = v.InferOutput<typeof DatasetImageValueSchema>

export const DatasetVideoValueSchema = v.pipe(
  v.object({
    type: v.literal('video'),
    asset_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('`asset_id` of the video to insert into the template element.'),
      v.metadata({ examples: ['VAHCkrNUANI'] }),
    ),
  }),
  v.description('If autofilling a video into an image data field.'),
)

export type DatasetVideoValue = v.InferOutput<typeof DatasetVideoValueSchema>

export const DatasetTextValueSchema = v.pipe(
  v.object({
    type: v.literal('text'),
    text: v.pipe(
      v.string(),
      v.description('Text to insert into the template element.'),
      v.metadata({ examples: ['It was like this when I got here!'] }),
    ),
  }),
  v.description('If the data field is a text field.'),
)

export type DatasetTextValue = v.InferOutput<typeof DatasetTextValueSchema>

export const ColumnDataTypeSchema = v.pipe(
  v.picklist(['string', 'number', 'date', 'boolean', 'media', 'variant']),
  v.description('Expected data type for cells in this column.'),
)

export type ColumnDataType = v.InferOutput<typeof ColumnDataTypeSchema>

export const ColumnConfigSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(v.string(), v.description('Name for the column, displayed as header text.')),
    ),
    type: ColumnDataTypeSchema,
  }),
  v.description('Configuration for a data table column.'),
)

export type ColumnConfig = v.InferOutput<typeof ColumnConfigSchema>

export const StringDataTableCellSchema = v.pipe(
  v.object({
    type: v.literal('string'),
    value: v.optional(v.pipe(v.string(), v.maxCodePoints(10000))),
  }),
  v.description('A string tabular data cell.'),
)

export type StringDataTableCell = v.InferOutput<typeof StringDataTableCellSchema>

export const NumberCellMetadataSchema = v.pipe(
  v.partial(
    v.object({
      formatting: v.pipe(
        v.string(),
        v.description(
          'Formatting pattern using Office Open XML Format.\n\nThese patterns control how numbers are displayed to users, including currency symbols,\ndecimal places, and separators.',
        ),
      ),
    }),
  ),
  v.description('Formatting metadata for number cells.'),
)

export type NumberCellMetadata = v.InferOutput<typeof NumberCellMetadataSchema>

export const NumberDataTableCellSchema = v.pipe(
  v.object({
    type: v.literal('number'),
    value: v.optional(v.number()),
    metadata: v.optional(NumberCellMetadataSchema),
  }),
  v.description('A number tabular data cell.'),
)

export type NumberDataTableCell = v.InferOutput<typeof NumberDataTableCellSchema>

export const BooleanDataTableCellSchema = v.pipe(
  v.object({ type: v.literal('boolean'), value: v.optional(v.boolean()) }),
  v.description('A boolean tabular data cell.'),
)

export type BooleanDataTableCell = v.InferOutput<typeof BooleanDataTableCellSchema>

export const DateDataTableCellSchema = v.pipe(
  v.object({
    type: v.literal('date'),
    value: v.optional(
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
  v.description(
    'A date tabular data cell.\n\nSpecified as a Unix timestamp (in seconds since the Unix Epoch).',
  ),
)

export type DateDataTableCell = v.InferOutput<typeof DateDataTableCellSchema>

export const DataTableImageMimeTypeSchema = v.pipe(
  v.picklist([
    'image/jpeg',
    'image/heic',
    'image/png',
    'image/svg+xml',
    'image/webp',
    'image/tiff',
  ]),
  v.description("The MIME type of an image file that's supported by Canva's backend."),
)

export type DataTableImageMimeType = v.InferOutput<typeof DataTableImageMimeTypeSchema>

export const DataTableAiDisclosureSchema = v.pipe(
  v.picklist(['app_generated', 'none']),
  v.description('A disclosure identifying if the app generated this media asset using AI.'),
)

export type DataTableAiDisclosure = v.InferOutput<typeof DataTableAiDisclosureSchema>

export const DataTableImageUploadSchema = v.pipe(
  v.object({
    type: v.literal('image_upload'),
    url: v.pipe(
      v.string(),
      v.description(
        'The URL of the image file to upload.\nThis can be an external URL or a data URL.',
      ),
    ),
    thumbnail_url: v.pipe(
      v.string(),
      v.description(
        'The URL of a thumbnail image to display while the image is queued for upload.\nThis can be an external URL or a data URL.',
      ),
    ),
    mime_type: DataTableImageMimeTypeSchema,
    width: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width of the image in pixels.'),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height of the image in pixels.'),
      ),
    ),
    ai_disclosure: DataTableAiDisclosureSchema,
  }),
  v.description('Options for uploading an image asset.'),
)

export type DataTableImageUpload = v.InferOutput<typeof DataTableImageUploadSchema>

export const DataTableVideoMimeTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description("The MIME type of a video file that's supported by Canva's backend."),
)

export type DataTableVideoMimeType = v.InferOutput<typeof DataTableVideoMimeTypeSchema>

export const DataTableVideoUploadSchema = v.pipe(
  v.object({
    type: v.literal('video_upload'),
    url: v.pipe(v.string(), v.description('The URL of the video file to upload.')),
    thumbnail_image_url: v.pipe(
      v.string(),
      v.description(
        "The URL of a thumbnail image to use as a fallback if thumbnailVideoUrl isn't provided.\nThis can be an external URL or a data URL.",
      ),
    ),
    thumbnail_video_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL of a thumbnail video to display while the video is queued for upload.',
        ),
      ),
    ),
    mime_type: DataTableVideoMimeTypeSchema,
    width: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width of the video in pixels.'),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height of the video in pixels.'),
      ),
    ),
    ai_disclosure: DataTableAiDisclosureSchema,
  }),
  v.description('Options for uploading a video asset.'),
)

export type DataTableVideoUpload = v.InferOutput<typeof DataTableVideoUploadSchema>

export const DataTableMediaSchema = v.union([
  v.intersect([DataTableImageUploadSchema, v.object({ type: v.literal('image_upload') })]),
  v.intersect([DataTableVideoUploadSchema, v.object({ type: v.literal('video_upload') })]),
])

export type DataTableMedia = v.InferOutput<typeof DataTableMediaSchema>

export const MediaCollectionDataTableCellSchema = v.pipe(
  v.object({
    type: v.literal('media'),
    value: v.pipe(
      v.pipe(v.array(DataTableMediaSchema), v.maxLength(20)),
      v.description('Media collection values.\n\nProvide an empty array for an empty cell.'),
    ),
  }),
  v.description('Cell containing a media collection.'),
)

export type MediaCollectionDataTableCell = v.InferOutput<typeof MediaCollectionDataTableCellSchema>

export const DataTableCellSchema = v.pipe(
  v.union([
    v.intersect([StringDataTableCellSchema, v.object({ type: v.literal('string') })]),
    v.intersect([NumberDataTableCellSchema, v.object({ type: v.literal('number') })]),
    v.intersect([BooleanDataTableCellSchema, v.object({ type: v.literal('boolean') })]),
    v.intersect([DateDataTableCellSchema, v.object({ type: v.literal('date') })]),
    v.intersect([MediaCollectionDataTableCellSchema, v.object({ type: v.literal('media') })]),
  ]),
  v.description('A single tabular data cell.'),
)

export type DataTableCell = v.InferOutput<typeof DataTableCellSchema>

export const DataTableRowSchema = v.pipe(
  v.object({
    cells: v.pipe(
      v.array(DataTableCellSchema),
      v.description('Cells of data in row.\n\nAll rows must have the same number of cells.'),
    ),
  }),
  v.description('A single row of tabular data.'),
)

export type DataTableRow = v.InferOutput<typeof DataTableRowSchema>

export const DataTableSchema = v.pipe(
  v.object({
    column_configs: v.optional(
      v.pipe(
        v.array(ColumnConfigSchema),
        v.description('Column definitions with names and data types.'),
      ),
    ),
    rows: v.pipe(v.array(DataTableRowSchema), v.description('Rows of data.')),
  }),
  v.description(
    'Tabular data, structured in rows of cells.\n\n- Each cell must have a data type configured.\n- All rows must have the same number of cells.\n- The number of entries in `column_configs` must match the number of columns in the data.',
  ),
  v.metadata({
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
  }),
)

export type DataTable = v.InferOutput<typeof DataTableSchema>

export const DatasetChartValueSchema = v.pipe(
  v.object({ type: v.literal('chart'), chart_data: DataTableSchema }),
  v.description(
    'If the data field is a chart.\n\nNote the following behavior:\n- If `column_configs` is not provided, the first row is assumed to contain column headers where applicable.\n- Chart autofill supports a maximum of 100 rows and 20 columns.\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for chart autofill and will result in an error response.',
  ),
)

export type DatasetChartValue = v.InferOutput<typeof DatasetChartValueSchema>

export const DatasetSheetValueSchema = v.pipe(
  v.object({ type: v.literal('sheet'), sheet_data: DataTableSchema }),
  v.description(
    'If the data field is a sheet element.\n\nNote the following behavior:\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for sheet autofill and will result in an error response.',
  ),
)

export type DatasetSheetValue = v.InferOutput<typeof DatasetSheetValueSchema>

export const DatasetValueSchema = v.pipe(
  v.union([
    v.intersect([DatasetImageValueSchema, v.object({ type: v.literal('image') })]),
    v.intersect([DatasetVideoValueSchema, v.object({ type: v.literal('video') })]),
    v.intersect([DatasetTextValueSchema, v.object({ type: v.literal('text') })]),
    v.intersect([DatasetChartValueSchema, v.object({ type: v.literal('chart') })]),
    v.intersect([DatasetSheetValueSchema, v.object({ type: v.literal('sheet') })]),
  ]),
  v.description('The data field to autofill.'),
)

export type DatasetValue = v.InferOutput<typeof DatasetValueSchema>

export const CreateFromBrandTemplateAutofillJobRequestSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('create_from_brand_template'),
      v.description(
        "For backward compatibility, if `type` isn't specified in the request, the request type is assumed to be `create_from_brand_template`.",
      ),
    ),
    brand_template_id: v.pipe(
      v.string(),
      v.description('ID of the input brand template.'),
      v.metadata({ examples: ['DAFVztcvd9z'] }),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the brand template.',
        ),
        v.metadata({ examples: ['My autofilled design'] }),
      ),
    ),
    data: v.pipe(
      v.record(v.string(), DatasetValueSchema),
      v.description('Data object containing the data fields and values to autofill.'),
      v.metadata({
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
    ),
  }),
  v.description('Create a new autofilled design from a brand template.'),
)

export type CreateFromBrandTemplateAutofillJobRequest = v.InferOutput<
  typeof CreateFromBrandTemplateAutofillJobRequestSchema
>

export const CreateFromDesignAutofillJobRequestSchema = v.pipe(
  v.object({
    type: v.literal('create_from_design'),
    design_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('ID of the design to use as the autofill source.'),
      v.metadata({ examples: ['DAFVztcvd9z'] }),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the source design.',
        ),
        v.metadata({ examples: ['My autofilled design'] }),
      ),
    ),
    data: v.pipe(
      v.record(v.string(), DatasetValueSchema),
      v.description('Data object containing the data fields and values to autofill.'),
      v.metadata({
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
    ),
  }),
  v.description(
    'Create a new autofilled design from an existing design that contains autofill data fields.',
  ),
)

export type CreateFromDesignAutofillJobRequest = v.InferOutput<
  typeof CreateFromDesignAutofillJobRequestSchema
>

export const UpdateDesignAutofillJobRequestSchema = v.pipe(
  v.object({
    type: v.literal('update_design'),
    design_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('ID of the design to autofill in place.'),
      v.metadata({ examples: ['DAFVztcvd9z'] }),
    ),
    data: v.pipe(
      v.record(v.string(), DatasetValueSchema),
      v.description('Data object containing the data fields and values to autofill.'),
      v.metadata({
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
    ),
  }),
  v.description('Autofill an existing design in place with the provided data.'),
)

export type UpdateDesignAutofillJobRequest = v.InferOutput<
  typeof UpdateDesignAutofillJobRequestSchema
>

export const CreateDesignAutofillJobRequestSchema = v.pipe(
  v.union([
    v.intersect([
      CreateFromBrandTemplateAutofillJobRequestSchema,
      v.object({ type: v.literal('create_from_brand_template') }),
    ]),
    v.intersect([
      CreateFromDesignAutofillJobRequestSchema,
      v.object({ type: v.literal('create_from_design') }),
    ]),
    v.intersect([
      UpdateDesignAutofillJobRequestSchema,
      v.object({ type: v.literal('update_design') }),
    ]),
  ]),
  v.description(
    "Body parameters for creating a new autofill job. Use the `type` discriminator to choose\nthe autofill mode:\n\n- Use `create_from_brand_template` to create a new design from a brand template.\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type is assumed to be `create_from_brand_template`.",
  ),
)

export type CreateDesignAutofillJobRequest = v.InferOutput<
  typeof CreateDesignAutofillJobRequestSchema
>

export const DesignAutofillStatusSchema = v.pipe(
  v.picklist(['in_progress', 'success', 'failed']),
  v.description('Status of the design autofill job.'),
  v.metadata({ examples: ['success'] }),
)

export type DesignAutofillStatus = v.InferOutput<typeof DesignAutofillStatusSchema>

export const DesignLinksSchema = v.pipe(
  v.object({
    edit_url: v.pipe(
      v.string(),
      v.description(
        'A temporary editing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.',
      ),
      v.metadata({
        examples: [
          'https://www.canva.com/api/design/eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwiZXhwaXJ5IjoxNzQyMDk5NDAzMDc5fQ..GKLx2hrJa3wSSDKQ.hk3HA59qJyxehR-ejzt2DThBW0cbRdMBz7Fb5uCpwD-4o485pCf4kcXt_ypUYX0qMHVeZ131YvfwGPIhbk-C245D8c12IIJSDbZUZTS7WiCOJZQ.sNz3mPSQxsETBvl_-upMYA/edit',
        ],
      }),
    ),
    view_url: v.pipe(
      v.string(),
      v.description(
        'A temporary viewing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.\n',
      ),
      v.metadata({
        examples: [
          'https://www.canva.com/api/design/eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwiZXhwaXJ5IjoxNzQyMDk5NDAzMDc5fQ..GKLx2hrJa3wSSDKQ.hk3HA59qJyxehR-ejzt2DThBW0cbRdMBz7Fb5uCpwD-4o485pCf4kcXt_ypUYX0qMHVeZ131YvfwGPIhbk-C245D8c12IIJSDbZUZTS7WiCOJZQ.sNz3mPSQxsETBvl_-upMYA/view',
        ],
      }),
    ),
  }),
  v.description('A temporary set of URLs for viewing or editing the design.'),
)

export type DesignLinks = v.InferOutput<typeof DesignLinksSchema>

export const DesignSummarySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The design ID.'),
      v.metadata({ examples: ['DAFVztcvd9z'] }),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('The design title.'),
        v.metadata({ examples: ['My summer holiday'] }),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('URL of the design.'),
        v.metadata({ examples: ['https://www.canva.com/design/DAFVztcvd9z/edit'] }),
      ),
    ),
    thumbnail: v.optional(ThumbnailSchema),
    urls: DesignLinksSchema,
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
      v.description(
        'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      ),
      v.metadata({ examples: [1377396000] }),
    ),
    updated_at: v.pipe(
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
        'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      ),
      v.metadata({ examples: [1692928800] }),
    ),
    page_count: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        v.description(
          "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
  }),
  v.description("Basic details about the design, such as the design's ID, title, and URL."),
)

export type DesignSummary = v.InferOutput<typeof DesignSummarySchema>

export const AutofillTrialInformationSchema = v.pipe(
  v.object({
    uses_remaining: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('The number of uses remaining in the free trial.'),
      v.metadata({ examples: [0] }),
    ),
    upgrade_url: v.pipe(
      v.string(),
      v.description(
        'The URL for a user to upgrade their Canva account to a plan with autofill access.',
      ),
      v.metadata({ examples: ['https://www.canva.com/pro/'] }),
    ),
  }),
  v.description(
    "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for users on a Canva plan that doesn't include autofill access. These\nusers have a limited number of autofill uses. Once the trial is exhausted, users must\nupgrade their Canva plan (such as to Canva Pro, Canva Teams, or Canva Enterprise) to\ncontinue using the Autofill API.",
  ),
)

export type AutofillTrialInformation = v.InferOutput<typeof AutofillTrialInformationSchema>

export const CreateDesignAutofillJobResultSchema = v.pipe(
  v.object({
    type: v.literal('create_design'),
    design: DesignSummarySchema,
    trial_information: v.optional(AutofillTrialInformationSchema),
  }),
  v.description("A new autofilled design has been created and saved to the user's root folder."),
)

export type CreateDesignAutofillJobResult = v.InferOutput<
  typeof CreateDesignAutofillJobResultSchema
>

export const UpdateDesignAutofillJobResultSchema = v.pipe(
  v.object({ type: v.literal('update_design'), design: DesignSummarySchema }),
  v.description('The existing design has been autofilled in place.'),
)

export type UpdateDesignAutofillJobResult = v.InferOutput<
  typeof UpdateDesignAutofillJobResultSchema
>

export const DesignAutofillJobResultSchema = v.pipe(
  v.union([
    v.intersect([
      CreateDesignAutofillJobResultSchema,
      v.object({ type: v.literal('create_design') }),
    ]),
    v.intersect([
      UpdateDesignAutofillJobResultSchema,
      v.object({ type: v.literal('update_design') }),
    ]),
  ]),
  v.description('Result of the design autofill job. Only present if job status is `success`.'),
)

export type DesignAutofillJobResult = v.InferOutput<typeof DesignAutofillJobResultSchema>

export const AutofillErrorCodeSchema = v.picklist([
  'autofill_error',
  'thumbnail_generation_error',
  'create_design_error',
  'design_approval_error',
  'trial_quota_exceeded',
  'design_update_error',
])

export type AutofillErrorCode = v.InferOutput<typeof AutofillErrorCodeSchema>

export const AutofillErrorSchema = v.pipe(
  v.object({
    code: AutofillErrorCodeSchema,
    message: v.pipe(v.string(), v.description('A human-readable description of what went wrong.')),
  }),
  v.description('If the autofill job fails, this object provides details about the error.'),
)

export type AutofillError = v.InferOutput<typeof AutofillErrorSchema>

export const DesignAutofillJobSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'ID of the asynchronous job that is creating the design using the provided data.',
      ),
      v.metadata({ examples: ['450a76e7-f96f-43ae-9c37-0e1ce492ac72'] }),
    ),
    status: DesignAutofillStatusSchema,
    result: v.optional(DesignAutofillJobResultSchema),
    error: v.optional(AutofillErrorSchema),
  }),
  v.description('Details about the autofill job.'),
)

export type DesignAutofillJob = v.InferOutput<typeof DesignAutofillJobSchema>

export const CreateDesignAutofillJobResponseSchema = v.object({ job: DesignAutofillJobSchema })

export type CreateDesignAutofillJobResponse = v.InferOutput<
  typeof CreateDesignAutofillJobResponseSchema
>

export const DatasetSchema = v.pipe(
  v.record(v.string(), DatasetValueSchema),
  v.description('Data object containing the data fields and values to autofill.'),
  v.metadata({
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
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const GetDesignAutofillJobResponseSchema = v.object({ job: DesignAutofillJobSchema })

export type GetDesignAutofillJobResponse = v.InferOutput<typeof GetDesignAutofillJobResponseSchema>

export const DatasetFilterSchema = v.optional(v.picklist(['any', 'non_empty']), 'any')

export type DatasetFilter = v.InferOutput<typeof DatasetFilterSchema>

export const BrandTemplateSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('The brand template ID.'),
      v.metadata({ examples: ['DEMzWSwy3BI'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The brand template title, as shown in the Canva UI.'),
      v.metadata({ examples: ['Advertisement Template'] }),
    ),
    view_url: v.pipe(
      v.string(),
      v.description('A URL Canva users can visit to view the brand template.'),
      v.metadata({ examples: ['https://www.canva.com/design/DAE35hE8FA4/view'] }),
    ),
    create_url: v.pipe(
      v.string(),
      v.description('A URL Canva users can visit to create a new design from the template.'),
      v.metadata({ examples: ['https://www.canva.com/design/DAE35hE8FA4/remix'] }),
    ),
    thumbnail: v.optional(ThumbnailSchema),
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
      v.description(
        'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      ),
      v.metadata({ examples: [1704110400] }),
    ),
    updated_at: v.pipe(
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
        'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      ),
      v.metadata({ examples: [1719835200] }),
    ),
  }),
  v.description('An object representing a brand template with associated metadata.'),
)

export type BrandTemplate = v.InferOutput<typeof BrandTemplateSchema>

export const ListBrandTemplatesResponseSchema = v.object({
  continuation: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'If the success response contains a continuation token, the user has access to more\nbrand templates you can list. You can use this token as a query parameter and retrieve\nmore templates from the list, for example\n`/v1/brand-templates?continuation={continuation}`.\nTo retrieve all the brand templates available to the user, you might need to make\nmultiple requests.',
      ),
      v.metadata({
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      }),
    ),
  ),
  items: v.pipe(v.array(BrandTemplateSchema), v.description('The list of brand templates.')),
})

export type ListBrandTemplatesResponse = v.InferOutput<typeof ListBrandTemplatesResponseSchema>

export const GetBrandTemplateResponseSchema = v.pipe(
  v.object({ brand_template: BrandTemplateSchema }),
  v.description('Successful response from a `getBrandTemplate` request.'),
)

export type GetBrandTemplateResponse = v.InferOutput<typeof GetBrandTemplateResponseSchema>

export const BrandTemplateSummarySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('The brand template ID.'),
      v.metadata({ examples: ['DEMzWSwy3BI'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The brand template title, as shown in the Canva UI.'),
      v.metadata({ examples: ['Advertisement Template'] }),
    ),
    view_url: v.pipe(
      v.string(),
      v.description('A URL Canva users can visit to view the brand template.'),
      v.metadata({ examples: ['https://www.canva.com/design/DAE35hE8FA4/view'] }),
    ),
    create_url: v.pipe(
      v.string(),
      v.description('A URL Canva users can visit to create a new design from the template.'),
      v.metadata({ examples: ['https://www.canva.com/design/DAE35hE8FA4/remix'] }),
    ),
    thumbnail: v.optional(ThumbnailSchema),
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
      v.description(
        'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      ),
      v.metadata({ examples: [1704110400] }),
    ),
    updated_at: v.pipe(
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
        'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      ),
      v.metadata({ examples: [1719835200] }),
    ),
  }),
  v.description('An object representing a brand template with associated metadata.'),
)

export type BrandTemplateSummary = v.InferOutput<typeof BrandTemplateSummarySchema>

export const ImageDataFieldSchema = v.pipe(
  v.object({ type: v.literal('image') }),
  v.description(
    'An image data field. You can autofill it with an image by providing its `asset_id`.\n\nYou can also autofill it with a video asset.',
  ),
)

export type ImageDataField = v.InferOutput<typeof ImageDataFieldSchema>

export const TextDataFieldSchema = v.pipe(
  v.object({ type: v.literal('text') }),
  v.description('A text data field. You can autofill it with a text value.'),
)

export type TextDataField = v.InferOutput<typeof TextDataFieldSchema>

export const ChartDataFieldSchema = v.pipe(
  v.object({ type: v.literal('chart') }),
  v.description('A chart data field. You can autofill it with tabular data.'),
)

export type ChartDataField = v.InferOutput<typeof ChartDataFieldSchema>

export const SheetDataFieldSchema = v.pipe(
  v.object({ type: v.literal('sheet') }),
  v.description('A sheet data field. You can autofill it with tabular sheet data.'),
)

export type SheetDataField = v.InferOutput<typeof SheetDataFieldSchema>

export const DataFieldSchema = v.pipe(
  v.union([
    v.intersect([ImageDataFieldSchema, v.object({ type: v.literal('image') })]),
    v.intersect([TextDataFieldSchema, v.object({ type: v.literal('text') })]),
    v.intersect([ChartDataFieldSchema, v.object({ type: v.literal('chart') })]),
    v.intersect([SheetDataFieldSchema, v.object({ type: v.literal('sheet') })]),
  ]),
  v.description('A named data field that can be autofilled.'),
)

export type DataField = v.InferOutput<typeof DataFieldSchema>

export const GetBrandTemplateDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataset: v.pipe(
        v.record(v.string(), DataFieldSchema),
        v.description(
          'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
        ),
        v.metadata({
          examples: [
            {
              cute_pet_image_of_the_day: { type: 'image' },
              cute_pet_witty_pet_says: { type: 'text' },
              cute_pet_sales_chart: { type: 'chart' },
            },
          ],
        }),
      ),
    }),
  ),
  v.description('Successful response from a `getBrandTemplateDataset` request.'),
)

export type GetBrandTemplateDatasetResponse = v.InferOutput<
  typeof GetBrandTemplateDatasetResponseSchema
>

export const PublishBrandTemplateRequestSchema = v.pipe(
  v.object({
    design_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description(
        'The ID of the design to publish as a brand template. If this design is a draft of an existing brand template, that template will be updated. Otherwise, a new brand template is created.',
      ),
      v.metadata({ examples: ['DABCdesign123'] }),
    ),
  }),
  v.description('Request body for publishing a design as a brand template'),
)

export type PublishBrandTemplateRequest = v.InferOutput<typeof PublishBrandTemplateRequestSchema>

export const PublishBrandTemplateResponseSchema = v.pipe(
  v.object({ brand_template: BrandTemplateSchema }),
  v.description(
    'Response from a successful publishBrandTemplate request. Contains the published brand template with all its metadata. Note that the `thumbnail` field might be `null` initially as thumbnails are generated asynchronously.',
  ),
)

export type PublishBrandTemplateResponse = v.InferOutput<typeof PublishBrandTemplateResponseSchema>

export const CapabilitySchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Some APIs are annotated with required capabilities. These endpoints require the user to\npossess the required capabilities in order to be called successfully.',
  ),
)

export type Capability = v.InferOutput<typeof CapabilitySchema>

export const DesignCommentObjectInputSchema = v.pipe(
  v.object({
    type: v.literal('design'),
    design_id: v.pipe(
      v.string(),
      v.description('The ID of the design you want to attach this comment to.'),
      v.metadata({ examples: ['DAFVztcvd9z'] }),
    ),
  }),
  v.description('If the comment is attached to a Canva Design.'),
)

export type DesignCommentObjectInput = v.InferOutput<typeof DesignCommentObjectInputSchema>

export const CommentObjectInputSchema = v.pipe(
  v.union([v.intersect([DesignCommentObjectInputSchema, v.object({ type: v.literal('design') })])]),
  v.description(
    'An object containing identifying information for the design or other object you want to\nattach the comment to.',
  ),
  v.metadata({ examples: [{ design_id: 'DAFVztcvd9z', type: 'design' }] }),
)

export type CommentObjectInput = v.InferOutput<typeof CommentObjectInputSchema>

export const CreateCommentRequestSchema = v.object({
  attached_to: CommentObjectInputSchema,
  message: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
    v.description(
      'The comment message. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
    ),
    v.metadata({ examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'] }),
  ),
  assignee_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
      ),
      v.metadata({ examples: ['oUnPjZ2k2yuhftbWF7873o'] }),
    ),
  ),
})

export type CreateCommentRequest = v.InferOutput<typeof CreateCommentRequestSchema>

export const CreateReplyV2RequestSchema = v.object({
  message_plaintext: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
    v.description(
      'The comment message of the reply in plaintext. This is the reply comment shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`.',
    ),
    v.metadata({ examples: ['Thanks!'] }),
  ),
})

export type CreateReplyV2Request = v.InferOutput<typeof CreateReplyV2RequestSchema>

export const DesignCommentObjectSchema = v.pipe(
  v.object({
    type: v.literal('design'),
    design_id: v.pipe(
      v.string(),
      v.description('The ID of the design this comment is attached to.'),
      v.metadata({ examples: ['DAFVztcvd9z'] }),
    ),
  }),
  v.description('If the comment is attached to a Canva Design.'),
  v.metadata({ deprecated: true }),
)

export type DesignCommentObject = v.InferOutput<typeof DesignCommentObjectSchema>

export const CommentObjectSchema = v.pipe(
  v.union([v.intersect([DesignCommentObjectSchema, v.object({ type: v.literal('design') })])]),
  v.description(
    'Identifying information about the object (such as a design) that the comment is attached to.',
  ),
  v.metadata({ examples: [{ design_id: 'DAFVztcvd9z', type: 'design' }], deprecated: true }),
)

export type CommentObject = v.InferOutput<typeof CommentObjectSchema>

export const UserSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the user.'),
      v.metadata({ examples: ['uKakKUfI03Fg8k2gZ6OkT'] }),
    ),
    display_name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the user as shown in the Canva UI.'),
        v.metadata({ examples: ['John Doe'] }),
      ),
    ),
  }),
  v.description('Metadata for the user, consisting of the User ID and display name.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const ParentCommentSchema = v.pipe(
  v.object({
    type: v.literal('parent'),
    id: v.pipe(
      v.string(),
      v.description(
        'The ID of the comment.\n\nYou can use this ID to create replies to the comment using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
      ),
      v.metadata({ examples: ['KeAbiEAjZEj'] }),
    ),
    attached_to: v.optional(CommentObjectSchema),
    message: v.pipe(
      v.string(),
      v.description(
        'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
      ),
      v.metadata({ examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'] }),
    ),
    author: UserSchema,
    created_at: v.optional(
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
        v.description(
          'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        ),
        v.metadata({ examples: [1692928800] }),
      ),
    ),
    updated_at: v.optional(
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
        v.description(
          'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        ),
        v.metadata({ examples: [1692928900] }),
      ),
    ),
    mentions: v.pipe(
      v.record(v.string(), TeamUserSchema),
      v.description('The Canva users mentioned in the comment.'),
      v.metadata({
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
    ),
    assignee: v.optional(UserSchema),
    resolver: v.optional(UserSchema),
  }),
  v.description(
    'Data about the comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
  ),
  v.metadata({ deprecated: true }),
)

export type ParentComment = v.InferOutput<typeof ParentCommentSchema>

export const CreateCommentResponseSchema = v.object({ comment: ParentCommentSchema })

export type CreateCommentResponse = v.InferOutput<typeof CreateCommentResponseSchema>

export const CommentContentSchema = v.pipe(
  v.object({
    plaintext: v.pipe(
      v.string(),
      v.description(
        'The content in plaintext.\nAny user mention tags are shown in the format `[user_id:team_id]`.',
      ),
      v.metadata({ examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'] }),
    ),
    markdown: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The content in markdown.\nAny user mention tags are shown in the format `[user_id:team_id]`',
        ),
        v.metadata({
          examples: ['*_Great work_* [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
        }),
      ),
    ),
  }),
  v.description('The content of a comment thread or reply.'),
)

export type CommentContent = v.InferOutput<typeof CommentContentSchema>

export const UserMentionSchema = v.pipe(
  v.object({
    tag: v.pipe(
      v.string(),
      v.description(
        "The mention tag for the user mentioned in the comment thread or reply content. This has the format of the user's user ID and team ID separated by a colon (`user_id:team_id`).",
      ),
      v.metadata({ examples: ['oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP'] }),
    ),
    user: TeamUserSchema,
  }),
  v.description(
    "Information about the user mentioned in a comment thread or reply. Each user mention is keyed using the user's user ID and team ID separated by a colon (`user_id:team_id`).",
  ),
)

export type UserMention = v.InferOutput<typeof UserMentionSchema>

export const CommentThreadTypeSchema = v.pipe(
  v.object({
    type: v.literal('comment'),
    content: CommentContentSchema,
    mentions: v.pipe(
      v.record(v.string(), UserMentionSchema),
      v.description('The Canva users mentioned in the comment thread or reply.'),
      v.metadata({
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
    ),
    assignee: v.optional(UserSchema),
    resolver: v.optional(UserSchema),
  }),
  v.description('A comment thread.'),
)

export type CommentThreadType = v.InferOutput<typeof CommentThreadTypeSchema>

export const AddSuggestedEditSchema = v.pipe(
  v.object({
    type: v.literal('add'),
    text: v.pipe(v.string(), v.metadata({ examples: ['fantastic'] })),
  }),
  v.description('A suggestion to add some text.'),
)

export type AddSuggestedEdit = v.InferOutput<typeof AddSuggestedEditSchema>

export const DeleteSuggestedEditSchema = v.pipe(
  v.object({
    type: v.literal('delete'),
    text: v.pipe(v.string(), v.metadata({ examples: ['just'] })),
  }),
  v.description('A suggestion to delete some text.'),
)

export type DeleteSuggestedEdit = v.InferOutput<typeof DeleteSuggestedEditSchema>

export const SuggestionFormatSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The suggested format change.'),
  v.metadata({ examples: ['font_style'] }),
)

export type SuggestionFormat = v.InferOutput<typeof SuggestionFormatSchema>

export const FormatSuggestedEditSchema = v.pipe(
  v.object({ type: v.literal('format'), format: SuggestionFormatSchema }),
  v.description('A suggestion to format some text.'),
)

export type FormatSuggestedEdit = v.InferOutput<typeof FormatSuggestedEditSchema>

export const SuggestedEditSchema = v.pipe(
  v.union([
    v.intersect([AddSuggestedEditSchema, v.object({ type: v.literal('add') })]),
    v.intersect([DeleteSuggestedEditSchema, v.object({ type: v.literal('delete') })]),
    v.intersect([FormatSuggestedEditSchema, v.object({ type: v.literal('format') })]),
  ]),
  v.description('The type of the suggested edit, along with additional type-specific properties.'),
)

export type SuggestedEdit = v.InferOutput<typeof SuggestedEditSchema>

export const SuggestionStatusSchema = v.pipe(
  v.picklist(['open', 'accepted', 'rejected']),
  v.description('The current status of the suggestion.'),
)

export type SuggestionStatus = v.InferOutput<typeof SuggestionStatusSchema>

export const SuggestionThreadTypeSchema = v.pipe(
  v.object({
    type: v.literal('suggestion'),
    suggested_edits: v.pipe(v.array(SuggestedEditSchema), v.minLength(1)),
    status: SuggestionStatusSchema,
  }),
  v.description('A suggestion thread.'),
)

export type SuggestionThreadType = v.InferOutput<typeof SuggestionThreadTypeSchema>

export const ThreadTypeSchema = v.pipe(
  v.union([
    v.intersect([CommentThreadTypeSchema, v.object({ type: v.literal('comment') })]),
    v.intersect([SuggestionThreadTypeSchema, v.object({ type: v.literal('suggestion') })]),
  ]),
  v.description(
    'The type of the discussion thread, along with additional type-specific properties.',
  ),
)

export type ThreadType = v.InferOutput<typeof ThreadTypeSchema>

export const ThreadSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The ID of the thread.\n\nYou can use this ID to create replies to the thread using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
      ),
      v.metadata({ examples: ['KeAbiEAjZEj'] }),
    ),
    design_id: v.pipe(
      v.string(),
      v.description('The ID of the design that the discussion thread is on.'),
      v.metadata({ examples: ['DAFVztcvd9z'] }),
    ),
    thread_type: ThreadTypeSchema,
    author: v.optional(UserSchema),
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
      v.description(
        'When the thread was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      ),
      v.metadata({ examples: [1692928800] }),
    ),
    updated_at: v.pipe(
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
        'When the thread was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      ),
      v.metadata({ examples: [1692928900] }),
    ),
  }),
  v.description(
    'A discussion thread on a design.\n\nThe `type` of the thread can be found in the `thread_type` object, along with additional type-specific properties.\nThe `author` of the thread might be missing if that user account no longer exists.',
  ),
)

export type Thread = v.InferOutput<typeof ThreadSchema>

export const CreateThreadResponseSchema = v.object({ thread: ThreadSchema })

export type CreateThreadResponse = v.InferOutput<typeof CreateThreadResponseSchema>

export const CreateThreadRequestSchema = v.object({
  message_plaintext: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
    v.description(
      'The comment message in plaintext. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
    ),
    v.metadata({ examples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'] }),
  ),
  assignee_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
      ),
      v.metadata({ examples: ['oUnPjZ2k2yuhftbWF7873o'] }),
    ),
  ),
})

export type CreateThreadRequest = v.InferOutput<typeof CreateThreadRequestSchema>

export const ReplySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the reply.'),
      v.metadata({ examples: ['KeAZEAjijEb'] }),
    ),
    design_id: v.pipe(
      v.string(),
      v.description('The ID of the design that the thread for this reply is attached to.'),
      v.metadata({ examples: ['DAFVztcvd9z'] }),
    ),
    thread_id: v.pipe(
      v.string(),
      v.description('The ID of the thread this reply is in.'),
      v.metadata({ examples: ['KeAbiEAjZEj'] }),
    ),
    author: v.optional(UserSchema),
    content: CommentContentSchema,
    mentions: v.pipe(
      v.record(v.string(), UserMentionSchema),
      v.description('The Canva users mentioned in the comment thread or reply.'),
      v.metadata({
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
      v.description(
        'When the reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      ),
      v.metadata({ examples: [1692929800] }),
    ),
    updated_at: v.pipe(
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
        'When the reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      ),
      v.metadata({ examples: [1692929900] }),
    ),
  }),
  v.description(
    'A reply to a thread.\n\nThe `author` of the reply might be missing if that user account no longer exists.',
  ),
)

export type Reply = v.InferOutput<typeof ReplySchema>

export const CreateReplyV2ResponseSchema = v.object({ reply: ReplySchema })

export type CreateReplyV2Response = v.InferOutput<typeof CreateReplyV2ResponseSchema>

export const ReplyCommentSchema = v.pipe(
  v.object({
    type: v.literal('reply'),
    id: v.pipe(
      v.string(),
      v.description('The ID of the comment.'),
      v.metadata({ examples: ['KeAZEAjijEb'] }),
    ),
    attached_to: v.optional(CommentObjectSchema),
    message: v.pipe(
      v.string(),
      v.description(
        'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
      ),
      v.metadata({ examples: ['Thanks!'] }),
    ),
    author: UserSchema,
    created_at: v.optional(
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
        v.description(
          'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        ),
        v.metadata({ examples: [1692929800] }),
      ),
    ),
    updated_at: v.optional(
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
        v.description(
          'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        ),
        v.metadata({ examples: [1692929900] }),
      ),
    ),
    mentions: v.pipe(
      v.record(v.string(), TeamUserSchema),
      v.description('The Canva users mentioned in the comment.'),
      v.metadata({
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
    ),
    thread_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the comment thread this reply is in. This ID is the same as the `id` of the\nparent comment.',
      ),
      v.metadata({ examples: ['KeAbiEAjZEj'] }),
    ),
  }),
  v.description(
    'Data about the reply comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
  ),
  v.metadata({ deprecated: true }),
)

export type ReplyComment = v.InferOutput<typeof ReplyCommentSchema>

export const CommentSchema = v.pipe(
  v.union([
    v.intersect([ParentCommentSchema, v.object({ type: v.literal('parent') })]),
    v.intersect([ReplyCommentSchema, v.object({ type: v.literal('reply') })]),
  ]),
  v.description(
    'The comment object, which contains metadata about the comment.\nDeprecated in favor of the new `thread` object.',
  ),
  v.metadata({ deprecated: true }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const GetThreadResponseSchema = v.pipe(
  v.partial(v.object({ comment: CommentSchema, thread: ThreadSchema })),
  v.description(
    'Successful response from a `getThread` request.\n\nThe `comment` property is deprecated.\nFor details of a comment thread, please use the `thread` property.',
  ),
)

export type GetThreadResponse = v.InferOutput<typeof GetThreadResponseSchema>

export const GetReplyResponseSchema = v.pipe(
  v.object({ reply: ReplySchema }),
  v.description('Successful response from a `getReply` request.'),
)

export type GetReplyResponse = v.InferOutput<typeof GetReplyResponseSchema>

export const CommentEventTypeEnumSchema = v.pipe(
  v.picklist(['comment', 'reply', 'mention', 'assign', 'resolve']),
  v.description('The type of comment event.'),
  v.metadata({ deprecated: true }),
)

export type CommentEventTypeEnum = v.InferOutput<typeof CommentEventTypeEnumSchema>

export const CommentEventDeprecatedSchema = v.pipe(
  v.object({ type: CommentEventTypeEnumSchema, data: CommentSchema }),
  v.description(
    'Basic details about the comment.\n\nThe `comment` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
  ),
  v.metadata({ deprecated: true }),
)

export type CommentEventDeprecated = v.InferOutput<typeof CommentEventDeprecatedSchema>

export const MentionsSchema = v.pipe(
  v.record(v.string(), TeamUserSchema),
  v.description('The Canva users mentioned in the comment.'),
  v.metadata({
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
)

export type Mentions = v.InferOutput<typeof MentionsSchema>

export const NewCommentEventSchema = v.pipe(
  v.object({
    type: v.literal('new'),
    comment_url: v.pipe(
      v.string(),
      v.description('A URL to the design, focused on the comment thread.'),
      v.metadata({
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    ),
    comment: ThreadSchema,
  }),
  v.description('Event type for a new comment thread.'),
)

export type NewCommentEvent = v.InferOutput<typeof NewCommentEventSchema>

export const AssignedCommentEventSchema = v.pipe(
  v.object({
    type: v.literal('assigned'),
    comment_url: v.pipe(
      v.string(),
      v.description('A URL to the design, focused on the comment thread.'),
      v.metadata({
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    ),
    comment: ThreadSchema,
  }),
  v.description('Event type for a comment thread that has been assigned.'),
)

export type AssignedCommentEvent = v.InferOutput<typeof AssignedCommentEventSchema>

export const ResolvedCommentEventSchema = v.pipe(
  v.object({
    type: v.literal('resolved'),
    comment_url: v.pipe(
      v.string(),
      v.description('A URL to the design, focused on the comment thread.'),
      v.metadata({
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    ),
    comment: ThreadSchema,
  }),
  v.description('Event type for a comment thread that has been resolved.'),
)

export type ResolvedCommentEvent = v.InferOutput<typeof ResolvedCommentEventSchema>

export const ReplyCommentEventSchema = v.pipe(
  v.object({
    type: v.literal('reply'),
    reply_url: v.pipe(
      v.string(),
      v.description('A URL to the design, focused on the comment reply.'),
      v.metadata({
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    ),
    reply: ReplySchema,
  }),
  v.description('Event type for a reply to a comment thread.'),
)

export type ReplyCommentEvent = v.InferOutput<typeof ReplyCommentEventSchema>

export const ThreadMentionEventContentSchema = v.pipe(
  v.object({
    type: v.literal('thread'),
    comment_url: v.pipe(
      v.string(),
      v.description('A URL to the design, focused on the comment thread.'),
      v.metadata({
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    ),
    comment: ThreadSchema,
  }),
  v.description('Content for a mention in a comment thread.'),
)

export type ThreadMentionEventContent = v.InferOutput<typeof ThreadMentionEventContentSchema>

export const ReplyMentionEventContentSchema = v.pipe(
  v.object({
    type: v.literal('reply'),
    reply_url: v.pipe(
      v.string(),
      v.description('A URL to the design, focused on the comment reply.'),
      v.metadata({
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    ),
    reply: ReplySchema,
  }),
  v.description('Content for a mention in a comment reply.'),
)

export type ReplyMentionEventContent = v.InferOutput<typeof ReplyMentionEventContentSchema>

export const MentionEventContentSchema = v.pipe(
  v.union([
    v.intersect([ThreadMentionEventContentSchema, v.object({ type: v.literal('thread') })]),
    v.intersect([ReplyMentionEventContentSchema, v.object({ type: v.literal('reply') })]),
  ]),
  v.description(
    'The type of mention event content, along with additional type-specific properties.',
  ),
)

export type MentionEventContent = v.InferOutput<typeof MentionEventContentSchema>

export const MentionCommentEventSchema = v.pipe(
  v.object({ type: v.literal('mention'), content: MentionEventContentSchema }),
  v.description('Event type for a mention in a comment thread or reply.'),
)

export type MentionCommentEvent = v.InferOutput<typeof MentionCommentEventSchema>

export const CommentEventSchema = v.pipe(
  v.union([
    v.intersect([NewCommentEventSchema, v.object({ type: v.literal('new') })]),
    v.intersect([AssignedCommentEventSchema, v.object({ type: v.literal('assigned') })]),
    v.intersect([ResolvedCommentEventSchema, v.object({ type: v.literal('resolved') })]),
    v.intersect([ReplyCommentEventSchema, v.object({ type: v.literal('reply') })]),
    v.intersect([MentionCommentEventSchema, v.object({ type: v.literal('mention') })]),
  ]),
  v.description('The type of comment event, including additional type-specific properties.'),
)

export type CommentEvent = v.InferOutput<typeof CommentEventSchema>

export const ListRepliesResponseSchema = v.pipe(
  v.object({
    continuation: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the success response contains a continuation token, the list contains more items\nyou can list. You can use this token as a query parameter and retrieve more items\nfrom the list, for example `?continuation={continuation}`.\n\nTo retrieve all items, you might need to make multiple requests.',
        ),
        v.metadata({
          examples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    ),
    items: v.array(ReplySchema),
  }),
  v.description('Successful response from a `listReplies` request.'),
)

export type ListRepliesResponse = v.InferOutput<typeof ListRepliesResponseSchema>

export const NewSuggestionEventTypeSchema = v.pipe(
  v.object({
    type: v.literal('new'),
    suggestion_url: v.pipe(
      v.string(),
      v.description('A URL to the design, focused on the suggestion.'),
      v.metadata({
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    ),
    suggestion: ThreadSchema,
  }),
  v.description('Event type for a new suggestion.'),
)

export type NewSuggestionEventType = v.InferOutput<typeof NewSuggestionEventTypeSchema>

export const AcceptedSuggestionEventTypeSchema = v.pipe(
  v.object({
    type: v.literal('accepted'),
    suggestion_url: v.pipe(
      v.string(),
      v.description('A URL to the design, focused on the suggestion.'),
      v.metadata({
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    ),
    suggestion: ThreadSchema,
  }),
  v.description('Event type for a suggestion that has been accepted.'),
)

export type AcceptedSuggestionEventType = v.InferOutput<typeof AcceptedSuggestionEventTypeSchema>

export const RejectedSuggestionEventTypeSchema = v.pipe(
  v.object({
    type: v.literal('rejected'),
    suggestion_url: v.pipe(
      v.string(),
      v.description('A URL to the design, focused on the suggestion.'),
      v.metadata({
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    ),
    suggestion: ThreadSchema,
  }),
  v.description('Event type for a suggestion that has been rejected.'),
)

export type RejectedSuggestionEventType = v.InferOutput<typeof RejectedSuggestionEventTypeSchema>

export const ReplySuggestionEventTypeSchema = v.pipe(
  v.object({
    type: v.literal('reply'),
    reply_url: v.pipe(
      v.string(),
      v.description('A URL to the design, focused on the suggestion reply.'),
      v.metadata({
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    ),
    reply: ReplySchema,
  }),
  v.description('Event type for a reply to a suggestion.'),
)

export type ReplySuggestionEventType = v.InferOutput<typeof ReplySuggestionEventTypeSchema>

export const MentionSuggestionEventTypeSchema = v.pipe(
  v.object({
    type: v.literal('mention'),
    reply_url: v.pipe(
      v.string(),
      v.description('A URL to the design, focused on the suggestion reply.'),
      v.metadata({
        examples: [
          'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
        ],
      }),
    ),
    reply: ReplySchema,
  }),
  v.description('Event type for a mention in a reply to a suggestion.'),
)

export type MentionSuggestionEventType = v.InferOutput<typeof MentionSuggestionEventTypeSchema>

export const SuggestionEventTypeSchema = v.pipe(
  v.union([
    v.intersect([NewSuggestionEventTypeSchema, v.object({ type: v.literal('new') })]),
    v.intersect([AcceptedSuggestionEventTypeSchema, v.object({ type: v.literal('accepted') })]),
    v.intersect([RejectedSuggestionEventTypeSchema, v.object({ type: v.literal('rejected') })]),
    v.intersect([ReplySuggestionEventTypeSchema, v.object({ type: v.literal('reply') })]),
    v.intersect([MentionSuggestionEventTypeSchema, v.object({ type: v.literal('mention') })]),
  ]),
  v.description('The type of suggestion event, along with additional type-specific properties.'),
)

export type SuggestionEventType = v.InferOutput<typeof SuggestionEventTypeSchema>

export const UserMentionsSchema = v.pipe(
  v.record(v.string(), UserMentionSchema),
  v.description('The Canva users mentioned in the comment thread or reply.'),
  v.metadata({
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
)

export type UserMentions = v.InferOutput<typeof UserMentionsSchema>

export const EdDsaJwkSchema = v.pipe(
  v.object({
    kid: v.pipe(
      v.string(),
      v.description(
        'The `kid` (key ID) is a unique identifier for a public key. When the keys used\nto sign webhooks are rotated, you can use this ID to select the correct key\nwithin a JWK Set during the key rollover. The `kid` value is case-sensitive.',
      ),
    ),
    kty: v.pipe(
      v.string(),
      v.description(
        'The `kty` (key type) identifies the cryptographic algorithm family used with\nthe key, such as "RSA" or "EC". Only Octet Key Pairs\n(`OKPs`) are supported.\nThe `kty` value is case-sensitive. For more information on the `kty` property\nand OKPs, see [RFC-8037 — "kty" (Key Type)\nParameter](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
      ),
    ),
    crv: v.pipe(
      v.string(),
      v.description(
        'The `crv` (curve) property identifies the curve used for elliptical curve\nencryptions. Only "Ed25519" is supported. For more information on the `crv`\nproperty, see [RFC-8037 — Key Type\n"OKP"](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
      ),
    ),
    x: v.pipe(
      v.string(),
      v.description(
        'The `x` property is the public key of an elliptical curve encryption. The key\nis Base64urlUInt-encoded. For more information on the `x` property, see\n[RFC-8037 — "x" (X Coordinate)\nParameter](https://www.rfc-editor.org/rfc/rfc8037#section-2).',
      ),
    ),
  }),
  v.description(
    'A JSON Web Key Set (JWKS) using the Edwards-curve Digital Signature Algorithm (EdDSA), as\ndescribed in [RFC-8037](https://www.rfc-editor.org/rfc/rfc8037.html#appendix-A).',
  ),
)

export type EdDsaJwk = v.InferOutput<typeof EdDsaJwkSchema>

export const GetSigningPublicKeysResponseSchema = v.object({
  keys: v.pipe(
    v.array(EdDsaJwkSchema),
    v.description(
      'A Json Web Key Set (JWKS) with public keys used for signing webhooks. You can use this JWKS\nto verify that a webhook was sent from Canva.',
    ),
    v.metadata({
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
  ),
})

export type GetSigningPublicKeysResponse = v.InferOutput<typeof GetSigningPublicKeysResponseSchema>

export const SortByTypeSchema = v.optional(
  v.picklist([
    'relevance',
    'modified_descending',
    'modified_ascending',
    'title_descending',
    'title_ascending',
  ]),
  'relevance',
)

export type SortByType = v.InferOutput<typeof SortByTypeSchema>

export const OwnershipTypeSchema = v.optional(v.picklist(['any', 'owned', 'shared']), 'any')

export type OwnershipType = v.InferOutput<typeof OwnershipTypeSchema>

export const DesignTypeOutputNameSchema = v.pipe(
  v.picklist(['doc', 'email', 'presentation', 'sheet', 'whiteboard', 'custom', 'unknown']),
  v.description(
    "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
  ),
  v.metadata({ examples: ['presentation'] }),
)

export type DesignTypeOutputName = v.InferOutput<typeof DesignTypeOutputNameSchema>

export const DesignSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The design ID.'),
      v.metadata({ examples: ['DAFVztcvd9z'] }),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('The design title.'),
        v.metadata({ examples: ['My summer holiday'] }),
      ),
    ),
    owner: TeamUserSummarySchema,
    thumbnail: v.optional(ThumbnailSchema),
    urls: DesignLinksSchema,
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
      v.description(
        'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      ),
      v.metadata({ examples: [1377396000] }),
    ),
    updated_at: v.pipe(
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
        'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      ),
      v.metadata({ examples: [1692928800] }),
    ),
    page_count: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        v.description(
          "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
        ),
        v.metadata({ examples: [5] }),
      ),
    ),
    design_types: v.pipe(
      v.array(DesignTypeOutputNameSchema),
      v.description(
        "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
      ),
      v.metadata({ examples: [['presentation']] }),
    ),
  }),
  v.description('The design object, which contains metadata about the design.'),
)

export type Design = v.InferOutput<typeof DesignSchema>

export const GetListDesignResponseSchema = v.object({
  continuation: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "A continuation token.\nIf the success response contains a continuation token, the list contains more designs\nyou can list. You can use this token as a query parameter and retrieve more\ndesigns from the list, for example\n`/v1/designs?continuation={continuation}`.\n\nTo retrieve all of a user's designs, you might need to make multiple requests.",
      ),
      v.metadata({
        examples: [
          'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
        ],
      }),
    ),
  ),
  items: v.pipe(v.array(DesignSchema), v.description('The list of designs.')),
})

export type GetListDesignResponse = v.InferOutput<typeof GetListDesignResponseSchema>

export const PresetDesignTypeNameSchema = v.pipe(
  v.picklist(['doc', 'email', 'presentation', 'whiteboard']),
  v.description('The name of the design type.'),
)

export type PresetDesignTypeName = v.InferOutput<typeof PresetDesignTypeNameSchema>

export const PresetDesignTypeInputSchema = v.pipe(
  v.object({ type: v.literal('preset'), name: PresetDesignTypeNameSchema }),
  v.description('Provide the common design type.'),
)

export type PresetDesignTypeInput = v.InferOutput<typeof PresetDesignTypeInputSchema>

export const CustomDesignTypeInputSchema = v.pipe(
  v.object({
    type: v.literal('custom'),
    width: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(40),
        v.maxValue(8000),
      ),
      v.description('The width of the design, in pixels.'),
      v.metadata({ examples: [320] }),
    ),
    height: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(40),
        v.maxValue(8000),
      ),
      v.description('The height of the design, in pixels.'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.description(
    'Provide the width and height to define a custom design type.\n\nEach dimension must be between 40 and 8000 pixels, and the\ntotal area (width × height) must not exceed 25,000,000 pixels\nsquared. For example, a design with a width of 8000 pixels can\nhave a maximum height of 3125 pixels.',
  ),
)

export type CustomDesignTypeInput = v.InferOutput<typeof CustomDesignTypeInputSchema>

export const DesignTypeInputSchema = v.pipe(
  v.union([
    v.intersect([PresetDesignTypeInputSchema, v.object({ type: v.literal('preset') })]),
    v.intersect([CustomDesignTypeInputSchema, v.object({ type: v.literal('custom') })]),
  ]),
  v.description('The desired design type.'),
)

export type DesignTypeInput = v.InferOutput<typeof DesignTypeInputSchema>

export const DesignTypeCreateDesignRequestSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('type_and_asset'),
      v.description(
        "For backward compatibility, if `type` isn't specified in the request, the request type will be assumed to be `type_and_asset`.",
      ),
    ),
    design_type: v.optional(DesignTypeInputSchema),
    asset_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of an asset to insert into the created design. Currently, this only supports image assets.',
        ),
        v.metadata({ examples: ['Msd59349ff'] }),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the design.'),
        v.metadata({ examples: ['My Holiday Presentation'] }),
      ),
    ),
  }),
  v.description(
    'Create a design by specifying the design type and/or an asset.\nAt least one of `design_type` or `asset_id` must be defined.',
  ),
)

export type DesignTypeCreateDesignRequest = v.InferOutput<
  typeof DesignTypeCreateDesignRequestSchema
>

export const DesignCreateDesignRequestSchema = v.pipe(
  v.object({
    type: v.literal('design'),
    design_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('The ID of the design to copy.'),
      v.metadata({ examples: ['DAFVztcvetc'] }),
    ),
    page_numbers: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.minLength(1),
        ),
        v.description(
          'The pages to copy from the source design. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
        ),
      ),
    ),
  }),
  v.description(
    "<Warning>\n\nCreating a copy of an existing design is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy of an existing design.",
  ),
)

export type DesignCreateDesignRequest = v.InferOutput<typeof DesignCreateDesignRequestSchema>

export const BrandTemplateCreateDesignRequestSchema = v.pipe(
  v.object({
    type: v.literal('brand_template'),
    brand_template_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('The ID of the brand template used to create a design copy.'),
      v.metadata({ examples: ['EDMzWSwy3BI'] }),
    ),
    page_numbers: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.minLength(1),
        ),
        v.description(
          'The pages to copy from the brand template. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
        ),
      ),
    ),
  }),
  v.description(
    "<Warning>\n\nCreating a copy from a brand template is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy from a brand template.",
  ),
)

export type BrandTemplateCreateDesignRequest = v.InferOutput<
  typeof BrandTemplateCreateDesignRequestSchema
>

export const CreateDesignRequestSchema = v.pipe(
  v.union([
    v.intersect([
      DesignTypeCreateDesignRequestSchema,
      v.object({ type: v.literal('type_and_asset') }),
    ]),
    v.intersect([DesignCreateDesignRequestSchema, v.object({ type: v.literal('design') })]),
    v.intersect([
      BrandTemplateCreateDesignRequestSchema,
      v.object({ type: v.literal('brand_template') }),
    ]),
  ]),
  v.description(
    "Body parameters for creating a new design. Use the `type` discriminator to choose the creation mode:\n\n- Use `type_and_asset` to create a design by specifying the design type and/or an asset.\n- Use `design` to create a copy of an existing design (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n- Use `brand_template` to create a design from a brand template (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type will be assumed to be `type_and_asset`.",
  ),
)

export type CreateDesignRequest = v.InferOutput<typeof CreateDesignRequestSchema>

export const CreateDesignResponseSchema = v.pipe(
  v.object({ design: DesignSchema }),
  v.description('Details about the new design.'),
)

export type CreateDesignResponse = v.InferOutput<typeof CreateDesignResponseSchema>

export const PrintPartnerDesignDimensionsUnitsSchema = v.pipe(
  v.picklist(['in', 'cm', 'mm']),
  v.description('The units of the dimensions.'),
)

export type PrintPartnerDesignDimensionsUnits = v.InferOutput<
  typeof PrintPartnerDesignDimensionsUnitsSchema
>

export const PrintPartnerDesignDimensionsSchema = v.pipe(
  v.object({
    width: v.pipe(
      v.pipe(v.number(), v.minValue(1)),
      v.description('The width of the design.'),
      v.metadata({ examples: [595] }),
    ),
    height: v.pipe(
      v.pipe(v.number(), v.minValue(1)),
      v.description('The height of the design.'),
      v.metadata({ examples: [1295] }),
    ),
    units: PrintPartnerDesignDimensionsUnitsSchema,
  }),
  v.description(
    'Dimensions of the design. Used to match a product type, or to create a custom-size design if\nno product matches.\n\nWhen no matching product is found, the dimensions of each side, converted to pixels, must be\nbetween 40 and 8000, and the total area (width × height) must not exceed 25,000,000 pixels\nsquared.',
  ),
)

export type PrintPartnerDesignDimensions = v.InferOutput<typeof PrintPartnerDesignDimensionsSchema>

export const PrintPartnerDimensionsDesignSourceSchema = v.pipe(
  v.object({
    type: v.literal('dimensions'),
    dimensions: PrintPartnerDesignDimensionsSchema,
    product_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The product type is used alongside your dimensions to find a matching product in Canva Print's product catalogue, and templates for that product are recommended. If no match is found, only dimensions are used, so templates may include unrelated product types.",
        ),
        v.metadata({ examples: ['tshirt'] }),
      ),
    ),
  }),
  v.description(
    'Creates a design that matches your dimensions. Add a product type for more precise template matches.',
  ),
)

export type PrintPartnerDimensionsDesignSource = v.InferOutput<
  typeof PrintPartnerDimensionsDesignSourceSchema
>

export const PrintPartnerProductIdDesignSourceSchema = v.pipe(
  v.object({
    type: v.literal('partner_product_id'),
    partner_product_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('The ID of the partner-defined product.'),
      v.metadata({ examples: ['CVAFDC1091'] }),
    ),
  }),
  v.description('Creates a design using an external partner product ID.'),
)

export type PrintPartnerProductIdDesignSource = v.InferOutput<
  typeof PrintPartnerProductIdDesignSourceSchema
>

export const PrintPartnerDesignSourceSchema = v.pipe(
  v.union([
    v.intersect([
      PrintPartnerDimensionsDesignSourceSchema,
      v.object({ type: v.literal('dimensions') }),
    ]),
    v.intersect([
      PrintPartnerProductIdDesignSourceSchema,
      v.object({ type: v.literal('partner_product_id') }),
    ]),
  ]),
  v.description('The desired source for the design creation.'),
)

export type PrintPartnerDesignSource = v.InferOutput<typeof PrintPartnerDesignSourceSchema>

export const CreatePrintPartnerDesignRequestSchema = v.pipe(
  v.object({
    design_source: PrintPartnerDesignSourceSchema,
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the design.'),
        v.metadata({ examples: ['My Holiday Presentation'] }),
      ),
    ),
    bleed: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(150000),
        ),
        3000,
      ),
      v.description(
        'Bleed in microns to apply around the design in the editor. Bleed is the area\noutside the trim line used to avoid white edges after cutting. Use 0 for no bleed. If bleed is not\nspecified, a default of 3000 microns is used.',
      ),
    ),
    min_pages: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(500),
        ),
        v.description(
          'Minimum number of pages the design must have in the editor. The user cannot\nreduce the page count below this value. If both min_pages and max_pages are\nprovided, min_pages must be less than or equal to max_pages.',
        ),
      ),
    ),
    max_pages: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(500),
        ),
        v.description(
          'Maximum number of pages the design can have in the editor. The user cannot\nadd pages beyond this value. If both min_pages and max_pages are provided,\nmin_pages must be less than or equal to max_pages.',
        ),
      ),
    ),
  }),
  v.description('Body parameters for creating a new design for a Print Partner.'),
)

export type CreatePrintPartnerDesignRequest = v.InferOutput<
  typeof CreatePrintPartnerDesignRequestSchema
>

export const CreatePrintPartnerDesignResponseSchema = v.pipe(
  v.object({ design: DesignSchema }),
  v.description('Details about the new design.'),
)

export type CreatePrintPartnerDesignResponse = v.InferOutput<
  typeof CreatePrintPartnerDesignResponseSchema
>

export const GetDesignResponseSchema = v.pipe(
  v.object({ design: DesignSchema }),
  v.description('Successful response from a `getDesign` request.'),
)

export type GetDesignResponse = v.InferOutput<typeof GetDesignResponseSchema>

export const GetPrintPartnerDesignResponseSchema = v.pipe(
  v.object({ design: DesignSchema }),
  v.description('Successful response from a `getPrintPartnerDesign` request.'),
)

export type GetPrintPartnerDesignResponse = v.InferOutput<
  typeof GetPrintPartnerDesignResponseSchema
>

export const PageDimensionsSchema = v.pipe(
  v.object({
    width: v.pipe(
      v.number(),
      v.description('The width of the design page in pixels.'),
      v.metadata({ examples: [595] }),
    ),
    height: v.pipe(
      v.number(),
      v.description('The height of the design page in pixels.'),
      v.metadata({ examples: [1295] }),
    ),
  }),
  v.description(
    'The dimensions of a design page, if it is bounded. Design pages for non-bounded designs like Whiteboards and Docs will not include this property.',
  ),
)

export type PageDimensions = v.InferOutput<typeof PageDimensionsSchema>

export const DesignPageSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the page. This ID is unique within the design and can be used to\ncorrelate a page with per-page data from other APIs.\n\nSome designs might not have page IDs, in which case this property is omitted.',
        ),
        v.metadata({ examples: ['PB2NFQ9W78kLDFCK'] }),
      ),
    ),
    index: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(500),
      ),
      v.description(
        'WARNING: This property is deprecated. Use `page_number` instead, which returns an identical value.\n\nThe index of the page in the design. The first page in a design has the index value `1`.',
      ),
      v.metadata({ deprecated: true }),
    ),
    page_number: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(500),
      ),
      v.description(
        'The 1-based page number within the design. The first page in a design has the value `1`.',
      ),
      v.metadata({ examples: [1] }),
    ),
    dimensions: v.optional(PageDimensionsSchema),
    thumbnail: v.optional(ThumbnailSchema),
    design_type: DesignTypeOutputNameSchema,
  }),
  v.description('Basic details about a page in a design, such as the page number and thumbnail.'),
)

export type DesignPage = v.InferOutput<typeof DesignPageSchema>

export const GetDesignPagesResponseSchema = v.pipe(
  v.object({ items: v.pipe(v.array(DesignPageSchema), v.description('The list of pages.')) }),
  v.description('Successful response from a `getDesignPages` request.'),
)

export type GetDesignPagesResponse = v.InferOutput<typeof GetDesignPagesResponseSchema>

export const PdfExportFormatOptionSchema = v.pipe(
  v.partial(
    v.object({
      page_numbers: v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        ),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    }),
  ),
  v.description('Whether the design can be exported as a PDF.'),
)

export type PdfExportFormatOption = v.InferOutput<typeof PdfExportFormatOptionSchema>

export const JpgExportFormatOptionSchema = v.pipe(
  v.partial(
    v.object({
      page_numbers: v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        ),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    }),
  ),
  v.description('Whether the design can be exported as a JPEG.'),
)

export type JpgExportFormatOption = v.InferOutput<typeof JpgExportFormatOptionSchema>

export const PngExportFormatOptionSchema = v.pipe(
  v.partial(
    v.object({
      page_numbers: v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        ),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    }),
  ),
  v.description('Whether the design can be exported as a PNG.'),
)

export type PngExportFormatOption = v.InferOutput<typeof PngExportFormatOptionSchema>

export const SvgExportFormatOptionSchema = v.pipe(
  v.partial(
    v.object({
      page_numbers: v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        ),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    }),
  ),
  v.description('Whether the design can be exported as an SVG.'),
)

export type SvgExportFormatOption = v.InferOutput<typeof SvgExportFormatOptionSchema>

export const PptxExportFormatOptionSchema = v.pipe(
  v.partial(
    v.object({
      page_numbers: v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        ),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    }),
  ),
  v.description('Whether the design can be exported as a PPTX.'),
)

export type PptxExportFormatOption = v.InferOutput<typeof PptxExportFormatOptionSchema>

export const GifExportFormatOptionSchema = v.pipe(
  v.partial(
    v.object({
      page_numbers: v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        ),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    }),
  ),
  v.description('Whether the design can be exported as a GIF.'),
)

export type GifExportFormatOption = v.InferOutput<typeof GifExportFormatOptionSchema>

export const Mp4ExportFormatOptionSchema = v.pipe(
  v.partial(
    v.object({
      page_numbers: v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        ),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    }),
  ),
  v.description('Whether the design can be exported as an MP4.'),
)

export type Mp4ExportFormatOption = v.InferOutput<typeof Mp4ExportFormatOptionSchema>

export const HtmlBundleExportFormatOptionSchema = v.pipe(
  v.partial(
    v.object({
      page_numbers: v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        ),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    }),
  ),
  v.description('Whether the design can be exported as an HTML bundle.'),
)

export type HtmlBundleExportFormatOption = v.InferOutput<typeof HtmlBundleExportFormatOptionSchema>

export const HtmlStandaloneExportFormatOptionSchema = v.pipe(
  v.partial(
    v.object({
      page_numbers: v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        ),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    }),
  ),
  v.description('Whether the design can be exported as an standalone HTML file.'),
)

export type HtmlStandaloneExportFormatOption = v.InferOutput<
  typeof HtmlStandaloneExportFormatOptionSchema
>

export const CsvExportFormatOptionSchema = v.pipe(
  v.partial(
    v.object({
      page_numbers: v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
        ),
        v.metadata({ examples: [[1, 2, 3]] }),
      ),
    }),
  ),
  v.description('Whether the design can be exported as a CSV file.'),
)

export type CsvExportFormatOption = v.InferOutput<typeof CsvExportFormatOptionSchema>

export const ExportFormatOptionsSchema = v.pipe(
  v.partial(
    v.object({
      pdf: PdfExportFormatOptionSchema,
      jpg: JpgExportFormatOptionSchema,
      png: PngExportFormatOptionSchema,
      svg: SvgExportFormatOptionSchema,
      pptx: PptxExportFormatOptionSchema,
      gif: GifExportFormatOptionSchema,
      mp4: Mp4ExportFormatOptionSchema,
      html_bundle: HtmlBundleExportFormatOptionSchema,
      html_standalone: HtmlStandaloneExportFormatOptionSchema,
      csv: CsvExportFormatOptionSchema,
    }),
  ),
  v.description('The available file formats for exporting the design.'),
)

export type ExportFormatOptions = v.InferOutput<typeof ExportFormatOptionsSchema>

export const GetDesignExportFormatsResponseSchema = v.pipe(
  v.object({ formats: ExportFormatOptionsSchema }),
  v.description('Successful response from a `getDesignExportFormats` request.'),
)

export type GetDesignExportFormatsResponse = v.InferOutput<
  typeof GetDesignExportFormatsResponseSchema
>

export const PageNumberSchema = v.pipe(
  v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(1),
    v.maxValue(500),
  ),
  v.description(
    'The 1-based page number within the design. The first page in a design has the value `1`.',
  ),
  v.metadata({ examples: [1] }),
)

export type PageNumber = v.InferOutput<typeof PageNumberSchema>

export const GetDesignDatasetResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataset: v.pipe(
        v.record(v.string(), DataFieldSchema),
        v.description(
          'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
        ),
        v.metadata({
          examples: [
            {
              cute_pet_image_of_the_day: { type: 'image' },
              cute_pet_witty_pet_says: { type: 'text' },
              cute_pet_sales_chart: { type: 'chart' },
            },
          ],
        }),
      ),
    }),
  ),
  v.description('Successful response from a `getDesignDataset` request.'),
)

export type GetDesignDatasetResponse = v.InferOutput<typeof GetDesignDatasetResponseSchema>

export const DatasetDefinitionSchema = v.pipe(
  v.record(v.string(), DataFieldSchema),
  v.description(
    'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
  ),
  v.metadata({
    examples: [
      {
        cute_pet_image_of_the_day: { type: 'image' },
        cute_pet_witty_pet_says: { type: 'text' },
        cute_pet_sales_chart: { type: 'chart' },
      },
    ],
  }),
)

export type DatasetDefinition = v.InferOutput<typeof DatasetDefinitionSchema>

export const DesignGenerationDesignTypeV2Schema = v.pipe(
  v.literal('preset'),
  v.description('The kind of design type to generate.'),
)

export type DesignGenerationDesignTypeV2 = v.InferOutput<typeof DesignGenerationDesignTypeV2Schema>

export const DesignGenerationDesignTypeNameV2Schema = v.pipe(
  v.picklist(['doc', 'presentation']),
  v.description('The name of the design type to generate.'),
)

export type DesignGenerationDesignTypeNameV2 = v.InferOutput<
  typeof DesignGenerationDesignTypeNameV2Schema
>

export const DesignGenerationDesignTypeInputV2Schema = v.pipe(
  v.object({
    type: DesignGenerationDesignTypeV2Schema,
    name: DesignGenerationDesignTypeNameV2Schema,
  }),
  v.description('The preset Canva design type to generate.'),
)

export type DesignGenerationDesignTypeInputV2 = v.InferOutput<
  typeof DesignGenerationDesignTypeInputV2Schema
>

export const DesignGenerationOutlineSectionV2Schema = v.pipe(
  v.object({
    title: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The slide title.'),
      v.metadata({ examples: ['The problem'] }),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description('A short description of what the slide should cover.'),
        v.metadata({
          examples: ['Rooftop solar installations still take more than six weeks to quote.'],
        }),
      ),
    ),
    points: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))),
          v.maxLength(50),
        ),
        v.description('Optional individual points the slide should make.'),
      ),
    ),
  }),
  v.description('One slide in a presentation outline.'),
)

export type DesignGenerationOutlineSectionV2 = v.InferOutput<
  typeof DesignGenerationOutlineSectionV2Schema
>

export const DesignGenerationOutlineV2Schema = v.pipe(
  v.object({
    sections: v.pipe(
      v.array(DesignGenerationOutlineSectionV2Schema),
      v.minLength(1),
      v.maxLength(100),
    ),
  }),
  v.description('The ordered slide structure for a generated presentation.'),
)

export type DesignGenerationOutlineV2 = v.InferOutput<typeof DesignGenerationOutlineV2Schema>

export const CreateDesignGenerationJobRequestV2Schema = v.pipe(
  v.object({
    brief: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
      v.description(
        'A description of the design to generate, including its subject, purpose,\nrequired wording, tone, and visual direction.',
      ),
      v.metadata({
        examples: [
          'A 3-slide pitch deck for a solar-panel startup with an energetic, modern, blue-and-white visual direction.',
        ],
      }),
    ),
    design_type: v.pipe(
      DesignGenerationDesignTypeInputV2Schema,
      v.description('The preset Canva design type to generate. Supports `doc` and `presentation`.'),
    ),
    outline: v.optional(
      v.pipe(
        DesignGenerationOutlineV2Schema,
        v.description(
          'The slide structure to follow. This property is supported only when\n`design_type.name` is `presentation`.',
        ),
      ),
    ),
  }),
  v.description('The brief, design type, and optional presentation outline for generation.'),
)

export type CreateDesignGenerationJobRequestV2 = v.InferOutput<
  typeof CreateDesignGenerationJobRequestV2Schema
>

export const DesignGenerationJobStatusV2Schema = v.pipe(
  v.picklist(['failed', 'in_progress', 'success']),
  v.description(
    'The public status of the job. `result` is present only for `success`, and\n`error` is present only for `failed`.',
  ),
)

export type DesignGenerationJobStatusV2 = v.InferOutput<typeof DesignGenerationJobStatusV2Schema>

export const DesignGenerationJobResultV2Schema = v.pipe(
  v.object({ design: DesignSummarySchema }),
  v.description('Present only when the job status is `success`.'),
)

export type DesignGenerationJobResultV2 = v.InferOutput<typeof DesignGenerationJobResultV2Schema>

export const DesignGenerationJobErrorCodeV2Schema = v.pipe(
  v.picklist(['content_not_allowed', 'generation_failed']),
  v.description('The reason the design generation job failed.'),
)

export type DesignGenerationJobErrorCodeV2 = v.InferOutput<
  typeof DesignGenerationJobErrorCodeV2Schema
>

export const DesignGenerationJobErrorV2Schema = v.pipe(
  v.object({
    code: DesignGenerationJobErrorCodeV2Schema,
    message: v.pipe(v.string(), v.description('A human-readable description of what went wrong.')),
  }),
  v.description('Details about a failed design generation job.'),
)

export type DesignGenerationJobErrorV2 = v.InferOutput<typeof DesignGenerationJobErrorV2Schema>

export const DesignGenerationJobV2Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('The public design generation job ID.'),
      v.metadata({ examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'] }),
    ),
    status: DesignGenerationJobStatusV2Schema,
    result: v.optional(DesignGenerationJobResultV2Schema),
    error: v.optional(DesignGenerationJobErrorV2Schema),
  }),
  v.description('The status and result of a public design generation job.'),
)

export type DesignGenerationJobV2 = v.InferOutput<typeof DesignGenerationJobV2Schema>

export const CreateDesignGenerationJobResponseV2Schema = v.object({
  job: DesignGenerationJobV2Schema,
})

export type CreateDesignGenerationJobResponseV2 = v.InferOutput<
  typeof CreateDesignGenerationJobResponseV2Schema
>

export const GetDesignGenerationJobResponseV2Schema = v.object({ job: DesignGenerationJobV2Schema })

export type GetDesignGenerationJobResponseV2 = v.InferOutput<
  typeof GetDesignGenerationJobResponseV2Schema
>

export const DesignImportMetadataSchema = v.pipe(
  v.object({
    title_base64: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The design\'s title, encoded in Base64.\n\nThe maximum length of a design title in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows titles containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Design 😍" Base64 encoded\nis `TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ==`.',
      ),
      v.metadata({ examples: ['TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ=='] }),
    ),
    mime_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
        ),
        v.metadata({ examples: ['application/pdf'] }),
      ),
    ),
  }),
  v.description(
    'Metadata about the design that you include as a header parameter when importing a design.',
  ),
)

export type DesignImportMetadata = v.InferOutput<typeof DesignImportMetadataSchema>

export const DesignImportStatusSchema = v.pipe(
  v.picklist(['failed', 'in_progress', 'success']),
  v.description('The status of the design import job.'),
  v.metadata({ examples: ['success'] }),
)

export type DesignImportStatus = v.InferOutput<typeof DesignImportStatusSchema>

export const DesignImportJobResultSchema = v.object({
  designs: v.pipe(
    v.array(DesignSummarySchema),
    v.description(
      'A list of designs imported from the external file. It usually contains one item.\nImports with a large number of pages or assets are split into multiple designs.',
    ),
  ),
})

export type DesignImportJobResult = v.InferOutput<typeof DesignImportJobResultSchema>

export const DesignImportErrorCodeSchema = v.pipe(
  v.picklist([
    'design_creation_throttled',
    'design_import_throttled',
    'duplicate_import',
    'internal_error',
    'invalid_file',
    'fetch_failed',
  ]),
  v.description(
    'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
  ),
  v.metadata({ examples: ['design_creation_throttled'] }),
)

export type DesignImportErrorCode = v.InferOutput<typeof DesignImportErrorCodeSchema>

export const DesignImportErrorSchema = v.pipe(
  v.object({
    code: DesignImportErrorCodeSchema,
    message: v.pipe(
      v.string(),
      v.description('A human-readable description of what went wrong.'),
      v.metadata({
        examples: ["We're sorry, but the file upload quota has exceeded. Please try again later."],
      }),
    ),
  }),
  v.description('If the import job fails, this object provides details about the error.'),
)

export type DesignImportError = v.InferOutput<typeof DesignImportErrorSchema>

export const DesignImportJobSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('The ID of the design import job.'),
      v.metadata({ examples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'] }),
    ),
    status: DesignImportStatusSchema,
    result: v.optional(DesignImportJobResultSchema),
    error: v.optional(DesignImportErrorSchema),
  }),
  v.description('The status of the design import job.'),
)

export type DesignImportJob = v.InferOutput<typeof DesignImportJobSchema>

export const CreateDesignImportJobResponseSchema = v.object({ job: DesignImportJobSchema })

export type CreateDesignImportJobResponse = v.InferOutput<
  typeof CreateDesignImportJobResponseSchema
>

export const GetDesignImportJobResponseSchema = v.object({ job: DesignImportJobSchema })

export type GetDesignImportJobResponse = v.InferOutput<typeof GetDesignImportJobResponseSchema>

export const CreateUrlImportJobRequestSchema = v.object({
  title: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description('A title for the design.'),
    v.metadata({ examples: ['My Awesome Design'] }),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
    v.description(
      'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
    ),
  ),
  mime_type: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description(
        'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
      ),
      v.metadata({ examples: ['application/vnd.apple.keynote'] }),
    ),
  ),
})

export type CreateUrlImportJobRequest = v.InferOutput<typeof CreateUrlImportJobRequestSchema>

export const CreateUrlImportJobResponseSchema = v.object({ job: DesignImportJobSchema })

export type CreateUrlImportJobResponse = v.InferOutput<typeof CreateUrlImportJobResponseSchema>

export const GetUrlImportJobResponseSchema = v.object({ job: DesignImportJobSchema })

export type GetUrlImportJobResponse = v.InferOutput<typeof GetUrlImportJobResponseSchema>

export const ImageSourceSchema = v.pipe(
  v.object({
    asset_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description(
        "The ID of an image asset in the user's Canva account.\n\nThe asset must be one of the following image types: `png`, `jpeg`, `gif`,\n`webp`, `heic`, `heif`, `avif`, `tiff`, `jp2`, `jpx`, `jpm`, or `jxr`. Video\nassets are not supported.",
      ),
      v.metadata({ examples: ['Msd59349ff'] }),
    ),
  }),
  v.description('The image to convert into a design.'),
)

export type ImageSource = v.InferOutput<typeof ImageSourceSchema>

export const CreateImageToDesignImportJobRequestSchema = v.object({
  image: ImageSourceSchema,
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('A title for the created design. If not provided, Canva generates a title.'),
      v.metadata({ examples: ['My Image Design'] }),
    ),
  ),
})

export type CreateImageToDesignImportJobRequest = v.InferOutput<
  typeof CreateImageToDesignImportJobRequestSchema
>

export const ImageToDesignImportJobResultSchema = v.object({ design: DesignSummarySchema })

export type ImageToDesignImportJobResult = v.InferOutput<typeof ImageToDesignImportJobResultSchema>

export const ImageToDesignImportErrorCodeSchema = v.pipe(
  v.picklist([
    'bad_input',
    'moderation_error',
    'quota_exceeded',
    'design_creation_throttled',
    'internal_error',
  ]),
  v.description(
    'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
  ),
  v.metadata({ examples: ['bad_input'] }),
)

export type ImageToDesignImportErrorCode = v.InferOutput<typeof ImageToDesignImportErrorCodeSchema>

export const ImageToDesignImportErrorSchema = v.pipe(
  v.object({
    code: ImageToDesignImportErrorCodeSchema,
    message: v.pipe(
      v.string(),
      v.description('A human-readable description of what went wrong.'),
      v.metadata({ examples: ['The image could not be converted into a design.'] }),
    ),
  }),
  v.description('If the import job fails, this object provides details about the error.'),
)

export type ImageToDesignImportError = v.InferOutput<typeof ImageToDesignImportErrorSchema>

export const ImageToDesignImportJobSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('The ID of the image-to-design import job.'),
      v.metadata({ examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'] }),
    ),
    status: DesignImportStatusSchema,
    result: v.optional(ImageToDesignImportJobResultSchema),
    error: v.optional(ImageToDesignImportErrorSchema),
  }),
  v.description('The status and result of an image-to-design import job.'),
)

export type ImageToDesignImportJob = v.InferOutput<typeof ImageToDesignImportJobSchema>

export const CreateImageToDesignImportJobResponseSchema = v.object({
  job: ImageToDesignImportJobSchema,
})

export type CreateImageToDesignImportJobResponse = v.InferOutput<
  typeof CreateImageToDesignImportJobResponseSchema
>

export const GetImageToDesignImportJobResponseSchema = v.object({
  job: ImageToDesignImportJobSchema,
})

export type GetImageToDesignImportJobResponse = v.InferOutput<
  typeof GetImageToDesignImportJobResponseSchema
>

export const FeatureQuotaExceededErrorSchema = v.pipe(
  v.intersect([
    ErrorSchema,
    v.object({
      upsell_url: v.pipe(
        v.string(),
        v.description(
          'URL to redirect users to upgrade their Canva account and reset their quota.',
        ),
      ),
    }),
  ]),
  v.description('Feature quota exceeded'),
)

export type FeatureQuotaExceededError = v.InferOutput<typeof FeatureQuotaExceededErrorSchema>

export const OauthErrorSchema = v.object({
  error: ErrorCodeSchema,
  error_description: v.pipe(
    v.string(),
    v.description('A human-readable description of what went wrong.'),
  ),
})

export type OauthError = v.InferOutput<typeof OauthErrorSchema>

export const ExportQualitySchema = v.pipe(
  v.optional(v.picklist(['regular', 'pro']), 'regular'),
  v.description('Specifies the export quality of the design.'),
)

export type ExportQuality = v.InferOutput<typeof ExportQualitySchema>

export const ExportPageSizeSchema = v.pipe(
  v.optional(v.picklist(['a4', 'a3', 'letter', 'legal']), 'a4'),
  v.description(
    'The paper size of the export PDF file. The `size` attribute is only supported for Documents (Canva Docs).',
  ),
  v.metadata({ examples: ['a4'] }),
)

export type ExportPageSize = v.InferOutput<typeof ExportPageSizeSchema>

export const PdfExportFormatSchema = v.pipe(
  v.object({
    type: v.literal('pdf'),
    export_quality: v.optional(ExportQualitySchema),
    size: v.optional(ExportPageSizeSchema),
    pages: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        ),
        v.metadata({ examples: [[2, 3, 4]] }),
      ),
    ),
  }),
  v.description('Export the design as a PDF. Providing a paper size is optional.'),
)

export type PdfExportFormat = v.InferOutput<typeof PdfExportFormatSchema>

export const JpgExportFormatSchema = v.pipe(
  v.object({
    type: v.literal('jpg'),
    export_quality: v.optional(ExportQualitySchema),
    quality: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
      v.description(
        'For the `jpg` type, the `quality` of the exported JPEG determines how compressed the exported file should be. A _low_ `quality` value will create a file with a smaller file size, but the resulting file will have pixelated artifacts when compared to a file created with a _high_ `quality` value.',
      ),
      v.metadata({ examples: [80] }),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(40),
          v.maxValue(25000),
        ),
        v.description(
          "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        ),
        v.metadata({ examples: [400] }),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(40),
          v.maxValue(25000),
        ),
        v.description(
          "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        ),
        v.metadata({ examples: [400] }),
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        ),
        v.metadata({ examples: [[2, 3, 4]] }),
      ),
    ),
  }),
  v.description(
    "Export the design as a JPEG. Compression quality must be provided. Height or width (or both)\nmay be specified, otherwise the file will be exported at it's default size.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
  ),
)

export type JpgExportFormat = v.InferOutput<typeof JpgExportFormatSchema>

export const PngExportFormatSchema = v.pipe(
  v.object({
    type: v.literal('png'),
    export_quality: v.optional(ExportQualitySchema),
    height: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(40),
          v.maxValue(25000),
        ),
        v.description(
          "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        ),
        v.metadata({ examples: [400] }),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(40),
          v.maxValue(25000),
        ),
        v.description(
          "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        ),
        v.metadata({ examples: [400] }),
      ),
    ),
    lossless: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If set to `true` (default), the PNG is exported without compression.\n\nIf set to `false`, the PNG is compressed using a lossy compression algorithm.\n\nAVAILABILITY: Lossy PNG compression is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `false`, the export operation will fail.',
      ),
    ),
    transparent_background: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If set to `true`, the PNG is exported with a transparent background.\n\nAVAILABILITY: This option is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `true`, the export operation will fail.',
      ),
    ),
    as_single_image: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When `true`, multi-page designs are merged into a single image.\nWhen `false` (default), each page is exported as a separate image.',
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        ),
        v.metadata({ examples: [[2, 3, 4]] }),
      ),
    ),
  }),
  v.description(
    "Export the design as a PNG. Height or width (or both) may be specified, otherwise\nthe file will be exported at it's default size. You may also specify whether to export the\nfile losslessly, and whether to export a multi-page design as a single image.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
  ),
)

export type PngExportFormat = v.InferOutput<typeof PngExportFormatSchema>

export const PptxExportFormatSchema = v.pipe(
  v.object({
    type: v.literal('pptx'),
    pages: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        ),
        v.metadata({ examples: [[2, 3, 4]] }),
      ),
    ),
  }),
  v.description('Export the design as a PPTX.'),
)

export type PptxExportFormat = v.InferOutput<typeof PptxExportFormatSchema>

export const GifExportFormatSchema = v.pipe(
  v.object({
    type: v.literal('gif'),
    export_quality: v.optional(ExportQualitySchema),
    height: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(40),
          v.maxValue(25000),
        ),
        v.description(
          "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        ),
        v.metadata({ examples: [400] }),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(40),
          v.maxValue(25000),
        ),
        v.description(
          "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        ),
        v.metadata({ examples: [400] }),
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        ),
        v.metadata({ examples: [[2, 3, 4]] }),
      ),
    ),
  }),
  v.description(
    "Export the design as a GIF. Height or width (or both) may be specified, otherwise the file\nwill be exported at it's default size. Large designs will be scaled down, and aspect ratio\nwill always be maintained.",
  ),
)

export type GifExportFormat = v.InferOutput<typeof GifExportFormatSchema>

export const Mp4ExportQualitySchema = v.pipe(
  v.picklist([
    'horizontal_480p',
    'horizontal_720p',
    'horizontal_1080p',
    'horizontal_4k',
    'vertical_480p',
    'vertical_720p',
    'vertical_1080p',
    'vertical_4k',
  ]),
  v.description(
    "The resolution of the exported video, as a target number of pixels. The resolution is one of\n`480p`, `720p`, `1080p` or `4k`.\n\nThe exported video always has the same aspect ratio as the design, which matches creating a\ndownload from the Canva editor. The resolution sets how many pixels to target, and the\ndesign's aspect ratio decides how they're split between width and height, so the\n`horizontal` and `vertical` values of a given resolution produce the same output:\n\n- A 2160x3840 portrait design exported as `horizontal_4k` is 2160x3840, not 3840x2160. The\n  orientation in the value's name doesn't rotate or crop the design.\n- A 1000x2000 design exported as `horizontal_720p` is 678x1357, the 1:2 size closest to the\n  921,600 pixels of 1280x720. Aspect ratios that don't match a standard video size aren't\n  rounded to one.\n- A square design exported as `horizontal_4k` or `vertical_4k` is 2880x2880, the square with\n  the same number of pixels as 3840x2160.",
  ),
)

export type Mp4ExportQuality = v.InferOutput<typeof Mp4ExportQualitySchema>

export const Mp4ExportFormatSchema = v.pipe(
  v.object({
    type: v.literal('mp4'),
    export_quality: v.optional(ExportQualitySchema),
    quality: Mp4ExportQualitySchema,
    pages: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        ),
        v.metadata({ examples: [[2, 3, 4]] }),
      ),
    ),
  }),
  v.description('Export the design as an MP4. You must specify the quality of the exported video.'),
)

export type Mp4ExportFormat = v.InferOutput<typeof Mp4ExportFormatSchema>

export const HtmlBundleExportFormatSchema = v.pipe(
  v.object({
    type: v.literal('html_bundle'),
    pages: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.length(1),
        ),
        v.description(
          'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
        ),
        v.metadata({ examples: [[1]] }),
      ),
    ),
  }),
  v.description(
    'Export the email design as an HTML bundle. An HTML bundle is a zip file that contains an HTML file and the associated assets.',
  ),
)

export type HtmlBundleExportFormat = v.InferOutput<typeof HtmlBundleExportFormatSchema>

export const HtmlStandaloneExportFormatSchema = v.pipe(
  v.object({
    type: v.literal('html_standalone'),
    pages: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.length(1),
        ),
        v.description(
          'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
        ),
        v.metadata({ examples: [[1]] }),
      ),
    ),
  }),
  v.description('Export the email design as a standalone HTML file with hosted assets.'),
)

export type HtmlStandaloneExportFormat = v.InferOutput<typeof HtmlStandaloneExportFormatSchema>

export const CsvExportFormatSchema = v.pipe(
  v.object({
    type: v.literal('csv'),
    pages: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        ),
        v.metadata({ examples: [[2, 3, 4]] }),
      ),
    ),
  }),
  v.description(
    'Export the design as a CSV file. CSV export is only available for designs that contain\ntabular data, such as Canva Sheets.',
  ),
)

export type CsvExportFormat = v.InferOutput<typeof CsvExportFormatSchema>

export const ExportFormatSchema = v.pipe(
  v.union([
    v.intersect([PdfExportFormatSchema, v.object({ type: v.literal('pdf') })]),
    v.intersect([JpgExportFormatSchema, v.object({ type: v.literal('jpg') })]),
    v.intersect([PngExportFormatSchema, v.object({ type: v.literal('png') })]),
    v.intersect([PptxExportFormatSchema, v.object({ type: v.literal('pptx') })]),
    v.intersect([GifExportFormatSchema, v.object({ type: v.literal('gif') })]),
    v.intersect([Mp4ExportFormatSchema, v.object({ type: v.literal('mp4') })]),
    v.intersect([HtmlBundleExportFormatSchema, v.object({ type: v.literal('html_bundle') })]),
    v.intersect([
      HtmlStandaloneExportFormatSchema,
      v.object({ type: v.literal('html_standalone') }),
    ]),
    v.intersect([CsvExportFormatSchema, v.object({ type: v.literal('csv') })]),
  ]),
  v.description('Details about the desired export format.'),
)

export type ExportFormat = v.InferOutput<typeof ExportFormatSchema>

export const CreateDesignExportJobRequestSchema = v.pipe(
  v.object({
    design_id: v.pipe(v.string(), v.description('The design ID.')),
    format: ExportFormatSchema,
  }),
  v.description(
    'Body parameters for starting an export job for a design.\nIt must include a design ID, and one of the supported export formats.',
  ),
  v.metadata({
    examples: [{ design_id: 'DAVZr1z5464', format: { type: 'pdf', size: 'a4', pages: [2, 3, 4] } }],
  }),
)

export type CreateDesignExportJobRequest = v.InferOutput<typeof CreateDesignExportJobRequestSchema>

export const DesignExportStatusSchema = v.pipe(
  v.picklist(['failed', 'in_progress', 'success']),
  v.description(
    'The export status of the job. A newly created job will be `in_progress` and will eventually\nbecome `success` or `failed`.',
  ),
)

export type DesignExportStatus = v.InferOutput<typeof DesignExportStatusSchema>

export const ExportErrorCodeSchema = v.pipe(
  v.picklist(['license_required', 'approval_required', 'internal_failure']),
  v.description('If the export failed, this specifies the reason why it failed.'),
)

export type ExportErrorCode = v.InferOutput<typeof ExportErrorCodeSchema>

export const ExportErrorSchema = v.pipe(
  v.object({
    code: ExportErrorCodeSchema,
    message: v.pipe(v.string(), v.description('A human-readable description of what went wrong.')),
  }),
  v.description('If the export fails, this object provides details about the error.'),
)

export type ExportError = v.InferOutput<typeof ExportErrorSchema>

export const ExportJobSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The export job ID.'),
      v.metadata({ examples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'] }),
    ),
    status: DesignExportStatusSchema,
    urls: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Download URL(s) for the completed export job. These URLs expire after 24 hours.\n\nDepending on the design type and export format, there is a download URL for each page in the design. The list is sorted by page order.',
        ),
        v.metadata({ examples: [['https://export-download.canva.com/...']] }),
      ),
    ),
    error: v.optional(ExportErrorSchema),
  }),
  v.description('The status of the export job.'),
)

export type ExportJob = v.InferOutput<typeof ExportJobSchema>

export const CreateDesignExportJobResponseSchema = v.object({ job: ExportJobSchema })

export type CreateDesignExportJobResponse = v.InferOutput<
  typeof CreateDesignExportJobResponseSchema
>

export const PrintPartnerExportDimensionsUnitsSchema = v.pipe(
  v.optional(v.picklist(['px', 'in', 'cm', 'mm']), 'px'),
  v.description('The units of the dimensions. If no units are specified, pixels are used.'),
)

export type PrintPartnerExportDimensionsUnits = v.InferOutput<
  typeof PrintPartnerExportDimensionsUnitsSchema
>

export const PrintPartnerExportDimensionsSchema = v.pipe(
  v.partial(
    v.object({
      width: v.pipe(
        v.pipe(v.number(), v.minValue(1)),
        v.description(
          "The width of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        ),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.minValue(1)),
        v.description(
          "The height of the exported image.  Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
        ),
      ),
      units: PrintPartnerExportDimensionsUnitsSchema,
    }),
  ),
  v.description(
    'Dimensions of the export in the specified units. The design dimensions must be\nwithin a scale factor of 0.3 and 3 of the requested export dimensions.',
  ),
)

export type PrintPartnerExportDimensions = v.InferOutput<typeof PrintPartnerExportDimensionsSchema>

export const PrintPartnerPdfExportFormatSchema = v.pipe(
  v.object({
    type: v.literal('pdf'),
    bleed: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(150000),
        ),
        3000,
      ),
      v.description(
        'The size of the bleed that should be added to the design. The units of the bleed must be microns. This should match the bleed value used when creating the design with the [Create print partner design API](https://www.canva.dev/docs/apps/rest-apis/reference/print-partner/create-print-partner-design/). Use 0 for no bleed. If bleed is not specified, a default of 3000 microns is used.',
      ),
    ),
    crop_marks: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether crop marks should be added to the image.'),
    ),
    cmyk: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the PDF color space should be converted to CMYK.'),
    ),
    pdfx: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the PDF standard should be updated to PDF/X, a printer friendly\nstandard.',
      ),
    ),
  }),
  v.description('Export the design as a Print-quality PDF.'),
)

export type PrintPartnerPdfExportFormat = v.InferOutput<typeof PrintPartnerPdfExportFormatSchema>

export const PrintPartnerJpgExportFormatSchema = v.pipe(
  v.object({ type: v.literal('jpg') }),
  v.description('Export the design as a print-quality JPEG.'),
)

export type PrintPartnerJpgExportFormat = v.InferOutput<typeof PrintPartnerJpgExportFormatSchema>

export const PrintPartnerPngExportFormatSchema = v.pipe(
  v.object({ type: v.literal('png') }),
  v.description('Export the design as a print-quality PNG.'),
)

export type PrintPartnerPngExportFormat = v.InferOutput<typeof PrintPartnerPngExportFormatSchema>

export const PrintPartnerExportFormatSchema = v.pipe(
  v.union([
    v.intersect([PrintPartnerPdfExportFormatSchema, v.object({ type: v.literal('pdf') })]),
    v.intersect([PrintPartnerJpgExportFormatSchema, v.object({ type: v.literal('jpg') })]),
    v.intersect([PrintPartnerPngExportFormatSchema, v.object({ type: v.literal('png') })]),
  ]),
  v.description('Details about the desired export format.'),
)

export type PrintPartnerExportFormat = v.InferOutput<typeof PrintPartnerExportFormatSchema>

export const CreatePrintPartnerDesignExportJobRequestSchema = v.pipe(
  v.object({
    design_id: v.pipe(v.string(), v.description('The design ID.')),
    dimensions: v.optional(PrintPartnerExportDimensionsSchema),
    format: PrintPartnerExportFormatSchema,
    pages: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.description(
          "To specify which pages to export in a multi-page design, provide the page\nnumbers as an array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
        ),
        v.metadata({ examples: [[2, 3, 4]] }),
      ),
    ),
  }),
  v.description(
    'Body parameters for starting a Print Partner export job for a design.\nIt must include a design ID. Canva Docs are not supported for export.',
  ),
  v.metadata({
    examples: [
      {
        design_id: 'DAVZr1z5464',
        format: { type: 'pdf' },
        pages: [2, 3, 4],
        dimensions: { width: 200, height: 300, units: 'px' },
      },
    ],
  }),
)

export type CreatePrintPartnerDesignExportJobRequest = v.InferOutput<
  typeof CreatePrintPartnerDesignExportJobRequestSchema
>

export const CreatePrintPartnerDesignExportJobResponseSchema = v.object({ job: ExportJobSchema })

export type CreatePrintPartnerDesignExportJobResponse = v.InferOutput<
  typeof CreatePrintPartnerDesignExportJobResponseSchema
>

export const GetDesignExportJobResponseSchema = v.object({ job: ExportJobSchema })

export type GetDesignExportJobResponse = v.InferOutput<typeof GetDesignExportJobResponseSchema>

export const ExportHeightSchema = v.pipe(
  v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(40),
    v.maxValue(25000),
  ),
  v.description(
    "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  ),
  v.metadata({ examples: [400] }),
)

export type ExportHeight = v.InferOutput<typeof ExportHeightSchema>

export const ExportWidthSchema = v.pipe(
  v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(40),
    v.maxValue(25000),
  ),
  v.description(
    "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  ),
  v.metadata({ examples: [400] }),
)

export type ExportWidth = v.InferOutput<typeof ExportWidthSchema>

export const FolderItemSortBySchema = v.optional(
  v.picklist([
    'created_ascending',
    'created_descending',
    'modified_ascending',
    'modified_descending',
    'title_ascending',
    'title_descending',
  ]),
  'modified_descending',
)

export type FolderItemSortBy = v.InferOutput<typeof FolderItemSortBySchema>

export const FolderItemTypeSchema = v.picklist(['design', 'folder', 'image', 'brand_template'])

export type FolderItemType = v.InferOutput<typeof FolderItemTypeSchema>

export const FolderItemPinStatusSchema = v.pipe(
  v.optional(v.picklist(['any', 'pinned']), 'any'),
  v.description('Filter folder items by their pinned status.'),
)

export type FolderItemPinStatus = v.InferOutput<typeof FolderItemPinStatusSchema>

export const FolderSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The folder ID.'),
      v.metadata({ examples: ['FAF2lZtloor'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The folder name.'),
      v.metadata({ examples: ['My awesome holiday'] }),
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
      v.description(
        'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      ),
      v.metadata({ examples: [1377396000] }),
    ),
    updated_at: v.pipe(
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
        'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      ),
      v.metadata({ examples: [1692928800] }),
    ),
    thumbnail: v.optional(ThumbnailSchema),
  }),
  v.description('The folder object, which contains metadata about the folder.'),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const GetFolderResponseSchema = v.pipe(
  v.object({ folder: FolderSchema }),
  v.description('The folder ID.'),
)

export type GetFolderResponse = v.InferOutput<typeof GetFolderResponseSchema>

export const CreateFolderRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of the folder.'),
      v.metadata({ examples: ['My awesome holiday'] }),
    ),
    parent_folder_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description(
        "The folder ID of the parent folder. To create a new folder at the top level of a user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.\nTo create it in their Uploads folder, use `uploads`.",
      ),
      v.metadata({ examples: ['FAF2lZtloor'] }),
    ),
  }),
  v.description('Body parameters for creating a new folder.'),
)

export type CreateFolderRequest = v.InferOutput<typeof CreateFolderRequestSchema>

export const CreateFolderResponseSchema = v.pipe(
  v.partial(v.object({ folder: FolderSchema })),
  v.description('Details about the new folder.'),
)

export type CreateFolderResponse = v.InferOutput<typeof CreateFolderResponseSchema>

export const UpdateFolderRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The folder name, as shown in the Canva UI.'),
      v.metadata({ examples: ['My awesome holiday'] }),
    ),
  }),
  v.description("Body parameters for updating the folder's details."),
)

export type UpdateFolderRequest = v.InferOutput<typeof UpdateFolderRequestSchema>

export const UpdateFolderResponseSchema = v.pipe(
  v.partial(v.object({ folder: FolderSchema })),
  v.description('Details about the updated folder.'),
)

export type UpdateFolderResponse = v.InferOutput<typeof UpdateFolderResponseSchema>

export const FolderItemSchema = v.pipe(
  v.object({ type: v.literal('folder'), folder: FolderSchema }),
  v.description('Details about the folder.'),
)

export type FolderItem = v.InferOutput<typeof FolderItemSchema>

export const DesignItemSchema = v.pipe(
  v.object({ type: v.literal('design'), design: DesignSummarySchema }),
  v.description('Details about the design.'),
)

export type DesignItem = v.InferOutput<typeof DesignItemSchema>

export const ImageItemSchema = v.pipe(
  v.object({ type: v.literal('image'), image: AssetSummarySchema }),
  v.description('Details about the image asset.'),
)

export type ImageItem = v.InferOutput<typeof ImageItemSchema>

export const BrandTemplateItemSchema = v.pipe(
  v.object({ type: v.literal('brand_template'), brand_template: BrandTemplateSummarySchema }),
  v.description('Details about the brand template.'),
)

export type BrandTemplateItem = v.InferOutput<typeof BrandTemplateItemSchema>

export const FolderItemSummarySchema = v.pipe(
  v.union([
    v.intersect([FolderItemSchema, v.object({ type: v.literal('folder') })]),
    v.intersect([DesignItemSchema, v.object({ type: v.literal('design') })]),
    v.intersect([ImageItemSchema, v.object({ type: v.literal('image') })]),
    v.intersect([BrandTemplateItemSchema, v.object({ type: v.literal('brand_template') })]),
  ]),
  v.description('Details about the folder item.'),
)

export type FolderItemSummary = v.InferOutput<typeof FolderItemSummarySchema>

export const ListFolderItemsResponseSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(FolderItemSummarySchema),
      v.description('An array of items in the folder.'),
    ),
    continuation: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
        ),
        v.metadata({
          examples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    ),
  }),
  v.description(
    'A list of the items in a folder.\nIf the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
  ),
)

export type ListFolderItemsResponse = v.InferOutput<typeof ListFolderItemsResponseSchema>

export const MoveFolderItemRequestSchema = v.pipe(
  v.object({
    to_folder_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description(
        "The ID of the folder you want to move the item to (the destination folder).\nIf you want to move the item to the top level of a Canva user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.",
      ),
      v.metadata({ examples: ['FAF2lZtloor'] }),
    ),
    item_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      v.description(
        'The ID of the item you want to move. Currently, video assets are not supported.',
      ),
      v.metadata({ examples: ['Msd59349ff'] }),
    ),
  }),
  v.description('Body parameters for moving the folder.'),
)

export type MoveFolderItemRequest = v.InferOutput<typeof MoveFolderItemRequestSchema>

export const FolderSummarySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The folder ID.'),
      v.metadata({ examples: ['FAF2lZtloor'] }),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The folder name, as shown in the Canva UI. This property is deprecated, so you should\nuse the `name` property instead.',
        ),
        v.metadata({ examples: ['My awesome holiday'], deprecated: true }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The folder name, as shown in the Canva UI.'),
      v.metadata({ examples: ['My awesome holiday'] }),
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
      v.description(
        'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      ),
      v.metadata({ examples: [1377396000] }),
    ),
    updated_at: v.pipe(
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
        'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      ),
      v.metadata({ examples: [1692928800] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The folder URL.'),
        v.metadata({ examples: ['https://www.canva.com/folder/FAF2lZtloor'] }),
      ),
    ),
  }),
  v.description(
    'This object contains some folder metadata. You can retrieve additional metadata\nusing the folder ID and the `/v1/folders/{folderId}` endpoint.',
  ),
)

export type FolderSummary = v.InferOutput<typeof FolderSummarySchema>

export const GroupSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the group with permissions to access the design.'),
      v.metadata({ examples: ['dl9n9SoWoExMsw6Ri1iTg'] }),
    ),
    display_name: v.optional(
      v.pipe(
        v.string(),
        v.description('The display name of the group.'),
        v.metadata({ examples: ['Sales team'] }),
      ),
    ),
    external: v.pipe(
      v.boolean(),
      v.description(
        "Is the user making the API call (the authenticated user) and the Canva Group\nfrom different Canva Teams?\n\n- When `true`, the user and the group aren't in the same Canva Team.\n- When `false`, the user and the group are in the same Canva Team.",
      ),
    ),
  }),
  v.description(
    "Metadata for the Canva Group, consisting of the Group ID,\ndisplay name, and whether it's an external Canva Group.",
  ),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const ImageGenerationAspectRatioSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "The aspect ratio of the generated image. Every aspect ratio is supported by every model\nyou can select with `model`, so the choice of model never limits the aspect ratios you\ncan use. The pixel dimensions of the output depend on the model. The job result reports\nthe actual `width` and `height`. If you omit the aspect ratio, Canva chooses one for the\nimage. Don't rely on a specific default: set the aspect ratio when the shape matters.",
  ),
)

export type ImageGenerationAspectRatio = v.InferOutput<typeof ImageGenerationAspectRatioSchema>

export const ImageGenerationModelSchema = v.pipe(
  v.picklist(['craft_v1_2k', 'lucid_origin', 'z_image_turbo']),
  v.description(
    "The model to use for image generation. We recommend omitting this parameter: Canva\nthen selects the best available model for the request and falls back to another\nmodel if one is temporarily unavailable. Set it only if you need a specific model's\noutput. If the requested model can't serve the request, the job fails. Canva never\nuses a different model to serve the request.\n\nThe model strengths below are based on Canva's evaluations. Results vary by\nprompt, so test with your own prompts before pinning a model.",
  ),
)

export type ImageGenerationModel = v.InferOutput<typeof ImageGenerationModelSchema>

export const NoneImageGenerationAssetUploadSchema = v.pipe(
  v.object({ type: v.literal('none') }),
  v.description("Don't save the generated image. The result contains only its download URL."),
)

export type NoneImageGenerationAssetUpload = v.InferOutput<
  typeof NoneImageGenerationAssetUploadSchema
>

export const UploadImageGenerationAssetUploadSchema = v.pipe(
  v.object({
    type: v.literal('upload'),
    asset_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          "A name for the image asset. Canva doesn't localize this value, so provide a name in\nthe user's language. If omitted, Canva generates a name for the asset.",
        ),
        v.metadata({ examples: ['Red apple on a wooden table'] }),
      ),
    ),
  }),
  v.description(
    "Save the generated image as an image asset in the user's Canva account. The asset appears\nin the user's Uploads, and the generated image in the result includes the `asset`\nalongside its download `url`.",
  ),
)

export type UploadImageGenerationAssetUpload = v.InferOutput<
  typeof UploadImageGenerationAssetUploadSchema
>

export const ImageGenerationAssetUploadSchema = v.pipe(
  v.union([
    v.intersect([NoneImageGenerationAssetUploadSchema, v.object({ type: v.literal('none') })]),
    v.intersect([UploadImageGenerationAssetUploadSchema, v.object({ type: v.literal('upload') })]),
  ]),
  v.description(
    "Whether to save the generated image as an image asset in the user's Canva account.\nOmitting `asset_upload` (or using `type: none`) returns only a download URL.\n\nSaving the asset (`type: upload`) requires a user access token.",
  ),
)

export type ImageGenerationAssetUpload = v.InferOutput<typeof ImageGenerationAssetUploadSchema>

export const CreateImageGenerationJobRequestSchema = v.object({
  prompt: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
    v.description('A plain-text description of the image to generate.'),
  ),
  aspect_ratio: v.optional(ImageGenerationAspectRatioSchema),
  model: v.optional(ImageGenerationModelSchema),
  idempotency_key: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'A key to make create requests idempotent. Retrying with the same key returns the\noriginal job without creating a duplicate, even if the other request parameters\ndiffer. Keys are held for 24 hours from job creation.',
    ),
    v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
  ),
  asset_upload: v.optional(ImageGenerationAssetUploadSchema),
})

export type CreateImageGenerationJobRequest = v.InferOutput<
  typeof CreateImageGenerationJobRequestSchema
>

export const ImageGenerationJobStatusSchema = v.pipe(
  v.picklist(['failed', 'in_progress', 'success']),
  v.description(
    "The status of the image generation job. A newly created job will be `in_progress` and\nwill eventually become `success` or `failed`. If the status is `success`, the job's\n`result` is present.",
  ),
)

export type ImageGenerationJobStatus = v.InferOutput<typeof ImageGenerationJobStatusSchema>

export const GeneratedImageSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.string(),
      v.description(
        'A download URL for the generated image. The download URL is only valid for 24\nhours.',
      ),
    ),
    asset: v.optional(
      v.pipe(
        AssetSummarySchema,
        v.description(
          "The image asset the generated image was saved as. Only present if the job was created\nwith `asset_upload` set to `type: upload` and the asset still exists (for example, it's\nabsent if the user has since deleted the asset).",
        ),
      ),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The width of the generated image in pixels.'),
      v.metadata({ examples: [1024] }),
    ),
    height: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The height of the generated image in pixels.'),
      v.metadata({ examples: [1024] }),
    ),
  }),
  v.description('A generated image.'),
)

export type GeneratedImage = v.InferOutput<typeof GeneratedImageSchema>

export const ImageGenerationJobResultSchema = v.pipe(
  v.object({ image: GeneratedImageSchema }),
  v.description('Result of the image generation job. Only present if job status is `success`.'),
)

export type ImageGenerationJobResult = v.InferOutput<typeof ImageGenerationJobResultSchema>

export const ImageGenerationErrorCodeSchema = v.pipe(
  v.picklist(['unsafe_input', 'timeout', 'model_not_available', 'model_retired', 'internal_error']),
  v.description('Error code indicating what went wrong with the image generation.'),
)

export type ImageGenerationErrorCode = v.InferOutput<typeof ImageGenerationErrorCodeSchema>

export const ImageGenerationErrorSchema = v.pipe(
  v.object({
    code: ImageGenerationErrorCodeSchema,
    message: v.pipe(v.string(), v.description('A human-readable description of what went wrong.')),
  }),
  v.description(
    'If the image generation job fails, this object provides details about the error. Only present if status is `failed`.',
  ),
)

export type ImageGenerationError = v.InferOutput<typeof ImageGenerationErrorSchema>

export const ImageGenerationJobSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('The image generation job ID.'),
    ),
    status: ImageGenerationJobStatusSchema,
    result: v.optional(ImageGenerationJobResultSchema),
    error: v.optional(ImageGenerationErrorSchema),
  }),
  v.description(
    "Details about the image generation job. If the job status is `success`, the job's\n`result` is present.",
  ),
)

export type ImageGenerationJob = v.InferOutput<typeof ImageGenerationJobSchema>

export const ImageGenerationModelExpirySchema = v.pipe(
  v.object({
    model: ImageGenerationModelSchema,
    expires_at: v.pipe(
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
        'When the model stops being available, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      ),
      v.metadata({ examples: [1798761600] }),
    ),
  }),
  v.description(
    "Notice that the `model` requested is scheduled for retirement. Only present when the\nrequest pins a model that has an expiry time. From the expiry time, new jobs that pin the\nmodel fail with the `model_retired` error code and don't include this notice. Canva doesn't\nguarantee a minimum notice period, so handle this notice as soon as it appears: switch to a\ndifferent model, or omit `model` to let Canva select one.",
  ),
)

export type ImageGenerationModelExpiry = v.InferOutput<typeof ImageGenerationModelExpirySchema>

export const CreateImageGenerationJobResponseSchema = v.object({
  job: ImageGenerationJobSchema,
  model_expiry: v.optional(ImageGenerationModelExpirySchema),
})

export type CreateImageGenerationJobResponse = v.InferOutput<
  typeof CreateImageGenerationJobResponseSchema
>

export const GetImageGenerationJobResponseSchema = v.object({ job: ImageGenerationJobSchema })

export type GetImageGenerationJobResponse = v.InferOutput<
  typeof GetImageGenerationJobResponseSchema
>

export const BackgroundRemovalImageTransformationSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('background_removal'),
      v.description(
        'The type of transformation to apply. Currently, the only supported value is\n`background_removal`.',
      ),
      v.metadata({ examples: ['background_removal'] }),
    ),
  }),
  v.description(
    'Removes the background from an image, keeping the foreground subject. The resulting\nimage has a transparent background. This transformation takes no parameters.\n\nThe output image is limited to a maximum of 25 megapixels. If the source image is\nlarger, the output image is scaled down to stay within this limit.\n\nRequires the user to have the `background_removal` capability. To check this before\ncreating a job, use the\n[Get user capabilities API](https://www.canva.dev/docs/apps/rest-apis/reference/users/get-user-capabilities/).',
  ),
)

export type BackgroundRemovalImageTransformation = v.InferOutput<
  typeof BackgroundRemovalImageTransformationSchema
>

export const ImageTransformationTypeSchema = v.pipe(
  v.union([
    v.intersect([
      BackgroundRemovalImageTransformationSchema,
      v.object({ type: v.literal('background_removal') }),
    ]),
  ]),
  v.description(
    'A transformation to apply to the image asset. Each transformation type is identified\nby its `type` value and declares its own parameters; `background_removal` takes no\nparameters.',
  ),
)

export type ImageTransformationType = v.InferOutput<typeof ImageTransformationTypeSchema>

export const CreateImageTransformationJobRequestSchema = v.object({
  asset_id: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
    v.description(
      "The ID of the source asset to transform. The asset must be an image asset;\nreferencing any other asset type (such as a video) fails with an\n`unsupported_content_type` error.\n\nThe asset must also have finished uploading. An asset that is still uploading has no\nimage to transform yet and fails with an `asset_not_ready` error. If you've just\ncreated the asset, poll its upload job — for example with the\n[Get asset upload job](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-asset-upload-job/)\nendpoint — until it returns a `success` status before starting a transformation.",
    ),
    v.metadata({ examples: ['Msd59349ff'] }),
  ),
  name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        "A name for the new image asset that the job produces. Canva doesn't localize this\nvalue, so provide a name in the user's language. When omitted, the new asset inherits\nthe name of the source asset.",
      ),
      v.metadata({ examples: ['My Awesome Upload with the background removed'] }),
    ),
  ),
  transformations: v.pipe(
    v.pipe(v.array(ImageTransformationTypeSchema), v.minLength(1), v.maxLength(20)),
    v.description(
      "The transformations to apply, in order. Must contain at least one transformation.\nEach transformation is stacked on the result of the previous one. The job's result\nis a single new image asset with all of the transformations applied; intermediate\nresults are not returned.",
    ),
  ),
  idempotency_key: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "A key that makes the request idempotent. If you retry a request with the same key,\nthe API returns the original job instead of starting a new transformation, even if\nthe other request parameters differ. Canva keeps each key for 24 hours after the job\nis created. If you don't specify a key, each request starts a new job.",
      ),
      v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
    ),
  ),
})

export type CreateImageTransformationJobRequest = v.InferOutput<
  typeof CreateImageTransformationJobRequestSchema
>

export const ImageTransformationJobStatusSchema = v.pipe(
  v.picklist(['failed', 'in_progress', 'success']),
  v.description(
    "The status of the image transformation job. A newly created job will be `in_progress`\nand will eventually become `success` or `failed`. A job may also complete\nimmediately, returning `success` or `failed` from job creation. If the status is\n`success`, the job's `result` is present.",
  ),
)

export type ImageTransformationJobStatus = v.InferOutput<typeof ImageTransformationJobStatusSchema>

export const ImageTransformationJobResultSchema = v.pipe(
  v.object({
    asset: v.pipe(
      AssetSchema,
      v.description(
        'The new image asset produced by applying all of the requested transformations.',
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A URL for retrieving the transformed image at full resolution.\nThis URL is temporary and includes a query string that's required for retrieving the\nimage. To get a new URL, call the\n[Get image transformation job](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/)\nAPI again.\n\nOnly present if the user is allowed to access the transformed image at full\nresolution. For example, it's omitted if the source asset contains premium content\nthat the user doesn't have a license for.",
        ),
        v.metadata({
          examples: ['https://media-private.canva.com/Vczz9/zF9vzVtdADc/1/p.png?<query-string>'],
        }),
      ),
    ),
  }),
  v.description(
    'Result of the image transformation job. Only present if the job status is `success`.',
  ),
)

export type ImageTransformationJobResult = v.InferOutput<typeof ImageTransformationJobResultSchema>

export const ImageTransformationErrorCodeSchema = v.pipe(
  v.picklist(['no_foreground_found', 'quota_exceeded', 'internal_error']),
  v.description('Error code indicating what went wrong with the image transformation.'),
)

export type ImageTransformationErrorCode = v.InferOutput<typeof ImageTransformationErrorCodeSchema>

export const ImageTransformationErrorSchema = v.pipe(
  v.object({
    code: ImageTransformationErrorCodeSchema,
    message: v.pipe(v.string(), v.description('A human-readable description of what went wrong.')),
  }),
  v.description(
    'If the image transformation job fails, this object provides details about the error.\nOnly present if the job status is `failed`.',
  ),
)

export type ImageTransformationError = v.InferOutput<typeof ImageTransformationErrorSchema>

export const ImageTransformationJobSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        v.description(
          'The image transformation job ID. Only present if the job status is `in_progress`.\nA job that completes immediately returns its `result` or `error` directly and has\nno ID to poll.',
        ),
      ),
    ),
    status: ImageTransformationJobStatusSchema,
    result: v.optional(ImageTransformationJobResultSchema),
    error: v.optional(ImageTransformationErrorSchema),
  }),
  v.description(
    "Details about the image transformation job. If the job status is `success`, the job's\n`result` is present.",
  ),
)

export type ImageTransformationJob = v.InferOutput<typeof ImageTransformationJobSchema>

export const CreateImageTransformationJobResponseSchema = v.object({
  job: ImageTransformationJobSchema,
})

export type CreateImageTransformationJobResponse = v.InferOutput<
  typeof CreateImageTransformationJobResponseSchema
>

export const GetImageTransformationJobResponseSchema = v.object({
  job: ImageTransformationJobSchema,
})

export type GetImageTransformationJobResponse = v.InferOutput<
  typeof GetImageTransformationJobResponseSchema
>

export const JsonWebKeySetSchema = v.object({
  keys: v.pipe(
    v.array(JsonWebKeySchema),
    v.description('An array of JSON Web Key values. The order of keys has no meaning.'),
  ),
})

export type JsonWebKeySet = v.InferOutput<typeof JsonWebKeySetSchema>

export const DesignMergeSourceForInsertPagesOperationSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('design'),
      v.description('The type of source to insert pages from.'),
      v.metadata({ examples: ['design'] }),
    ),
    design_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('The ID of the source design.'),
      v.metadata({ examples: ['DAFVztcvd9z'] }),
    ),
    page_numbers: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.minLength(1),
        ),
        v.description(
          'One-based page numbers to insert from the source design. If omitted, all pages from the design are inserted.',
        ),
        v.metadata({ examples: [[1, 2]] }),
      ),
    ),
  }),
  v.description('A design source from which pages are inserted.'),
)

export type DesignMergeSourceForInsertPagesOperation = v.InferOutput<
  typeof DesignMergeSourceForInsertPagesOperationSchema
>

export const MergeSourceForInsertPagesOperationSchema = v.union([
  v.intersect([
    DesignMergeSourceForInsertPagesOperationSchema,
    v.object({ type: v.literal('design') }),
  ]),
])

export type MergeSourceForInsertPagesOperation = v.InferOutput<
  typeof MergeSourceForInsertPagesOperationSchema
>

export const InsertPagesDesignMergeOperationSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('insert_pages'),
      v.description('The type of merge operation.'),
      v.metadata({ examples: ['insert_pages'] }),
    ),
    source: MergeSourceForInsertPagesOperationSchema,
    after_page_number: v.optional(
      v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        v.description(
          'Insert after this one-based page number in the evolving target layout. Use 0 to insert at the beginning, and the default is inserting at the end (append).\n',
        ),
        v.metadata({ examples: [2] }),
      ),
    ),
  }),
  v.description('Inserts pages from a source design into the target design.'),
)

export type InsertPagesDesignMergeOperation = v.InferOutput<
  typeof InsertPagesDesignMergeOperationSchema
>

export const MovePagesDesignMergeOperationSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('move_pages'),
      v.description('The type of merge operation.'),
      v.metadata({ examples: ['move_pages'] }),
    ),
    from_page_numbers: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.minLength(1),
      ),
      v.description(
        'One-based number of the pages to move (evaluated at the time this operation runs). Pages are moved in order.',
      ),
      v.metadata({ examples: [[1, 3]] }),
    ),
    to_after_page_number: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description(
        'Destination position: insert the moved pages after this one-based page number. Use 0 to move to the beginning.\n',
      ),
      v.metadata({ examples: [2] }),
    ),
  }),
  v.description('Moves pages within the target design to a new position.'),
)

export type MovePagesDesignMergeOperation = v.InferOutput<
  typeof MovePagesDesignMergeOperationSchema
>

export const DeletePagesDesignMergeOperationSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('delete_pages'),
      v.description('The type of merge operation.'),
      v.metadata({ examples: ['delete_pages'] }),
    ),
    page_numbers: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.minLength(1),
      ),
      v.description(
        'One-based numbers of the pages to delete (evaluated at the time this operation runs). Pages are deleted in reverse order to maintain page numbers.',
      ),
      v.metadata({ examples: [[2, 4]] }),
    ),
  }),
  v.description('Deletes pages from the target design.'),
)

export type DeletePagesDesignMergeOperation = v.InferOutput<
  typeof DeletePagesDesignMergeOperationSchema
>

export const DesignMergeOperationSchema = v.union([
  v.intersect([
    InsertPagesDesignMergeOperationSchema,
    v.object({ type: v.literal('insert_pages') }),
  ]),
  v.intersect([MovePagesDesignMergeOperationSchema, v.object({ type: v.literal('move_pages') })]),
  v.intersect([
    DeletePagesDesignMergeOperationSchema,
    v.object({ type: v.literal('delete_pages') }),
  ]),
])

export type DesignMergeOperation = v.InferOutput<typeof DesignMergeOperationSchema>

export const NewDesignCreateDesignMergeJobRequestSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('create_new_design'),
      v.description('The type of merge job to create.'),
      v.metadata({ examples: ['create_new_design'] }),
    ),
    operations: v.pipe(
      v.pipe(v.array(DesignMergeOperationSchema), v.minLength(1), v.maxLength(500)),
      v.description('For this job type, only insert operations are supported.'),
    ),
    title: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Title for the new design.'),
      v.metadata({ examples: ['My merged design'] }),
    ),
  }),
  v.description('Creates a new design by inserting pages from other designs.'),
)

export type NewDesignCreateDesignMergeJobRequest = v.InferOutput<
  typeof NewDesignCreateDesignMergeJobRequestSchema
>

export const ModifyDesignCreateDesignMergeJobRequestSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('modify_existing_design'),
      v.description('The type of merge job to create.'),
      v.metadata({ examples: ['modify_existing_design'] }),
    ),
    design_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.description('The ID of the design to modify.'),
      v.metadata({ examples: ['DAFVztcvd9z'] }),
    ),
    operations: v.pipe(
      v.pipe(v.array(DesignMergeOperationSchema), v.minLength(1), v.maxLength(500)),
      v.description('Supports insert, move, and delete operations.'),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Optional new title for the design.'),
        v.metadata({ examples: ['My updated design'] }),
      ),
    ),
  }),
  v.description('Modifies an existing design by inserting, moving, or deleting pages.'),
)

export type ModifyDesignCreateDesignMergeJobRequest = v.InferOutput<
  typeof ModifyDesignCreateDesignMergeJobRequestSchema
>

export const CreateDesignMergeJobRequestSchema = v.union([
  v.intersect([
    NewDesignCreateDesignMergeJobRequestSchema,
    v.object({ type: v.literal('create_new_design') }),
  ]),
  v.intersect([
    ModifyDesignCreateDesignMergeJobRequestSchema,
    v.object({ type: v.literal('modify_existing_design') }),
  ]),
])

export type CreateDesignMergeJobRequest = v.InferOutput<typeof CreateDesignMergeJobRequestSchema>

export const DesignMergeJobStatusSchema = v.picklist(['in_progress', 'success', 'failed'])

export type DesignMergeJobStatus = v.InferOutput<typeof DesignMergeJobStatusSchema>

export const DesignMergeJobResultSchema = v.object({ design: DesignSummarySchema })

export type DesignMergeJobResult = v.InferOutput<typeof DesignMergeJobResultSchema>

export const DesignMergeErrorCodeSchema = v.picklist([
  'thumbnail_generation_error',
  'merge_error',
  'create_design_error',
  'modify_design_error',
])

export type DesignMergeErrorCode = v.InferOutput<typeof DesignMergeErrorCodeSchema>

export const DesignMergeErrorSchema = v.pipe(
  v.object({
    code: DesignMergeErrorCodeSchema,
    message: v.pipe(
      v.string(),
      v.description('A human-readable description of what went wrong.'),
      v.metadata({ examples: ['The merge job failed due to an internal error.'] }),
    ),
  }),
  v.description('If the merge job fails, this object provides details about the error.'),
)

export type DesignMergeError = v.InferOutput<typeof DesignMergeErrorSchema>

export const DesignMergeJobSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the design merge job.'),
      v.metadata({ examples: ['a7by3wd-abc123'] }),
    ),
    status: DesignMergeJobStatusSchema,
    result: v.optional(DesignMergeJobResultSchema),
    error: v.optional(DesignMergeErrorSchema),
  }),
  v.description('The details of a design merge job.'),
)

export type DesignMergeJob = v.InferOutput<typeof DesignMergeJobSchema>

export const CreateDesignMergeJobResponseSchema = v.object({ job: DesignMergeJobSchema })

export type CreateDesignMergeJobResponse = v.InferOutput<typeof CreateDesignMergeJobResponseSchema>

export const GetDesignMergeJobResponseSchema = v.object({ job: DesignMergeJobSchema })

export type GetDesignMergeJobResponse = v.InferOutput<typeof GetDesignMergeJobResponseSchema>

export const ExchangeAuthCodeRequestSchema = v.object({
  grant_type: v.pipe(
    v.literal('authorization_code'),
    v.description('For exchanging an authorization code for an access token.'),
    v.metadata({ examples: ['authorization_code'] }),
  ),
  code_verifier: v.pipe(
    v.string(),
    v.description(
      'The `code_verifier` value that you generated when creating the user authorization URL.',
    ),
    v.metadata({ examples: ['i541qdcfkb4htnork0w92lnu43en99ls5a48ittv6udqgiflqon8vusojojakbq4'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('The authorization code you received after the user authorized the app.'),
    v.metadata({
      examples: [
        'kp8nnroja7qnx00.opyc1p76rcbyflsxbycjqfp3ub8vzsvltpzwafy9q5l45dn5fxzhe7i7a6mg1i2t8jpsa6sebdeumkzzhicskabgevrxsssec4dvjwfvhq4gs3ugghguar0voiqpfb7axsapiojoter8v3w2s5s3st84jpv2l06h667iw241xngy9c8=vu1tnjp7sz',
      ],
    }),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      ),
      v.metadata({ examples: ['OC-FAB12-AbCdEf'] }),
    ),
  ),
  client_secret: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      ),
      v.metadata({ examples: ['cnvcaAbcdefg12345_hijklm6789'] }),
    ),
  ),
  redirect_uri: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Only required if a redirect URL was supplied when you [created the user authorization URL](https://www.canva.dev/docs/apps/rest-apis/authentication/#create-the-authorization-url).\n\nMust be one of those already specified by the client. If not supplied, the first redirect_uri defined for the client will be used by default.\n',
      ),
      v.metadata({ examples: ['https://example.com/process-auth'] }),
    ),
  ),
})

export type ExchangeAuthCodeRequest = v.InferOutput<typeof ExchangeAuthCodeRequestSchema>

export const ExchangeRefreshTokenRequestSchema = v.object({
  grant_type: v.pipe(
    v.literal('refresh_token'),
    v.description('For generating an access token using a refresh token.'),
    v.metadata({ examples: ['refresh_token'] }),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      ),
      v.metadata({ examples: ['OC-FAB12-AbCdEf'] }),
    ),
  ),
  client_secret: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      ),
      v.metadata({ examples: ['cnvcaAbcdefg12345_hijklm6789'] }),
    ),
  ),
  refresh_token: v.pipe(
    v.string(),
    v.description(
      'The refresh token to be exchanged. You can copy this value from the successful response received when generating an access token.',
    ),
    v.metadata({
      examples: [
        'JABix5nolsk9k8n2r0f8nq1gw4zjo40ht6sb4i573wgdzmkwdmiy6muh897hp0bxyab276wtgqkvtob2mg9aidt5d6rcltcbcgs101',
      ],
    }),
  ),
  scope: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional scope value when refreshing an access token. Separate multiple [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) with a single space between each scope.\n\nThe requested scope cannot include any permissions not already granted, so this parameter allows you to limit the scope when refreshing a token. If omitted, the scope for the token remains unchanged.\n',
      ),
      v.metadata({ examples: ['design:meta:read'] }),
    ),
  ),
})

export type ExchangeRefreshTokenRequest = v.InferOutput<typeof ExchangeRefreshTokenRequestSchema>

export const ExchangeClientCredentialsRequestSchema = v.object({
  grant_type: v.pipe(
    v.literal('client_credentials'),
    v.description(
      "For generating an access token using your app's client credentials. Only service apps can use this grant type.",
    ),
    v.metadata({ examples: ['client_credentials'] }),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      ),
      v.metadata({ examples: ['OC-FAB12-AbCdEf'] }),
    ),
  ),
  client_secret: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      ),
      v.metadata({ examples: ['cnvcaAbcdefg12345_hijklm6789'] }),
    ),
  ),
  scope: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional scope value when generating an access token using client credentials. Separate multiple [scopes for service apps](https://www.canva.dev/docs/apps/rest-apis/scopes/#scopes-for-service-apps) with a single space between each scope.\n\nThe requested scopes must be enabled for your app in the Developer Portal. If omitted, the token is granted all the scopes that are enabled for your app.\n',
      ),
      v.metadata({ examples: ['service:design:meta:read'] }),
    ),
  ),
})

export type ExchangeClientCredentialsRequest = v.InferOutput<
  typeof ExchangeClientCredentialsRequestSchema
>

export const ExchangeAccessTokenRequestSchema = v.union([
  v.intersect([
    ExchangeAuthCodeRequestSchema,
    v.object({ grant_type: v.literal('authorization_code') }),
  ]),
  v.intersect([
    ExchangeRefreshTokenRequestSchema,
    v.object({ grant_type: v.literal('refresh_token') }),
  ]),
  v.intersect([
    ExchangeClientCredentialsRequestSchema,
    v.object({ grant_type: v.literal('client_credentials') }),
  ]),
])

export type ExchangeAccessTokenRequest = v.InferOutput<typeof ExchangeAccessTokenRequestSchema>

export const ExchangeAccessTokenResponseSchema = v.pipe(
  v.object({
    access_token: v.pipe(
      v.string(),
      v.description(
        'The bearer access token to use to authenticate to Canva REST API endpoints. If requested using `authorization_code` or `refresh_token`, this allows you to act on behalf of a user. If requested using `client_credentials`, this allows your service app to act on its own behalf.',
      ),
      v.metadata({
        examples: [
          'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
        ],
      }),
    ),
    refresh_token: v.pipe(
      v.string(),
      v.description(
        "The token that you can use to refresh the access token.\n\nThis is only returned when the access token was requested using `authorization_code` or `refresh_token`. Access tokens requested using `client_credentials` don't have a refresh token, so service apps generate a new access token instead.\n",
      ),
      v.metadata({
        examples: [
          'JABix5nolsk9k8n2r0f8nq1gw4zjo40ht6sb4i573wgdzmkwdmiy6muh897hp0bxyab276wtgqkvtob2mg9aidt5d6rcltcbcgs101',
        ],
      }),
    ),
    token_type: v.pipe(
      v.string(),
      v.description('The token type returned. This is always `Bearer`.'),
      v.metadata({ examples: ['Bearer'] }),
    ),
    expires_in: v.pipe(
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
      v.description('The expiry time (in seconds) for the access token.'),
      v.metadata({ examples: [14400] }),
    ),
    scope: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
        ),
        v.metadata({
          examples: ['asset:read design:meta:read design:permission:read folder:read'],
        }),
      ),
    ),
  }),
  v.description('Exchange auth token to access token.'),
)

export type ExchangeAccessTokenResponse = v.InferOutput<typeof ExchangeAccessTokenResponseSchema>

export const IntrospectTokenRequestSchema = v.object({
  token: v.pipe(
    v.string(),
    v.description('The token to introspect.'),
    v.metadata({
      examples: [
        'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
      ],
    }),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      ),
      v.metadata({ examples: ['OC-FAB12-AbCdEf'] }),
    ),
  ),
  client_secret: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      ),
      v.metadata({ examples: ['cnvcaAbcdefg12345_hijklm6789'] }),
    ),
  ),
})

export type IntrospectTokenRequest = v.InferOutput<typeof IntrospectTokenRequestSchema>

export const IntrospectTokenResponseSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description(
        'Whether the access token is active.\n\nIf `true`, the access token is valid and active. If `false`, the access token is invalid.\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    scope: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
        ),
        v.metadata({
          examples: ['asset:read design:meta:read design:permission:read folder:read'],
        }),
      ),
    ),
    client: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the client that requested the token.'),
        v.metadata({ examples: ['OC-FAB12-AbCdEf'] }),
      ),
    ),
    exp: v.optional(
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
        v.description(
          'The expiration time of the token, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        ),
        v.metadata({ examples: [1712216144] }),
      ),
    ),
    iat: v.optional(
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
        v.description(
          'When the token was issued, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        ),
        v.metadata({ examples: [1712201744] }),
      ),
    ),
    nbf: v.optional(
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
        v.description(
          'The "not before" time of the token, which specifies the time before which the access token most not be accepted, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        ),
        v.metadata({ examples: [1712201744] }),
      ),
    ),
    jti: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique ID for the access token.'),
        v.metadata({ examples: ['AbC1d-efgHIJKLMN2oPqrS'] }),
      ),
    ),
    sub: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The subject of the claim. This is the ID of the Canva user that the access token acts on behalf of.\n\nThis is an obfuscated value, so a single user has a unique ID for each app. If the same user authorizes another app, their ID in that other app is different.\n',
        ),
        v.metadata({ examples: ['oBCdEF1Gh2i3jkLmno-pq'] }),
      ),
    ),
  }),
  v.description('Introspection result of access or refresh tokens'),
)

export type IntrospectTokenResponse = v.InferOutput<typeof IntrospectTokenResponseSchema>

export const RevokeTokensRequestSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.string(),
      v.description('The token to revoke.'),
      v.metadata({
        examples: [
          'agALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
        ],
      }),
    ),
    client_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        ),
        v.metadata({ examples: ['OC-FAB12-AbCdEf'] }),
      ),
    ),
    client_secret: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        ),
        v.metadata({ examples: ['cnvcaAbcdefg12345_hijklm6789'] }),
      ),
    ),
  }),
  v.description('Supply an access token or refresh token to have its lineage revoked.'),
)

export type RevokeTokensRequest = v.InferOutput<typeof RevokeTokensRequestSchema>

export const RevokeTokensResponseSchema = v.pipe(
  v.object({}),
  v.description('The response on a successful token revocation.'),
)

export type RevokeTokensResponse = v.InferOutput<typeof RevokeTokensResponseSchema>

export const ScopeResponseSchema = v.pipe(
  v.string(),
  v.description(
    'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
  ),
  v.metadata({ examples: ['asset:read design:meta:read design:permission:read folder:read'] }),
)

export type ScopeResponse = v.InferOutput<typeof ScopeResponseSchema>

export const ClientIdSchema = v.pipe(
  v.string(),
  v.description(
    "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  ),
  v.metadata({ examples: ['OC-FAB12-AbCdEf'] }),
)

export type ClientId = v.InferOutput<typeof ClientIdSchema>

export const ClientSecretSchema = v.pipe(
  v.string(),
  v.description(
    "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  ),
  v.metadata({ examples: ['cnvcaAbcdefg12345_hijklm6789'] }),
)

export type ClientSecret = v.InferOutput<typeof ClientSecretSchema>

export const UserInfoResponseSchema = v.pipe(
  v.object({
    sub: v.pipe(v.string(), v.description('Identifier for the End-User at the Issuer.')),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "End-User's full name in displayable form including all name parts, possibly including\ntitles and suffixes, ordered according to the End-User's locale and preferences.",
        ),
      ),
    ),
    given_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Given name(s) or first name(s) of the End-User. Note that in some cultures, people can\nhave multiple given names; all can be present, with the names being separated by space\ncharacters.',
        ),
      ),
    ),
    family_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Surname(s) or last name(s) of the End-User. Note that in some cultures, people can have\nmultiple family names or no family name; all can be present, with the names being\nseparated by space characters.',
        ),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description(
          "End-User's preferred e-mail address. Its value MUST conform to the RFC 5322 [RFC5322]\naddr-spec syntax. The RP MUST NOT rely upon this value being unique, as discussed in\nSection 5.7.",
        ),
      ),
    ),
    email_verified: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "True if the End-User's e-mail address has been verified; otherwise false. When this\nClaim Value is true, this means that the OP took affirmative steps to ensure that this\ne-mail address was controlled by the End-User at the time the verification was\nperformed. The means by which an e-mail address is verified is context specific,\nand dependent upon the trust framework or contractual agreements within which the\nparties are operating.",
        ),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type UserInfoResponse = v.InferOutput<typeof UserInfoResponseSchema>

export const IntervalSchema = v.pipe(
  v.picklist(['day', 'week', 'month', 'year', 'never']),
  v.description(
    "The interval at which the usage resets. 'never' means lifetime quota that never resets.",
  ),
)

export type Interval = v.InferOutput<typeof IntervalSchema>

export const FeatureIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z0-9-]+\.[a-z0-9-]+$/)),
  v.description(
    'Unique identification string for the feature. Need to be in `{application-id}.{feature-name}` pattern',
  ),
  v.metadata({ examples: ['ingredient-generation.generate-image'] }),
)

export type FeatureId = v.InferOutput<typeof FeatureIdSchema>

export const FeatureQuotaLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
  v.description(
    'The quota limit set by the caller for this feature. This limit is used to determine if usage exceeds the customer-defined threshold.\nIf not provided, we assume the usage is unlimited.\n',
  ),
)

export type FeatureQuotaLimit = v.InferOutput<typeof FeatureQuotaLimitSchema>

export const CreateDesignResizeJobRequestSchema = v.pipe(
  v.object({
    design_id: v.pipe(v.string(), v.description('The design ID.')),
    design_type: DesignTypeInputSchema,
  }),
  v.description(
    'Body parameters for starting a resize job for a design.\nIt must include a design ID, and one of the supported design type.',
  ),
)

export type CreateDesignResizeJobRequest = v.InferOutput<typeof CreateDesignResizeJobRequestSchema>

export const DesignResizeStatusSchema = v.pipe(
  v.picklist(['in_progress', 'success', 'failed']),
  v.description('Status of the design resize job.'),
  v.metadata({ examples: ['success'] }),
)

export type DesignResizeStatus = v.InferOutput<typeof DesignResizeStatusSchema>

export const TrialInformationSchema = v.pipe(
  v.object({
    uses_remaining: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('The number of uses remaining in the free trial.'),
      v.metadata({ examples: [0] }),
    ),
    upgrade_url: v.pipe(
      v.string(),
      v.description('The URL for a user to upgrade their Canva account.'),
      v.metadata({ examples: ['https://www.canva.com/?tailoringUpsellDialog=GENERIC_C4W'] }),
    ),
  }),
  v.description(
    "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for non-qualifying users. Non-qualifying users have a limited number of\nresize uses. Once the trial is exhausted, users must upgrade to a Canva plan with premium\nfeatures (such as Canva Pro) to continue using the Resize API.",
  ),
)

export type TrialInformation = v.InferOutput<typeof TrialInformationSchema>

export const DesignResizeJobResultSchema = v.pipe(
  v.object({ design: DesignSummarySchema, trial_information: v.optional(TrialInformationSchema) }),
  v.description(
    "Design has been created and saved to user's root\n([projects](https://www.canva.com/help/find-designs-and-folders/)) folder.",
  ),
)

export type DesignResizeJobResult = v.InferOutput<typeof DesignResizeJobResultSchema>

export const DesignResizeErrorCodeSchema = v.picklist([
  'thumbnail_generation_error',
  'design_resize_error',
  'create_design_error',
  'trial_quota_exceeded',
])

export type DesignResizeErrorCode = v.InferOutput<typeof DesignResizeErrorCodeSchema>

export const DesignResizeErrorSchema = v.pipe(
  v.object({
    code: DesignResizeErrorCodeSchema,
    message: v.pipe(v.string(), v.description('A human-readable description of what went wrong.')),
  }),
  v.description('If the design resize job fails, this object provides details about the error.'),
)

export type DesignResizeError = v.InferOutput<typeof DesignResizeErrorSchema>

export const DesignResizeJobSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The design resize job ID.'),
      v.metadata({ examples: ['bbd8dfcd-ead1-4871-81d5-962bfec82274'] }),
    ),
    status: DesignResizeStatusSchema,
    result: v.optional(DesignResizeJobResultSchema),
    error: v.optional(DesignResizeErrorSchema),
  }),
  v.description('Details about the design resize job.'),
)

export type DesignResizeJob = v.InferOutput<typeof DesignResizeJobSchema>

export const CreateDesignResizeJobResponseSchema = v.object({ job: DesignResizeJobSchema })

export type CreateDesignResizeJobResponse = v.InferOutput<
  typeof CreateDesignResizeJobResponseSchema
>

export const GetDesignResizeJobResponseSchema = v.object({ job: DesignResizeJobSchema })

export type GetDesignResizeJobResponse = v.InferOutput<typeof GetDesignResizeJobResponseSchema>

export const TeamSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the Canva Team.'),
      v.metadata({ examples: ['Oi2RJILTrKk0KRhRUZozX'] }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The name of the Canva Team as shown in the Canva UI.'),
      v.metadata({ examples: ['Acme Corporation'] }),
    ),
    external: v.pipe(
      v.boolean(),
      v.description(
        "Is the user making the API call (the authenticated user) from the Canva Team shown?\n\n- When `true`, the user isn't in the Canva Team shown.\n- When `false`, the user is in the Canva Team shown.",
      ),
    ),
  }),
  v.description(
    "Metadata for the Canva Team, consisting of the Team ID,\ndisplay name, and whether it's an external Canva Team.",
  ),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const UserProfileSchema = v.pipe(
  v.partial(
    v.object({
      display_name: v.pipe(
        v.string(),
        v.description('The name of the user as shown in the Canva UI.'),
        v.metadata({ examples: ['Jane Doe'] }),
      ),
    }),
  ),
  v.description('Profile for the user, consisting of the display name and other attributes.'),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const UsersMeResponseSchema = v.object({ team_user: TeamUserSummarySchema })

export type UsersMeResponse = v.InferOutput<typeof UsersMeResponseSchema>

export const UserProfileResponseSchema = v.object({ profile: UserProfileSchema })

export type UserProfileResponse = v.InferOutput<typeof UserProfileResponseSchema>

export const GetUserCapabilitiesResponseSchema = v.partial(
  v.object({ capabilities: v.array(CapabilitySchema) }),
)

export type GetUserCapabilitiesResponse = v.InferOutput<typeof GetUserCapabilitiesResponseSchema>

export const ShareActionSchema = v.pipe(
  v.object({
    message: v.pipe(
      v.string(),
      v.description(
        'The optional message users can include when sharing something with another\nuser using the Canva UI.',
      ),
      v.metadata({ examples: ['Check this out!'] }),
    ),
  }),
  v.description('Metadata about the share event.'),
)

export type ShareAction = v.InferOutput<typeof ShareActionSchema>

export const ShareDesignNotificationContentSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('share_design'), v.metadata({ examples: ['share_design'] })),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    share_url: v.pipe(
      v.string(),
      v.description(
        'A URL that the user who receives the notification can use to access the shared design.',
      ),
      v.metadata({
        examples: [
          'https://www.canva.com/api/action?token=zWiz3GqRaWVkolwSgfBa9sKbsKgfHAoxv_mjs-mlX2M',
        ],
      }),
    ),
    share: v.optional(ShareActionSchema),
  }),
  v.description('The notification content for when someone shares a design.'),
)

export type ShareDesignNotificationContent = v.InferOutput<
  typeof ShareDesignNotificationContentSchema
>

export const ShareFolderNotificationContentSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('share_folder'), v.metadata({ examples: ['share_folder'] })),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    folder: FolderSummarySchema,
    share: v.optional(ShareActionSchema),
  }),
  v.description('The notification content for when someone shares a folder.'),
)

export type ShareFolderNotificationContent = v.InferOutput<
  typeof ShareFolderNotificationContentSchema
>

export const CommentNotificationContentSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('comment'), v.metadata({ examples: ['comment'] })),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    comment_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A URL to the design, focused on the new comment.\n\nThe `comment_url` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
        ),
        v.metadata({
          examples: [
            'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
          ],
          deprecated: true,
        }),
      ),
    ),
    comment: v.optional(CommentEventDeprecatedSchema),
    comment_event: v.optional(CommentEventSchema),
  }),
  v.description('The notification content for when someone comments on a design.'),
)

export type CommentNotificationContent = v.InferOutput<typeof CommentNotificationContentSchema>

export const DesignAccessRequestedNotificationContentSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('design_access_requested'),
      v.metadata({ examples: ['design_access_requested'] }),
    ),
    triggering_user: TeamUserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    grant_access_url: v.pipe(
      v.string(),
      v.description(
        'A URL, which is scoped only to the user that can grant the requested access to the\ndesign, that approves the requested access.',
      ),
      v.metadata({
        examples: [
          'https://www.canva.com/api/action?token=OosRN8M_eO2-QbLpUmP5JCwTMSXWfadtQYWuj9WKzoE',
        ],
      }),
    ),
  }),
  v.description('The notification content for when someone requests access to a design.'),
)

export type DesignAccessRequestedNotificationContent = v.InferOutput<
  typeof DesignAccessRequestedNotificationContentSchema
>

export const ApprovalRequestActionSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('The message included by the user when requesting a design approval.'),
        v.metadata({ examples: ['LGTM!'] }),
      ),
    }),
  ),
  v.description('Metadata about the design approval request.'),
)

export type ApprovalRequestAction = v.InferOutput<typeof ApprovalRequestActionSchema>

export const DesignApprovalRequestedNotificationContentSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('design_approval_requested'),
      v.metadata({ examples: ['design_approval_requested'] }),
    ),
    triggering_user: UserSchema,
    initial_requesting_user: TeamUserSchema,
    receiving_team_user: TeamUserSchema,
    requested_groups: v.array(GroupSchema),
    design: DesignSummarySchema,
    approve_url: v.pipe(
      v.string(),
      v.description(
        'A URL, which is scoped only to the user requested to review the design, that links to\nthe design with the approval UI opened.',
      ),
      v.metadata({
        examples: [
          'https://canva.com/api/action?token=HZb0lLHaEhNkT1qQrAwoe0-8SqyXUgJ4vnHGvN2rLZ0',
        ],
      }),
    ),
    approval_request: ApprovalRequestActionSchema,
  }),
  v.description(
    'The notification content for when someone requests a user to\n[approve a design](https://www.canva.com/help/get-approval/).',
  ),
)

export type DesignApprovalRequestedNotificationContent = v.InferOutput<
  typeof DesignApprovalRequestedNotificationContentSchema
>

export const ApprovalResponseActionSchema = v.pipe(
  v.object({
    approved: v.pipe(
      v.boolean(),
      v.description(
        'Whether the design was approved. When `true`, the reviewer has approved\nthe design.',
      ),
    ),
    ready_to_publish: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the design is ready to publish. When `true`, the design has been approved\nby all reviewers and can be published.',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description('The message included by a user responding to a design approval request.'),
      ),
    ),
  }),
  v.description('Metadata about the design approval response.'),
)

export type ApprovalResponseAction = v.InferOutput<typeof ApprovalResponseActionSchema>

export const DesignApprovalResponseNotificationContentSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('design_approval_response'),
      v.metadata({ examples: ['design_approval_response'] }),
    ),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    initial_requesting_user: TeamUserSchema,
    responding_groups: v.array(GroupSchema),
    design: DesignSummarySchema,
    approval_response: ApprovalResponseActionSchema,
  }),
  v.description('The notification content for when someone approves a design or gives feedback.'),
)

export type DesignApprovalResponseNotificationContent = v.InferOutput<
  typeof DesignApprovalResponseNotificationContentSchema
>

export const DesignApprovalReviewerInvalidatedNotificationContentSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('design_approval_reviewer_invalidated'),
      v.metadata({ examples: ['design_approval_reviewer_invalidated'] }),
    ),
    receiving_team_user: TeamUserSummarySchema,
    design: DesignSummarySchema,
  }),
  v.description('The notification content for when a reviewer in a design is invalidated.'),
)

export type DesignApprovalReviewerInvalidatedNotificationContent = v.InferOutput<
  typeof DesignApprovalReviewerInvalidatedNotificationContentSchema
>

export const DesignMentionNotificationContentSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('design_mention'), v.metadata({ examples: ['design_mention'] })),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
  }),
  v.description(
    'The notification content for when someone mentions a user in a design.\n\nThe link to the design in this notification is valid for 30 days, and can only be opened by\nthe recipient of the notification.',
  ),
)

export type DesignMentionNotificationContent = v.InferOutput<
  typeof DesignMentionNotificationContentSchema
>

export const TeamInviteNotificationContentSchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('team_invite'), v.metadata({ examples: ['team_invite'] })),
    triggering_user: UserSchema,
    receiving_user: UserSchema,
    inviting_team: TeamSchema,
  }),
  v.description(
    'The notification content for when someone is invited to a\n[Canva team](https://www.canva.com/help/about-canva-for-teams/).',
  ),
)

export type TeamInviteNotificationContent = v.InferOutput<
  typeof TeamInviteNotificationContentSchema
>

export const FolderAccessRequestedNotificationContentSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('folder_access_requested'),
      v.metadata({ examples: ['folder_access_requested'] }),
    ),
    triggering_user: TeamUserSchema,
    receiving_team_user: TeamUserSchema,
    folder: FolderSummarySchema,
  }),
  v.description('The notification content for when someone requests access to a folder.'),
)

export type FolderAccessRequestedNotificationContent = v.InferOutput<
  typeof FolderAccessRequestedNotificationContentSchema
>

export const SuggestionNotificationContentSchema = v.pipe(
  v.object({
    type: v.literal('suggestion'),
    triggering_user: UserSchema,
    receiving_team_user: TeamUserSchema,
    design: DesignSummarySchema,
    suggestion_event_type: SuggestionEventTypeSchema,
  }),
  v.description(
    'The notification content when someone does one of the following actions:\n\n - Suggests edits to a design.\n - Applies or rejects a suggestion.\n - Replies to a suggestion.\n - Mentions a user in a reply to a suggestion.',
  ),
)

export type SuggestionNotificationContent = v.InferOutput<
  typeof SuggestionNotificationContentSchema
>

export const NotificationContentSchema = v.pipe(
  v.union([
    v.intersect([
      ShareDesignNotificationContentSchema,
      v.object({ type: v.literal('share_design') }),
    ]),
    v.intersect([
      ShareFolderNotificationContentSchema,
      v.object({ type: v.literal('share_folder') }),
    ]),
    v.intersect([CommentNotificationContentSchema, v.object({ type: v.literal('comment') })]),
    v.intersect([
      DesignAccessRequestedNotificationContentSchema,
      v.object({ type: v.literal('design_access_requested') }),
    ]),
    v.intersect([
      DesignApprovalRequestedNotificationContentSchema,
      v.object({ type: v.literal('design_approval_requested') }),
    ]),
    v.intersect([
      DesignApprovalResponseNotificationContentSchema,
      v.object({ type: v.literal('design_approval_response') }),
    ]),
    v.intersect([
      DesignApprovalReviewerInvalidatedNotificationContentSchema,
      v.object({ type: v.literal('design_approval_reviewer_invalidated') }),
    ]),
    v.intersect([
      DesignMentionNotificationContentSchema,
      v.object({ type: v.literal('design_mention') }),
    ]),
    v.intersect([
      TeamInviteNotificationContentSchema,
      v.object({ type: v.literal('team_invite') }),
    ]),
    v.intersect([
      FolderAccessRequestedNotificationContentSchema,
      v.object({ type: v.literal('folder_access_requested') }),
    ]),
    v.intersect([SuggestionNotificationContentSchema, v.object({ type: v.literal('suggestion') })]),
  ]),
  v.description('The notification content object, which contains metadata about the event.'),
)

export type NotificationContent = v.InferOutput<typeof NotificationContentSchema>

export const NotificationSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('The unique identifier for the notification.'),
    v.metadata({ examples: ['eb595730'] }),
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
    v.description(
      'When the notification was created, as a UNIX timestamp (in seconds\nsince the UNIX epoch).',
    ),
    v.metadata({ examples: [1377396000] }),
  ),
  content: NotificationContentSchema,
})

export type Notification = v.InferOutput<typeof NotificationSchema>

export const AppIdParamsSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/))
export const BrandTemplateIdParamsSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/))
export const ThreadIdParamsSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/))
export const ReplyIdParamsSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/))
export const DesignIdParamsSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/))
export const TransactionIdParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]{1,50}$/),
)
export const PageIndicesParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(500),
      ),
    ),
    v.maxLength(4),
  ),
  v.metadata({ examples: [[2, 3, 4]] }),
)
export const ExportIdParamsSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/))
export const FileIdParameterParamsSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/))
export const FolderIdParameterParamsSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/))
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
  param: v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetDesignAnalyticsResponseSchema,
})

export const getV1DesignsDesignIdAnalyticsViewersHandler = defineHandler({
  param: v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  query: v.object({
    link_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        v.metadata({ examples: ['hddb98a3716'] }),
      ),
    ),
    first_viewed_after: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1745452800] }),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ examples: [50], default: 50 }),
    ),
    continuation: v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    ),
  }),
  response: GetDesignAnalyticsViewersResponseSchema,
})

export const getV1DesignsDesignIdAnalyticsViewsOverTimeHandler = defineHandler({
  param: v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  query: v.object({
    start_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1745452800] }),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1748044800] }),
      ),
    ),
    timezone: v.pipe(v.optional(v.string(), '+00:00'), v.metadata({ examples: ['600'] })),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ examples: [50], default: 50 }),
    ),
    continuation: v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    ),
  }),
  response: GetDesignAnalyticsViewsOverTimeResponseSchema,
})

export const postV1DesignsDesignIdAnalyticsPageViewsHandler = defineHandler({
  param: v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  json: GetDesignAnalyticsPageViewsRequestSchema,
  response: GetDesignAnalyticsPageViewsResponseSchema,
})

export const getV1DesignsDesignIdAnalyticsLinksHandler = defineHandler({
  param: v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ examples: [50], default: 50 }),
    ),
    continuation: v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    ),
  }),
  response: GetDesignAnalyticsLinksResponseSchema,
})

export const getV1AppsAppIdJwksHandler = defineHandler({
  param: v.object({ appId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetAppJwksResponseSchema,
})

export const getV1AssetsAssetIdHandler = defineHandler({
  param: v.object({ assetId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetAssetResponseSchema,
})

export const deleteV1AssetsAssetIdHandler = defineHandler({
  param: v.object({ assetId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
})

export const patchV1AssetsAssetIdHandler = defineHandler({
  param: v.object({ assetId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  json: UpdateAssetRequestSchema,
  response: UpdateAssetResponseSchema,
})

export const postV1AssetUploadsHandler = defineHandler({
  response: CreateAssetUploadJobResponseSchema,
})

export const getV1AssetUploadsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetAssetUploadJobResponseSchema,
})

export const postV1UrlAssetUploadsHandler = defineHandler({
  json: CreateUrlAssetUploadJobRequestSchema,
  response: CreateUrlAssetUploadJobResponseSchema,
})

export const getV1UrlAssetUploadsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetUrlAssetUploadJobResponseSchema,
})

export const postV1AutofillsHandler = defineHandler({
  json: CreateDesignAutofillJobRequestSchema,
  response: CreateDesignAutofillJobResponseSchema,
})

export const getV1AutofillsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetDesignAutofillJobResponseSchema,
})

export const getV1BrandTemplatesHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    continuation: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    ownership: v.optional(OwnershipTypeSchema),
    sort_by: v.optional(SortByTypeSchema),
    dataset: v.optional(DatasetFilterSchema),
  }),
  response: ListBrandTemplatesResponseSchema,
})

export const postV1BrandTemplatesHandler = defineHandler({
  json: PublishBrandTemplateRequestSchema,
  response: PublishBrandTemplateResponseSchema,
})

export const getV1BrandTemplatesBrandTemplateIdHandler = defineHandler({
  param: v.object({ brandTemplateId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetBrandTemplateResponseSchema,
})

export const getV1BrandTemplatesBrandTemplateIdDatasetHandler = defineHandler({
  param: v.object({ brandTemplateId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetBrandTemplateDatasetResponseSchema,
})

export const postV1CommentsHandler = defineHandler({
  json: CreateCommentRequestSchema,
  response: CreateCommentResponseSchema,
})

export const getV1DesignsDesignIdCommentsThreadIdRepliesHandler = defineHandler({
  param: v.object({
    designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
    threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.description('The number of replies to return.'),
      v.metadata({ default: 50 }),
    ),
    continuation: v.optional(v.string()),
  }),
  response: ListRepliesResponseSchema,
})

export const postV1DesignsDesignIdCommentsThreadIdRepliesHandler = defineHandler({
  param: v.object({
    designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
    threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
  }),
  json: CreateReplyV2RequestSchema,
  response: CreateReplyV2ResponseSchema,
})

export const getV1DesignsDesignIdCommentsThreadIdHandler = defineHandler({
  param: v.object({
    designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
    threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
  }),
  response: GetThreadResponseSchema,
})

export const getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdHandler = defineHandler({
  param: v.object({
    designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
    threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
    replyId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
  }),
  response: GetReplyResponseSchema,
})

export const postV1DesignsDesignIdCommentsHandler = defineHandler({
  param: v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  json: CreateThreadRequestSchema,
  response: CreateThreadResponseSchema,
})

export const getV1ConnectKeysHandler = defineHandler({
  response: GetSigningPublicKeysResponseSchema,
})

export const getV1DesignsHandler = defineHandler({
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
    continuation: v.optional(v.string()),
    ownership: v.optional(OwnershipTypeSchema),
    sort_by: v.optional(SortByTypeSchema),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: GetListDesignResponseSchema,
})

export const postV1DesignsHandler = defineHandler({
  json: CreateDesignRequestSchema,
  response: CreateDesignResponseSchema,
})

export const getV1DesignsDesignIdHandler = defineHandler({
  param: v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetDesignResponseSchema,
})

export const getV1DesignsDesignIdPagesHandler = defineHandler({
  param: v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(500),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: GetDesignPagesResponseSchema,
})

export const getV1DesignsDesignIdExportFormatsHandler = defineHandler({
  param: v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetDesignExportFormatsResponseSchema,
})

export const getV1DesignsDesignIdDatasetHandler = defineHandler({
  param: v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetDesignDatasetResponseSchema,
})

export const postV1PrintPartnerDesignsHandler = defineHandler({
  json: CreatePrintPartnerDesignRequestSchema,
  response: CreatePrintPartnerDesignResponseSchema,
})

export const getV1PrintPartnerDesignsDesignIdHandler = defineHandler({
  param: v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  query: v.object({
    bleed: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 150000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(150000),
        ),
        '3000',
      ),
      v.metadata({ default: 3000 }),
    ),
    min_pages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(500),
      ),
    ),
    max_pages: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(500),
      ),
    ),
  }),
  response: GetPrintPartnerDesignResponseSchema,
})

export const postV1GenerationsHandler = defineHandler({
  json: CreateDesignGenerationJobRequestV2Schema,
  response: CreateDesignGenerationJobResponseV2Schema,
})

export const getV1GenerationsJobIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.metadata({ examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'] }),
    ),
  }),
  response: GetDesignGenerationJobResponseV2Schema,
})

export const postV1ImportsHandler = defineHandler({ response: CreateDesignImportJobResponseSchema })

export const getV1ImportsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetDesignImportJobResponseSchema,
})

export const postV1UrlImportsHandler = defineHandler({
  json: CreateUrlImportJobRequestSchema,
  response: CreateUrlImportJobResponseSchema,
})

export const getV1UrlImportsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetUrlImportJobResponseSchema,
})

export const postV1ImageToDesignImportsHandler = defineHandler({
  json: CreateImageToDesignImportJobRequestSchema,
  response: CreateImageToDesignImportJobResponseSchema,
})

export const getV1ImageToDesignImportsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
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
  param: v.object({ exportId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetDesignExportJobResponseSchema,
})

export const getV1FoldersFolderIdHandler = defineHandler({
  param: v.object({ folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetFolderResponseSchema,
})

export const deleteV1FoldersFolderIdHandler = defineHandler({
  param: v.object({ folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
})

export const patchV1FoldersFolderIdHandler = defineHandler({
  param: v.object({ folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  json: UpdateFolderRequestSchema,
  response: UpdateFolderResponseSchema,
})

export const getV1FoldersFolderIdItemsHandler = defineHandler({
  param: v.object({ folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  query: v.object({
    continuation: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.description('The number of folder items to return.'),
      v.metadata({ default: 50 }),
    ),
    item_types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(FolderItemTypeSchema),
      ),
      ['design', 'folder', 'image'],
    ),
    sort_by: v.optional(FolderItemSortBySchema),
    pin_status: v.optional(FolderItemPinStatusSchema),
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
  param: v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetImageGenerationJobResponseSchema,
})

export const postV1ImageTransformationsHandler = defineHandler({
  json: CreateImageTransformationJobRequestSchema,
  response: CreateImageTransformationJobResponseSchema,
})

export const getV1ImageTransformationsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetImageTransformationJobResponseSchema,
})

export const postV1MergesHandler = defineHandler({
  json: CreateDesignMergeJobRequestSchema,
  response: CreateDesignMergeJobResponseSchema,
})

export const getV1MergesJobIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      v.metadata({ examples: ['a7by3wd-abc123'] }),
    ),
  }),
  response: GetDesignMergeJobResponseSchema,
})

export const postV1OauthTokenHandler = defineHandler({
  form: ExchangeAccessTokenRequestSchema,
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
  param: v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  response: GetDesignResizeJobResponseSchema,
})

export const getV1UsersMeHandler = defineHandler({ response: UsersMeResponseSchema })

export const getV1UsersMeCapabilitiesHandler = defineHandler({
  response: GetUserCapabilitiesResponseSchema,
})

export const getV1UsersMeProfileHandler = defineHandler({ response: UserProfileResponseSchema })
