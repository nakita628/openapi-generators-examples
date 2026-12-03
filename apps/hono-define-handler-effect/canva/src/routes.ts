import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CreditQuotaUsageSummarySchema = Schema.Struct({
  used_percentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description:
        "The percentage of the caller's credit quota that has been consumed in the current\nbilling interval, from 0 to 100.",
    }),
  ),
  resets_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unix timestamp (seconds from the Unix epoch) of when the credit quota resets for\nthe caller.',
      }),
  ),
  using_bonus_credits: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the caller is currently consuming bonus credits (credits beyond their base\nplan allocation).',
    }),
  ),
}).annotate({
  description: "A summary of the caller's credit quota usage at the time of the request.",
})

export type CreditQuotaUsageSummary = Schema.Schema.Type<typeof CreditQuotaUsageSummarySchema>

export const CreditQuotaSuccessInfoSchema = (() => {
  const M0 = CreditQuotaUsageSummarySchema
  const M1 = Schema.Struct({
    usage_review_link: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A URL to the Canva credit usage dashboard where the caller can review their\ncurrent credit consumption. Not present if unavailable.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'Credit quota usage information returned on a successful generation request.',
})

export type CreditQuotaSuccessInfo = Schema.Schema.Type<typeof CreditQuotaSuccessInfoSchema>

export const CreditQuotaErrorInfoSchema = (() => {
  const M0 = CreditQuotaUsageSummarySchema
  const M1 = Schema.Struct({
    upgrade_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "URL built from the user's current plan and eligibility for an AI pass. Not present\nif no upgrade path is available (e.g. already on highest plan or ineligible for AI pass).",
      }),
    ),
    cooldown_ends_at: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Unix timestamp (seconds from the Unix epoch) of when the cooldown period ends. Only\nset when `code` is `credit_quota_cooldown`. Not present for `credit_quota_exceeded`\nerrors.',
        }),
    ),
    is_admin: Schema.Boolean.annotate({
      description:
        'Whether the caller is a team admin. Allows clients to tailor error messaging\n(e.g. "contact your admin" vs "upgrade your plan").',
    }),
    generation_pending: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True if another generation is currently in flight and consuming quota. Only\nmeaningful for paid users with cooldown enabled. Not present for free users where this\ncannot be determined.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'Credit quota information returned when a request is rejected due to quota exhaustion\nor a cooldown period.',
})

export type CreditQuotaErrorInfo = Schema.Schema.Type<typeof CreditQuotaErrorInfoSchema>

export const ErrorCodeSchema = Schema.Literals([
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
]).annotate({
  description:
    'A short string indicating what failed. This field can be used to handle errors programmatically.\n',
})

export type ErrorCode = Schema.Schema.Type<typeof ErrorCodeSchema>

export const ErrorSchema = Schema.Struct({
  code: ErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const CreditQuotaErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({
    quota_usage: Schema.optionalKey(
      CreditQuotaErrorInfoSchema.annotate({
        description:
          'Credit quota usage at the time of the error. Not present if quota data is unavailable.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'Returned when a request is rejected because the caller has exceeded their credit quota\nor is in a cooldown period after heavy usage.',
})

export type CreditQuotaError = Schema.Schema.Type<typeof CreditQuotaErrorSchema>

export const GetDesignAnalyticsResponseSchema = Schema.Struct({
  average_view_duration_seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The average view duration in seconds.', jsonSchemaExamples: [42] }),
  ),
  total_view_duration_seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The total view duration in seconds.', jsonSchemaExamples: [5040] }),
  ),
  unique_view_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The number of unique viewers.', jsonSchemaExamples: [87] }),
  total_view_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The total number of views.', jsonSchemaExamples: [120] }),
}).annotate({ description: 'Aggregated analytics metrics for a design.' })

export type GetDesignAnalyticsResponse = Schema.Schema.Type<typeof GetDesignAnalyticsResponseSchema>

export const TeamUserSchema = Schema.Struct({
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user.',
      jsonSchemaExamples: ['auDAbliZ2rQNNOsUl5OLu'],
    }),
  ),
  team_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the user's Canva Team.",
      jsonSchemaExamples: ['Oi2RJILTrKk0KRhRUZozX'],
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user as shown in the Canva UI.',
      jsonSchemaExamples: ['Jane Doe'],
    }),
  ),
}).annotate({
  description: 'Metadata for the user, consisting of the User ID, Team ID, and display name.',
})

export type TeamUser = Schema.Schema.Type<typeof TeamUserSchema>

export const DesignAnalyticsViewerTypeSchema = Schema.Literals([
  'editor',
  'commenter',
  'viewer',
]).annotate({ description: 'How the viewer accessed the design.' })

export type DesignAnalyticsViewerType = Schema.Schema.Type<typeof DesignAnalyticsViewerTypeSchema>

export const DesignAnalyticsViewerVisibilitySchema = Schema.Literals([
  'shown',
  'anonymous',
  'opt_out',
  'another_team',
  'deleted',
]).annotate({ description: 'How this viewer should be presented to the caller.' })

export type DesignAnalyticsViewerVisibility = Schema.Schema.Type<
  typeof DesignAnalyticsViewerVisibilitySchema
>

export const DesignAnalyticsViewerFormFactorSchema = Schema.Literals(['small', 'large']).annotate({
  description: 'The device form factor used to view the design.',
})

export type DesignAnalyticsViewerFormFactor = Schema.Schema.Type<
  typeof DesignAnalyticsViewerFormFactorSchema
>

export const ViewerSchema = Schema.Struct({
  viewer_id: Schema.String.annotate({
    description:
      'An opaque identifier for the viewer. Use this value when filtering page view results by viewer.',
    jsonSchemaExamples: ['b2d44753-f996-46ff-8f01-d4143911550f'],
  }),
  user: Schema.optionalKey(
    TeamUserSchema.annotate({
      description:
        'The user details of the viewer. This is omitted for viewers whose identity is not visible.',
    }),
  ),
  last_viewed_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the viewer most recently opened the design, as a Unix timestamp (in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1748044800],
    }),
  viewer_type: DesignAnalyticsViewerTypeSchema,
  visibility: DesignAnalyticsViewerVisibilitySchema,
  total_view_duration_seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The total time this viewer has spent viewing the design, in seconds.',
        jsonSchemaExamples: [312],
      }),
  ),
  first_viewed_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When the viewer first viewed the design, as a Unix timestamp (in seconds since the Unix Epoch).',
        jsonSchemaExamples: [1745452800],
      }),
  ),
  pages_viewed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The number of pages this viewer viewed for more than one second.',
        jsonSchemaExamples: [8],
      }),
  ),
  form_factor: Schema.optionalKey(DesignAnalyticsViewerFormFactorSchema),
  device_operating_system: Schema.optionalKey(
    Schema.String.annotate({
      description: "The simplified operating system name for the viewer's device.",
      jsonSchemaExamples: ['macOS'],
    }),
  ),
  city_country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The viewer location as city and country. This is only returned for anonymous viewers.',
      jsonSchemaExamples: ['Sydney, Australia'],
    }),
  ),
  total_view_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The number of times this viewer opened the design.',
        jsonSchemaExamples: [14],
      }),
  ),
}).annotate({ description: 'A viewer and their engagement metrics for the design.' })

export type Viewer = Schema.Schema.Type<typeof ViewerSchema>

export const GetDesignAnalyticsViewersResponseSchema = Schema.Struct({
  items: Schema.Array(ViewerSchema).annotate({ description: 'The list of viewers.' }),
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, there are more viewers you can list. You can use this token as a query parameter and retrieve more viewers from the list, for example `/v1/designs/{designId}/analytics/viewers?continuation={continuation}`.\n\nTo retrieve all viewers, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
}).annotate({ description: 'Successful response from a `getDesignAnalyticsViewers` request.' })

export type GetDesignAnalyticsViewersResponse = Schema.Schema.Type<
  typeof GetDesignAnalyticsViewersResponseSchema
>

export const ViewsAtTimeSchema = Schema.Struct({
  count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The number of views in this bucket.', jsonSchemaExamples: [15] }),
  bucket_start_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When this time bucket starts, as a Unix timestamp (in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1745452800],
    }),
}).annotate({ description: 'A single time bucket of view counts.' })

export type ViewsAtTime = Schema.Schema.Type<typeof ViewsAtTimeSchema>

export const GetDesignAnalyticsViewsOverTimeResponseSchema = Schema.Struct({
  items: Schema.Array(ViewsAtTimeSchema).annotate({ description: 'The list of time buckets.' }),
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, there are more time buckets you can list. You can use this token as a query parameter and retrieve more time buckets from the list, for example `/v1/designs/{designId}/analytics/views-over-time?continuation={continuation}`.\n\nTo retrieve all time buckets, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
}).annotate({
  description: 'Successful response from a `getDesignAnalyticsViewsOverTime` request.',
})

export type GetDesignAnalyticsViewsOverTimeResponse = Schema.Schema.Type<
  typeof GetDesignAnalyticsViewsOverTimeResponseSchema
>

export const PageViewFilterByViewerSchema = Schema.Struct({
  type: Schema.Literal('by_viewer').annotate({ jsonSchemaExamples: ['by_viewer'] }),
  link_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filters to viewer traffic from a specific trackable link. Omit this field to target viewer traffic that did not come from a trackable link.',
      jsonSchemaExamples: ['hddb98a3716'],
    }),
  ),
  viewer_id: Schema.String.annotate({
    description: 'The viewer ID to filter by.',
    jsonSchemaExamples: ['b2d44753-f996-46ff-8f01-d4143911550f'],
  }),
})

export type PageViewFilterByViewer = Schema.Schema.Type<typeof PageViewFilterByViewerSchema>

export const PageViewFilterForEditorSchema = Schema.Struct({
  type: Schema.Literal('for_editor').annotate({ jsonSchemaExamples: ['for_editor'] }),
})

export type PageViewFilterForEditor = Schema.Schema.Type<typeof PageViewFilterForEditorSchema>

export const PageViewFilterByLinkSchema = Schema.Struct({
  type: Schema.Literal('by_link').annotate({ jsonSchemaExamples: ['by_link'] }),
  link_id: Schema.String.annotate({
    description: 'The trackable link ID to filter by.',
    jsonSchemaExamples: ['hddb98a3716'],
  }),
})

export type PageViewFilterByLink = Schema.Schema.Type<typeof PageViewFilterByLinkSchema>

export const PageViewFilterSchema = Schema.Union([
  (() => {
    const M0 = PageViewFilterByViewerSchema
    const M1 = Schema.Struct({ type: Schema.Literal('by_viewer') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PageViewFilterForEditorSchema
    const M1 = Schema.Struct({ type: Schema.Literal('for_editor') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PageViewFilterByLinkSchema
    const M1 = Schema.Struct({ type: Schema.Literal('by_link') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'A filter for page view data.' })

export type PageViewFilter = Schema.Schema.Type<typeof PageViewFilterSchema>

export const GetDesignAnalyticsPageViewsRequestSchema = Schema.Struct({
  page_ids: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['PBBKfZml7MRHRQVw'] }))
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({
      description: 'The design page IDs to retrieve view duration data for.',
      jsonSchemaExamples: [['PBBKfZml7MRHRQVw', 'PBBKfZml7Mghjsdg']],
    }),
  limit: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
    .annotate({
      description: 'The maximum number of page results to return per page.',
      jsonSchemaExamples: [50],
    }),
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
  filter: Schema.optionalKey(PageViewFilterSchema),
}).annotate({ description: 'Filters and pagination controls for page-level analytics.' })

export type GetDesignAnalyticsPageViewsRequest = Schema.Schema.Type<
  typeof GetDesignAnalyticsPageViewsRequestSchema
>

export const PageViewDurationSchema = Schema.Struct({
  page_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The page ID. This is omitted for design types that do not support page IDs.',
      jsonSchemaExamples: ['PBBKfZml7MRHRQVw'],
    }),
  ),
  total_view_duration_seconds: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The total time spent viewing this page, in seconds.',
      jsonSchemaExamples: [1860],
    }),
  average_duration_seconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The average time spent viewing this page, in seconds. This is omitted for `by_viewer` filters.',
      jsonSchemaExamples: [21.5],
    }),
  ),
  unique_view_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The number of unique viewers for this page. This is omitted for `by_viewer` filters.',
        jsonSchemaExamples: [87],
      }),
  ),
}).annotate({ description: 'View duration metrics for a single page.' })

export type PageViewDuration = Schema.Schema.Type<typeof PageViewDurationSchema>

export const GetDesignAnalyticsPageViewsResponseSchema = Schema.Struct({
  items: Schema.Array(PageViewDurationSchema).annotate({
    description: 'The list of page view durations.',
  }),
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
}).annotate({ description: 'Successful response from a `getDesignAnalyticsPageViews` request.' })

export type GetDesignAnalyticsPageViewsResponse = Schema.Schema.Type<
  typeof GetDesignAnalyticsPageViewsResponseSchema
>

export const TrackableLinkSchema = Schema.Struct({
  link_id: Schema.String.annotate({
    description: 'The ID of the trackable link.',
    jsonSchemaExamples: ['hddb98a3716'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user-visible name of the trackable link.',
      jsonSchemaExamples: ['Newsletter link'],
    }),
  ),
  total_view_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The total number of views for this link.',
        jsonSchemaExamples: [64],
      }),
  ),
  unique_view_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The number of unique viewers for this link.',
        jsonSchemaExamples: [41],
      }),
  ),
  total_view_duration_seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The total time this link has been viewed, in seconds.',
        jsonSchemaExamples: [2580],
      }),
  ),
  average_view_duration_seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The average time this link has been viewed, in seconds.',
        jsonSchemaExamples: [40],
      }),
  ),
  last_viewed_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When this link was most recently viewed, as a Unix timestamp (in seconds since the Unix Epoch).',
        jsonSchemaExamples: [1748044800],
      }),
  ),
}).annotate({ description: 'Metrics for a trackable link.' })

export type TrackableLink = Schema.Schema.Type<typeof TrackableLinkSchema>

export const GetDesignAnalyticsLinksResponseSchema = Schema.Struct({
  items: Schema.Array(TrackableLinkSchema).annotate({
    description: 'The list of trackable links.',
  }),
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, there are more links you can list. You can use this token as a query parameter and retrieve more links from the list, for example `/v1/designs/{designId}/analytics/links?continuation={continuation}`.\n\nTo retrieve all links, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
}).annotate({ description: 'Successful response from a `getDesignAnalyticsLinks` request.' })

export type GetDesignAnalyticsLinksResponse = Schema.Schema.Type<
  typeof GetDesignAnalyticsLinksResponseSchema
>

export const JsonWebKeySchema = Schema.Struct({
  alg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
    }),
  ),
  kid: Schema.String.annotate({
    description:
      'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover. When "kid" values are used within a JWK Set,\ndifferent keys within the JWK Set SHOULD use distinct "kid" values.\nThe "kid" value is a case-sensitive string.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
  }),
  kty: Schema.String.annotate({
    description:
      'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". The "kty" value is a\ncase-sensitive string. At the moment, only "RSA" is supported.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
  }),
  n: Schema.String.annotate({
    description:
      'The "n" (modulus) parameter contains the modulus value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
  }),
  e: Schema.String.annotate({
    description:
      'The "e" (exponent) parameter contains the exponent value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
  }),
  use: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
    }),
  ),
}).annotate({
  description:
    'Standard Json Web Key specification following https://www.rfc-editor.org/rfc/rfc7517 and\nhttps://www.rfc-editor.org/rfc/rfc7518.html.',
})

export type JsonWebKey = Schema.Schema.Type<typeof JsonWebKeySchema>

export const GetAppJwksResponseSchema = Schema.Struct({
  keys: Schema.Array(JsonWebKeySchema).annotate({
    description:
      'The value of the "keys" parameter is an array of JWK values. The order of keys has no\nmeaning.',
  }),
})

export type GetAppJwksResponse = Schema.Schema.Type<typeof GetAppJwksResponseSchema>

export const CreateUrlAssetUploadJobRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'A name for the asset.', jsonSchemaExamples: ['My Awesome Asset'] }),
  url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
    jsonSchemaExamples: ['https://example.com/my_asset_to_upload.jpg'],
  }),
})

export type CreateUrlAssetUploadJobRequest = Schema.Schema.Type<
  typeof CreateUrlAssetUploadJobRequestSchema
>

export const AssetUploadStatusSchema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({ description: 'Status of the asset upload job.', jsonSchemaExamples: ['success'] })

export type AssetUploadStatus = Schema.Schema.Type<typeof AssetUploadStatusSchema>

export const AssetUploadErrorCodeSchema = Schema.Literals([
  'file_too_big',
  'import_failed',
  'fetch_failed',
]).annotate({
  description:
    'A short string indicating why the upload failed. This field can be used to handle errors\nprogrammatically.',
  jsonSchemaExamples: ['file_too_big'],
})

export type AssetUploadErrorCode = Schema.Schema.Type<typeof AssetUploadErrorCodeSchema>

export const AssetUploadErrorSchema = Schema.Struct({
  code: AssetUploadErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
    jsonSchemaExamples: ['Failed to import because the file is too big.'],
  }),
}).annotate({ description: 'If the upload fails, this object provides details about the error.' })

export type AssetUploadError = Schema.Schema.Type<typeof AssetUploadErrorSchema>

export const AssetTypeSchema = Schema.Literals(['image', 'video']).annotate({
  description: 'Type of an asset.',
  jsonSchemaExamples: ['image'],
})

export type AssetType = Schema.Schema.Type<typeof AssetTypeSchema>

export const ImportStatusStateSchema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({
  description: 'State of the import job for an uploaded asset.',
  jsonSchemaExamples: ['success'],
  jsonSchemaDeprecated: true,
})

export type ImportStatusState = Schema.Schema.Type<typeof ImportStatusStateSchema>

export const ImportErrorCodeSchema = Schema.Literals(['file_too_big', 'import_failed']).annotate({
  description:
    'A short string indicating why the upload failed. This field can be used to handle errors programmatically.\n',
  jsonSchemaDeprecated: true,
})

export type ImportErrorCode = Schema.Schema.Type<typeof ImportErrorCodeSchema>

export const ImportErrorSchema = Schema.Struct({
  code: ImportErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({
  description: 'If the import fails, this object provides details about the error.',
  jsonSchemaDeprecated: true,
})

export type ImportError = Schema.Schema.Type<typeof ImportErrorSchema>

export const ImportStatusSchema = Schema.Struct({
  state: ImportStatusStateSchema,
  error: Schema.optionalKey(ImportErrorSchema),
}).annotate({ description: 'The import status of the asset.', jsonSchemaDeprecated: true })

export type ImportStatus = Schema.Schema.Type<typeof ImportStatusSchema>

export const TeamUserSummarySchema = Schema.Struct({
  user_id: Schema.String.annotate({
    description: 'The ID of the user.',
    jsonSchemaExamples: ['auDAbliZ2rQNNOsUl5OLu'],
  }),
  team_id: Schema.String.annotate({
    description: "The ID of the user's Canva Team.",
    jsonSchemaExamples: ['Oi2RJILTrKk0KRhRUZozX'],
  }),
}).annotate({ description: 'Metadata for the user, consisting of the User ID and Team ID.' })

export type TeamUserSummary = Schema.Schema.Type<typeof TeamUserSummarySchema>

export const ThumbnailSchema = Schema.Struct({
  width: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The width of the thumbnail image in pixels.',
    jsonSchemaExamples: [595],
  }),
  height: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The height of the thumbnail image in pixels.',
    jsonSchemaExamples: [335],
  }),
  url: Schema.String.annotate({
    description:
      "A URL for retrieving the thumbnail image.\nThis URL expires after 15 minutes. This URL includes a query string\nthat's required for retrieving the thumbnail.",
    jsonSchemaExamples: [
      'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
    ],
  }),
}).annotate({ description: 'A thumbnail image representing the object.' })

export type Thumbnail = Schema.Schema.Type<typeof ThumbnailSchema>

export const ImageMetadataSchema = Schema.Struct({
  type: Schema.Literal('image'),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width of the image in pixels.',
      jsonSchemaExamples: [1920],
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height of the image in pixels.',
      jsonSchemaExamples: [1080],
    }),
  ),
  smart_tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description: 'AI-generated tags for the image.',
      jsonSchemaExamples: [['landscape', 'sunset', 'mountains', 'nature']],
    }),
  ),
})

export type ImageMetadata = Schema.Schema.Type<typeof ImageMetadataSchema>

export const VideoMetadataSchema = Schema.Struct({
  type: Schema.Literal('video'),
  width: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The width of the video in pixels.',
    jsonSchemaExamples: [1920],
  }),
  height: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The height of the video in pixels.',
    jsonSchemaExamples: [1080],
  }),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The duration of the video in seconds.',
      jsonSchemaExamples: [60],
    }),
  ),
})

export type VideoMetadata = Schema.Schema.Type<typeof VideoMetadataSchema>

export const AssetMetadataSchema = Schema.Union([
  (() => {
    const M0 = ImageMetadataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('image') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = VideoMetadataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('video') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'Type-specific metadata for the asset.' })

export type AssetMetadata = Schema.Schema.Type<typeof AssetMetadataSchema>

export const AssetSchema = Schema.Struct({
  type: AssetTypeSchema,
  id: Schema.String.annotate({
    description: 'The ID of the asset.',
    jsonSchemaExamples: ['Msd59349ff'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the asset.',
    jsonSchemaExamples: ['My Awesome Upload'],
  }),
  tags: Schema.Array(Schema.String).annotate({
    description:
      'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
    jsonSchemaExamples: [['image', 'holiday', 'best day ever']],
  }),
  import_status: Schema.optionalKey(ImportStatusSchema),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      jsonSchemaExamples: [1377396000],
    }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  owner: TeamUserSummarySchema,
  thumbnail: Schema.optionalKey(ThumbnailSchema),
  metadata: Schema.optionalKey(AssetMetadataSchema),
}).annotate({ description: 'The asset object, which contains metadata about the asset.' })

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const AssetUploadJobSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the asset upload job.',
    jsonSchemaExamples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'],
  }),
  status: AssetUploadStatusSchema,
  error: Schema.optionalKey(AssetUploadErrorSchema),
  asset: Schema.optionalKey(AssetSchema),
}).annotate({
  description: 'The status of the asset upload job.',
  jsonSchemaExamples: [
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

export type AssetUploadJob = Schema.Schema.Type<typeof AssetUploadJobSchema>

export const CreateUrlAssetUploadJobResponseSchema = Schema.Struct({ job: AssetUploadJobSchema })

export type CreateUrlAssetUploadJobResponse = Schema.Schema.Type<
  typeof CreateUrlAssetUploadJobResponseSchema
>

export const GetUrlAssetUploadJobResponseSchema = Schema.Struct({ job: AssetUploadJobSchema })

export type GetUrlAssetUploadJobResponse = Schema.Schema.Type<
  typeof GetUrlAssetUploadJobResponseSchema
>

export const GetAssetResponseSchema = Schema.Struct({ asset: AssetSchema })

export type GetAssetResponse = Schema.Schema.Type<typeof GetAssetResponseSchema>

export const UpdateAssetRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'The name of the asset. This is shown in the Canva UI.\nWhen this field is undefined or empty, nothing is updated.',
      jsonSchemaExamples: ['My Awesome Upload'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    )
      .check(Schema.isMaxLength(50))
      .annotate({
        description:
          'The replacement tags for the asset.\nWhen this field is undefined, nothing is updated.',
        jsonSchemaExamples: [['image', 'holiday', 'best day ever']],
      }),
  ),
})

export type UpdateAssetRequest = Schema.Schema.Type<typeof UpdateAssetRequestSchema>

export const UpdateAssetResponseSchema = Schema.Struct({ asset: AssetSchema })

export type UpdateAssetResponse = Schema.Schema.Type<typeof UpdateAssetResponseSchema>

export const AssetSummarySchema = Schema.Struct({
  type: AssetTypeSchema,
  id: Schema.String.annotate({
    description: 'The ID of the asset.',
    jsonSchemaExamples: ['Msd59349ff'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the asset.',
    jsonSchemaExamples: ['My Awesome Upload'],
  }),
  tags: Schema.Array(Schema.String).annotate({
    description:
      'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
    jsonSchemaExamples: [['image', 'holiday', 'best day ever']],
  }),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      jsonSchemaExamples: [1377396000],
    }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  thumbnail: Schema.optionalKey(ThumbnailSchema),
}).annotate({ description: 'An object representing an asset with associated metadata.' })

export type AssetSummary = Schema.Schema.Type<typeof AssetSummarySchema>

export const CreateAssetUploadJobResponseSchema = Schema.Struct({ job: AssetUploadJobSchema })

export type CreateAssetUploadJobResponse = Schema.Schema.Type<
  typeof CreateAssetUploadJobResponseSchema
>

export const GetAssetUploadJobResponseSchema = Schema.Struct({ job: AssetUploadJobSchema })

export type GetAssetUploadJobResponse = Schema.Schema.Type<typeof GetAssetUploadJobResponseSchema>

export const AssetUploadMetadataSchema = Schema.Struct({
  name_base64: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The asset\'s name, encoded in Base64.\n\nThe maximum length of an asset name in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows names containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Upload 🚀" Base64 encoded\nis `TXkgQXdlc29tZSBVcGxvYWQg8J+agA==`.',
    jsonSchemaExamples: ['TXkgQXdlc29tZSBVcGxvYWQg8J+agA=='],
  }),
}).annotate({ description: 'Metadata for the asset being uploaded.' })

export type AssetUploadMetadata = Schema.Schema.Type<typeof AssetUploadMetadataSchema>

export const DatasetImageValueSchema = Schema.Struct({
  type: Schema.Literal('image'),
  asset_id: Schema.String.annotate({
    description: '`asset_id` of the image to insert into the template element.',
    jsonSchemaExamples: ['Msd59349ff'],
  }),
}).annotate({ description: 'If the data field is an image field.' })

export type DatasetImageValue = Schema.Schema.Type<typeof DatasetImageValueSchema>

export const DatasetVideoValueSchema = Schema.Struct({
  type: Schema.Literal('video'),
  asset_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: '`asset_id` of the video to insert into the template element.',
    jsonSchemaExamples: ['VAHCkrNUANI'],
  }),
}).annotate({ description: 'If autofilling a video into an image data field.' })

export type DatasetVideoValue = Schema.Schema.Type<typeof DatasetVideoValueSchema>

export const DatasetTextValueSchema = Schema.Struct({
  type: Schema.Literal('text'),
  text: Schema.String.annotate({
    description: 'Text to insert into the template element.',
    jsonSchemaExamples: ['It was like this when I got here!'],
  }),
}).annotate({ description: 'If the data field is a text field.' })

export type DatasetTextValue = Schema.Schema.Type<typeof DatasetTextValueSchema>

export const ColumnDataTypeSchema = Schema.Literals([
  'string',
  'number',
  'date',
  'boolean',
  'media',
  'variant',
]).annotate({ description: 'Expected data type for cells in this column.' })

export type ColumnDataType = Schema.Schema.Type<typeof ColumnDataTypeSchema>

export const ColumnConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name for the column, displayed as header text.' }),
  ),
  type: ColumnDataTypeSchema,
}).annotate({ description: 'Configuration for a data table column.' })

export type ColumnConfig = Schema.Schema.Type<typeof ColumnConfigSchema>

export const StringDataTableCellSchema = Schema.Struct({
  type: Schema.Literal('string'),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ),
  ),
}).annotate({ description: 'A string tabular data cell.' })

export type StringDataTableCell = Schema.Schema.Type<typeof StringDataTableCellSchema>

export const NumberCellMetadataSchema = Schema.Struct({
  formatting: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Formatting pattern using Office Open XML Format.\n\nThese patterns control how numbers are displayed to users, including currency symbols,\ndecimal places, and separators.',
    }),
  ),
}).annotate({ description: 'Formatting metadata for number cells.' })

export type NumberCellMetadata = Schema.Schema.Type<typeof NumberCellMetadataSchema>

export const NumberDataTableCellSchema = Schema.Struct({
  type: Schema.Literal('number'),
  value: Schema.optionalKey(Schema.Number),
  metadata: Schema.optionalKey(NumberCellMetadataSchema),
}).annotate({ description: 'A number tabular data cell.' })

export type NumberDataTableCell = Schema.Schema.Type<typeof NumberDataTableCellSchema>

export const BooleanDataTableCellSchema = Schema.Struct({
  type: Schema.Literal('boolean'),
  value: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'A boolean tabular data cell.' })

export type BooleanDataTableCell = Schema.Schema.Type<typeof BooleanDataTableCellSchema>

export const DateDataTableCellSchema = Schema.Struct({
  type: Schema.Literal('date'),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  description:
    'A date tabular data cell.\n\nSpecified as a Unix timestamp (in seconds since the Unix Epoch).',
})

export type DateDataTableCell = Schema.Schema.Type<typeof DateDataTableCellSchema>

export const DataTableImageMimeTypeSchema = Schema.Literals([
  'image/jpeg',
  'image/heic',
  'image/png',
  'image/svg+xml',
  'image/webp',
  'image/tiff',
]).annotate({ description: "The MIME type of an image file that's supported by Canva's backend." })

export type DataTableImageMimeType = Schema.Schema.Type<typeof DataTableImageMimeTypeSchema>

export const DataTableAiDisclosureSchema = Schema.Literals(['app_generated', 'none']).annotate({
  description: 'A disclosure identifying if the app generated this media asset using AI.',
})

export type DataTableAiDisclosure = Schema.Schema.Type<typeof DataTableAiDisclosureSchema>

export const DataTableImageUploadSchema = Schema.Struct({
  type: Schema.Literal('image_upload'),
  url: Schema.String.annotate({
    description: 'The URL of the image file to upload.\nThis can be an external URL or a data URL.',
  }),
  thumbnail_url: Schema.String.annotate({
    description:
      'The URL of a thumbnail image to display while the image is queued for upload.\nThis can be an external URL or a data URL.',
  }),
  mime_type: DataTableImageMimeTypeSchema,
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width of the image in pixels.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height of the image in pixels.',
    }),
  ),
  ai_disclosure: DataTableAiDisclosureSchema,
}).annotate({ description: 'Options for uploading an image asset.' })

export type DataTableImageUpload = Schema.Schema.Type<typeof DataTableImageUploadSchema>

export const DataTableVideoMimeTypeSchema = Schema.Literals([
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
]).annotate({ description: "The MIME type of a video file that's supported by Canva's backend." })

export type DataTableVideoMimeType = Schema.Schema.Type<typeof DataTableVideoMimeTypeSchema>

export const DataTableVideoUploadSchema = Schema.Struct({
  type: Schema.Literal('video_upload'),
  url: Schema.String.annotate({ description: 'The URL of the video file to upload.' }),
  thumbnail_image_url: Schema.String.annotate({
    description:
      "The URL of a thumbnail image to use as a fallback if thumbnailVideoUrl isn't provided.\nThis can be an external URL or a data URL.",
  }),
  thumbnail_video_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of a thumbnail video to display while the video is queued for upload.',
    }),
  ),
  mime_type: DataTableVideoMimeTypeSchema,
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width of the video in pixels.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height of the video in pixels.',
    }),
  ),
  ai_disclosure: DataTableAiDisclosureSchema,
}).annotate({ description: 'Options for uploading a video asset.' })

export type DataTableVideoUpload = Schema.Schema.Type<typeof DataTableVideoUploadSchema>

export const DataTableMediaSchema = Schema.Union([
  (() => {
    const M0 = DataTableImageUploadSchema
    const M1 = Schema.Struct({ type: Schema.Literal('image_upload') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DataTableVideoUploadSchema
    const M1 = Schema.Struct({ type: Schema.Literal('video_upload') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type DataTableMedia = Schema.Schema.Type<typeof DataTableMediaSchema>

export const MediaCollectionDataTableCellSchema = Schema.Struct({
  type: Schema.Literal('media'),
  value: Schema.Array(DataTableMediaSchema)
    .check(Schema.isMaxLength(20))
    .annotate({
      description: 'Media collection values.\n\nProvide an empty array for an empty cell.',
    }),
}).annotate({ description: 'Cell containing a media collection.' })

export type MediaCollectionDataTableCell = Schema.Schema.Type<
  typeof MediaCollectionDataTableCellSchema
>

export const DataTableCellSchema = Schema.Union([
  (() => {
    const M0 = StringDataTableCellSchema
    const M1 = Schema.Struct({ type: Schema.Literal('string') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = NumberDataTableCellSchema
    const M1 = Schema.Struct({ type: Schema.Literal('number') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = BooleanDataTableCellSchema
    const M1 = Schema.Struct({ type: Schema.Literal('boolean') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DateDataTableCellSchema
    const M1 = Schema.Struct({ type: Schema.Literal('date') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = MediaCollectionDataTableCellSchema
    const M1 = Schema.Struct({ type: Schema.Literal('media') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'A single tabular data cell.' })

export type DataTableCell = Schema.Schema.Type<typeof DataTableCellSchema>

export const DataTableRowSchema = Schema.Struct({
  cells: Schema.Array(DataTableCellSchema).annotate({
    description: 'Cells of data in row.\n\nAll rows must have the same number of cells.',
  }),
}).annotate({ description: 'A single row of tabular data.' })

export type DataTableRow = Schema.Schema.Type<typeof DataTableRowSchema>

export const DataTableSchema = Schema.Struct({
  column_configs: Schema.optionalKey(
    Schema.Array(ColumnConfigSchema).annotate({
      description: 'Column definitions with names and data types.',
    }),
  ),
  rows: Schema.Array(DataTableRowSchema).annotate({ description: 'Rows of data.' }),
}).annotate({
  description:
    'Tabular data, structured in rows of cells.\n\n- Each cell must have a data type configured.\n- All rows must have the same number of cells.\n- The number of entries in `column_configs` must match the number of columns in the data.',
  jsonSchemaExamples: [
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

export type DataTable = Schema.Schema.Type<typeof DataTableSchema>

export const DatasetChartValueSchema = Schema.Struct({
  type: Schema.Literal('chart'),
  chart_data: DataTableSchema,
}).annotate({
  description:
    'If the data field is a chart.\n\nNote the following behavior:\n- If `column_configs` is not provided, the first row is assumed to contain column headers where applicable.\n- Chart autofill supports a maximum of 100 rows and 20 columns.\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for chart autofill and will result in an error response.',
})

export type DatasetChartValue = Schema.Schema.Type<typeof DatasetChartValueSchema>

export const DatasetSheetValueSchema = Schema.Struct({
  type: Schema.Literal('sheet'),
  sheet_data: DataTableSchema,
}).annotate({
  description:
    'If the data field is a sheet element.\n\nNote the following behavior:\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for sheet autofill and will result in an error response.',
})

export type DatasetSheetValue = Schema.Schema.Type<typeof DatasetSheetValueSchema>

export const DatasetValueSchema = Schema.Union([
  (() => {
    const M0 = DatasetImageValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('image') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DatasetVideoValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('video') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DatasetTextValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('text') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DatasetChartValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('chart') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DatasetSheetValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sheet') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'The data field to autofill.' })

export type DatasetValue = Schema.Schema.Type<typeof DatasetValueSchema>

export const CreateFromBrandTemplateAutofillJobRequestSchema = Schema.Struct({
  type: Schema.Literal('create_from_brand_template').annotate({
    description:
      "For backward compatibility, if `type` isn't specified in the request, the request type is assumed to be `create_from_brand_template`.",
  }),
  brand_template_id: Schema.String.annotate({
    description: 'ID of the input brand template.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the brand template.',
      jsonSchemaExamples: ['My autofilled design'],
    }),
  ),
  data: Schema.Record(Schema.String, DatasetValueSchema).annotate({
    description: 'Data object containing the data fields and values to autofill.',
    jsonSchemaExamples: [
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
}).annotate({ description: 'Create a new autofilled design from a brand template.' })

export type CreateFromBrandTemplateAutofillJobRequest = Schema.Schema.Type<
  typeof CreateFromBrandTemplateAutofillJobRequestSchema
>

export const CreateFromDesignAutofillJobRequestSchema = Schema.Struct({
  type: Schema.Literal('create_from_design'),
  design_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'ID of the design to use as the autofill source.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the source design.',
      jsonSchemaExamples: ['My autofilled design'],
    }),
  ),
  data: Schema.Record(Schema.String, DatasetValueSchema).annotate({
    description: 'Data object containing the data fields and values to autofill.',
    jsonSchemaExamples: [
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
}).annotate({
  description:
    'Create a new autofilled design from an existing design that contains autofill data fields.',
})

export type CreateFromDesignAutofillJobRequest = Schema.Schema.Type<
  typeof CreateFromDesignAutofillJobRequestSchema
>

export const UpdateDesignAutofillJobRequestSchema = Schema.Struct({
  type: Schema.Literal('update_design'),
  design_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'ID of the design to autofill in place.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  data: Schema.Record(Schema.String, DatasetValueSchema).annotate({
    description: 'Data object containing the data fields and values to autofill.',
    jsonSchemaExamples: [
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
}).annotate({ description: 'Autofill an existing design in place with the provided data.' })

export type UpdateDesignAutofillJobRequest = Schema.Schema.Type<
  typeof UpdateDesignAutofillJobRequestSchema
>

export const CreateDesignAutofillJobRequestSchema = Schema.Union([
  (() => {
    const M0 = CreateFromBrandTemplateAutofillJobRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('create_from_brand_template') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CreateFromDesignAutofillJobRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('create_from_design') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateDesignAutofillJobRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('update_design') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    "Body parameters for creating a new autofill job. Use the `type` discriminator to choose\nthe autofill mode:\n\n- Use `create_from_brand_template` to create a new design from a brand template.\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type is assumed to be `create_from_brand_template`.",
})

export type CreateDesignAutofillJobRequest = Schema.Schema.Type<
  typeof CreateDesignAutofillJobRequestSchema
>

export const DesignAutofillStatusSchema = Schema.Literals([
  'in_progress',
  'success',
  'failed',
]).annotate({ description: 'Status of the design autofill job.', jsonSchemaExamples: ['success'] })

export type DesignAutofillStatus = Schema.Schema.Type<typeof DesignAutofillStatusSchema>

export const DesignLinksSchema = Schema.Struct({
  edit_url: Schema.String.annotate({
    description:
      'A temporary editing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.',
    jsonSchemaExamples: [
      'https://www.canva.com/api/design/eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwiZXhwaXJ5IjoxNzQyMDk5NDAzMDc5fQ..GKLx2hrJa3wSSDKQ.hk3HA59qJyxehR-ejzt2DThBW0cbRdMBz7Fb5uCpwD-4o485pCf4kcXt_ypUYX0qMHVeZ131YvfwGPIhbk-C245D8c12IIJSDbZUZTS7WiCOJZQ.sNz3mPSQxsETBvl_-upMYA/edit',
    ],
  }),
  view_url: Schema.String.annotate({
    description:
      'A temporary viewing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.\n',
    jsonSchemaExamples: [
      'https://www.canva.com/api/design/eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwiZXhwaXJ5IjoxNzQyMDk5NDAzMDc5fQ..GKLx2hrJa3wSSDKQ.hk3HA59qJyxehR-ejzt2DThBW0cbRdMBz7Fb5uCpwD-4o485pCf4kcXt_ypUYX0qMHVeZ131YvfwGPIhbk-C245D8c12IIJSDbZUZTS7WiCOJZQ.sNz3mPSQxsETBvl_-upMYA/view',
    ],
  }),
}).annotate({ description: 'A temporary set of URLs for viewing or editing the design.' })

export type DesignLinks = Schema.Schema.Type<typeof DesignLinksSchema>

export const DesignSummarySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The design ID.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The design title.',
      jsonSchemaExamples: ['My summer holiday'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the design.',
      jsonSchemaExamples: ['https://www.canva.com/design/DAFVztcvd9z/edit'],
    }),
  ),
  thumbnail: Schema.optionalKey(ThumbnailSchema),
  urls: DesignLinksSchema,
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      jsonSchemaExamples: [1377396000],
    }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  page_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
      jsonSchemaExamples: [3],
    }),
  ),
}).annotate({
  description: "Basic details about the design, such as the design's ID, title, and URL.",
})

export type DesignSummary = Schema.Schema.Type<typeof DesignSummarySchema>

export const AutofillTrialInformationSchema = Schema.Struct({
  uses_remaining: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The number of uses remaining in the free trial.',
    jsonSchemaExamples: [0],
  }),
  upgrade_url: Schema.String.annotate({
    description:
      'The URL for a user to upgrade their Canva account to a plan with autofill access.',
    jsonSchemaExamples: ['https://www.canva.com/pro/'],
  }),
}).annotate({
  description:
    "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for users on a Canva plan that doesn't include autofill access. These\nusers have a limited number of autofill uses. Once the trial is exhausted, users must\nupgrade their Canva plan (such as to Canva Pro, Canva Teams, or Canva Enterprise) to\ncontinue using the Autofill API.",
})

export type AutofillTrialInformation = Schema.Schema.Type<typeof AutofillTrialInformationSchema>

export const CreateDesignAutofillJobResultSchema = Schema.Struct({
  type: Schema.Literal('create_design'),
  design: DesignSummarySchema,
  trial_information: Schema.optionalKey(AutofillTrialInformationSchema),
}).annotate({
  description: "A new autofilled design has been created and saved to the user's root folder.",
})

export type CreateDesignAutofillJobResult = Schema.Schema.Type<
  typeof CreateDesignAutofillJobResultSchema
>

export const UpdateDesignAutofillJobResultSchema = Schema.Struct({
  type: Schema.Literal('update_design'),
  design: DesignSummarySchema,
}).annotate({ description: 'The existing design has been autofilled in place.' })

export type UpdateDesignAutofillJobResult = Schema.Schema.Type<
  typeof UpdateDesignAutofillJobResultSchema
>

export const DesignAutofillJobResultSchema = Schema.Union([
  (() => {
    const M0 = CreateDesignAutofillJobResultSchema
    const M1 = Schema.Struct({ type: Schema.Literal('create_design') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateDesignAutofillJobResultSchema
    const M1 = Schema.Struct({ type: Schema.Literal('update_design') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description: 'Result of the design autofill job. Only present if job status is `success`.',
})

export type DesignAutofillJobResult = Schema.Schema.Type<typeof DesignAutofillJobResultSchema>

export const AutofillErrorCodeSchema = Schema.Literals([
  'autofill_error',
  'thumbnail_generation_error',
  'create_design_error',
  'design_approval_error',
  'trial_quota_exceeded',
  'design_update_error',
])

export type AutofillErrorCode = Schema.Schema.Type<typeof AutofillErrorCodeSchema>

export const AutofillErrorSchema = Schema.Struct({
  code: AutofillErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({
  description: 'If the autofill job fails, this object provides details about the error.',
})

export type AutofillError = Schema.Schema.Type<typeof AutofillErrorSchema>

export const DesignAutofillJobSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'ID of the asynchronous job that is creating the design using the provided data.',
    jsonSchemaExamples: ['450a76e7-f96f-43ae-9c37-0e1ce492ac72'],
  }),
  status: DesignAutofillStatusSchema,
  result: Schema.optionalKey(DesignAutofillJobResultSchema),
  error: Schema.optionalKey(AutofillErrorSchema),
}).annotate({ description: 'Details about the autofill job.' })

export type DesignAutofillJob = Schema.Schema.Type<typeof DesignAutofillJobSchema>

export const CreateDesignAutofillJobResponseSchema = Schema.Struct({ job: DesignAutofillJobSchema })

export type CreateDesignAutofillJobResponse = Schema.Schema.Type<
  typeof CreateDesignAutofillJobResponseSchema
>

export const DatasetSchema = Schema.Record(Schema.String, DatasetValueSchema).annotate({
  description: 'Data object containing the data fields and values to autofill.',
  jsonSchemaExamples: [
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

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const GetDesignAutofillJobResponseSchema = Schema.Struct({ job: DesignAutofillJobSchema })

export type GetDesignAutofillJobResponse = Schema.Schema.Type<
  typeof GetDesignAutofillJobResponseSchema
>

export const DatasetFilterSchema = Schema.Literals(['any', 'non_empty']).pipe(
  Schema.withDecodingDefault(Effect.succeed('any')),
)

export type DatasetFilter = Schema.Schema.Type<typeof DatasetFilterSchema>

export const BrandTemplateSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The brand template ID.',
    jsonSchemaExamples: ['DEMzWSwy3BI'],
  }),
  title: Schema.String.annotate({
    description: 'The brand template title, as shown in the Canva UI.',
    jsonSchemaExamples: ['Advertisement Template'],
  }),
  view_url: Schema.String.annotate({
    description: 'A URL Canva users can visit to view the brand template.',
    jsonSchemaExamples: ['https://www.canva.com/design/DAE35hE8FA4/view'],
  }),
  create_url: Schema.String.annotate({
    description: 'A URL Canva users can visit to create a new design from the template.',
    jsonSchemaExamples: ['https://www.canva.com/design/DAE35hE8FA4/remix'],
  }),
  thumbnail: Schema.optionalKey(ThumbnailSchema),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1704110400],
    }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1719835200],
    }),
}).annotate({ description: 'An object representing a brand template with associated metadata.' })

export type BrandTemplate = Schema.Schema.Type<typeof BrandTemplateSchema>

export const ListBrandTemplatesResponseSchema = Schema.Struct({
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, the user has access to more\nbrand templates you can list. You can use this token as a query parameter and retrieve\nmore templates from the list, for example\n`/v1/brand-templates?continuation={continuation}`.\nTo retrieve all the brand templates available to the user, you might need to make\nmultiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
  items: Schema.Array(BrandTemplateSchema).annotate({
    description: 'The list of brand templates.',
  }),
})

export type ListBrandTemplatesResponse = Schema.Schema.Type<typeof ListBrandTemplatesResponseSchema>

export const GetBrandTemplateResponseSchema = Schema.Struct({
  brand_template: BrandTemplateSchema,
}).annotate({ description: 'Successful response from a `getBrandTemplate` request.' })

export type GetBrandTemplateResponse = Schema.Schema.Type<typeof GetBrandTemplateResponseSchema>

export const BrandTemplateSummarySchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The brand template ID.',
    jsonSchemaExamples: ['DEMzWSwy3BI'],
  }),
  title: Schema.String.annotate({
    description: 'The brand template title, as shown in the Canva UI.',
    jsonSchemaExamples: ['Advertisement Template'],
  }),
  view_url: Schema.String.annotate({
    description: 'A URL Canva users can visit to view the brand template.',
    jsonSchemaExamples: ['https://www.canva.com/design/DAE35hE8FA4/view'],
  }),
  create_url: Schema.String.annotate({
    description: 'A URL Canva users can visit to create a new design from the template.',
    jsonSchemaExamples: ['https://www.canva.com/design/DAE35hE8FA4/remix'],
  }),
  thumbnail: Schema.optionalKey(ThumbnailSchema),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1704110400],
    }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1719835200],
    }),
}).annotate({ description: 'An object representing a brand template with associated metadata.' })

export type BrandTemplateSummary = Schema.Schema.Type<typeof BrandTemplateSummarySchema>

export const ImageDataFieldSchema = Schema.Struct({ type: Schema.Literal('image') }).annotate({
  description:
    'An image data field. You can autofill it with an image by providing its `asset_id`.\n\nYou can also autofill it with a video asset.',
})

export type ImageDataField = Schema.Schema.Type<typeof ImageDataFieldSchema>

export const TextDataFieldSchema = Schema.Struct({ type: Schema.Literal('text') }).annotate({
  description: 'A text data field. You can autofill it with a text value.',
})

export type TextDataField = Schema.Schema.Type<typeof TextDataFieldSchema>

export const ChartDataFieldSchema = Schema.Struct({ type: Schema.Literal('chart') }).annotate({
  description: 'A chart data field. You can autofill it with tabular data.',
})

export type ChartDataField = Schema.Schema.Type<typeof ChartDataFieldSchema>

export const SheetDataFieldSchema = Schema.Struct({ type: Schema.Literal('sheet') }).annotate({
  description: 'A sheet data field. You can autofill it with tabular sheet data.',
})

export type SheetDataField = Schema.Schema.Type<typeof SheetDataFieldSchema>

export const DataFieldSchema = Schema.Union([
  (() => {
    const M0 = ImageDataFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('image') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = TextDataFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('text') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ChartDataFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('chart') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SheetDataFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sheet') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'A named data field that can be autofilled.' })

export type DataField = Schema.Schema.Type<typeof DataFieldSchema>

export const GetBrandTemplateDatasetResponseSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    Schema.Record(Schema.String, DataFieldSchema).annotate({
      description:
        'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
      jsonSchemaExamples: [
        {
          cute_pet_image_of_the_day: { type: 'image' },
          cute_pet_witty_pet_says: { type: 'text' },
          cute_pet_sales_chart: { type: 'chart' },
        },
      ],
    }),
  ),
}).annotate({ description: 'Successful response from a `getBrandTemplateDataset` request.' })

export type GetBrandTemplateDatasetResponse = Schema.Schema.Type<
  typeof GetBrandTemplateDatasetResponseSchema
>

export const PublishBrandTemplateRequestSchema = Schema.Struct({
  design_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description:
      'The ID of the design to publish as a brand template. If this design is a draft of an existing brand template, that template will be updated. Otherwise, a new brand template is created.',
    jsonSchemaExamples: ['DABCdesign123'],
  }),
}).annotate({ description: 'Request body for publishing a design as a brand template' })

export type PublishBrandTemplateRequest = Schema.Schema.Type<
  typeof PublishBrandTemplateRequestSchema
>

export const PublishBrandTemplateResponseSchema = Schema.Struct({
  brand_template: BrandTemplateSchema,
}).annotate({
  description:
    'Response from a successful publishBrandTemplate request. Contains the published brand template with all its metadata. Note that the `thumbnail` field might be `null` initially as thumbnails are generated asynchronously.',
})

export type PublishBrandTemplateResponse = Schema.Schema.Type<
  typeof PublishBrandTemplateResponseSchema
>

export const CapabilitySchema = Schema.Literals([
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
]).annotate({
  description:
    'Some APIs are annotated with required capabilities. These endpoints require the user to\npossess the required capabilities in order to be called successfully.',
})

export type Capability = Schema.Schema.Type<typeof CapabilitySchema>

export const DesignCommentObjectInputSchema = Schema.Struct({
  type: Schema.Literal('design'),
  design_id: Schema.String.annotate({
    description: 'The ID of the design you want to attach this comment to.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
}).annotate({ description: 'If the comment is attached to a Canva Design.' })

export type DesignCommentObjectInput = Schema.Schema.Type<typeof DesignCommentObjectInputSchema>

export const CommentObjectInputSchema = Schema.Union([
  (() => {
    const M0 = DesignCommentObjectInputSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    'An object containing identifying information for the design or other object you want to\nattach the comment to.',
  jsonSchemaExamples: [{ design_id: 'DAFVztcvd9z', type: 'design' }],
})

export type CommentObjectInput = Schema.Schema.Type<typeof CommentObjectInputSchema>

export const CreateCommentRequestSchema = Schema.Struct({
  attached_to: CommentObjectInputSchema,
  message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      'The comment message. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
    jsonSchemaExamples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
  }),
  assignee_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
      jsonSchemaExamples: ['oUnPjZ2k2yuhftbWF7873o'],
    }),
  ),
})

export type CreateCommentRequest = Schema.Schema.Type<typeof CreateCommentRequestSchema>

export const CreateReplyV2RequestSchema = Schema.Struct({
  message_plaintext: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      'The comment message of the reply in plaintext. This is the reply comment shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`.',
    jsonSchemaExamples: ['Thanks!'],
  }),
})

export type CreateReplyV2Request = Schema.Schema.Type<typeof CreateReplyV2RequestSchema>

export const DesignCommentObjectSchema = Schema.Struct({
  type: Schema.Literal('design'),
  design_id: Schema.String.annotate({
    description: 'The ID of the design this comment is attached to.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
}).annotate({
  description: 'If the comment is attached to a Canva Design.',
  jsonSchemaDeprecated: true,
})

export type DesignCommentObject = Schema.Schema.Type<typeof DesignCommentObjectSchema>

export const CommentObjectSchema = Schema.Union([
  (() => {
    const M0 = DesignCommentObjectSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    'Identifying information about the object (such as a design) that the comment is attached to.',
  jsonSchemaExamples: [{ design_id: 'DAFVztcvd9z', type: 'design' }],
  jsonSchemaDeprecated: true,
})

export type CommentObject = Schema.Schema.Type<typeof CommentObjectSchema>

export const UserSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the user.',
    jsonSchemaExamples: ['uKakKUfI03Fg8k2gZ6OkT'],
  }),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user as shown in the Canva UI.',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
}).annotate({ description: 'Metadata for the user, consisting of the User ID and display name.' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const ParentCommentSchema = Schema.Struct({
  type: Schema.Literal('parent'),
  id: Schema.String.annotate({
    description:
      'The ID of the comment.\n\nYou can use this ID to create replies to the comment using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
    jsonSchemaExamples: ['KeAbiEAjZEj'],
  }),
  attached_to: Schema.optionalKey(CommentObjectSchema),
  message: Schema.String.annotate({
    description:
      'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
    jsonSchemaExamples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
  }),
  author: UserSchema,
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        jsonSchemaExamples: [1692928800],
      }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        jsonSchemaExamples: [1692928900],
      }),
  ),
  mentions: Schema.Record(Schema.String, TeamUserSchema).annotate({
    description: 'The Canva users mentioned in the comment.',
    jsonSchemaExamples: [
      {
        'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
          user_id: 'oUnPjZ2k2yuhftbWF7873o',
          team_id: 'oBpVhLW22VrqtwKgaayRbP',
          display_name: 'John Doe',
        },
      },
    ],
    jsonSchemaDeprecated: true,
  }),
  assignee: Schema.optionalKey(UserSchema),
  resolver: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'Data about the comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
  jsonSchemaDeprecated: true,
})

export type ParentComment = Schema.Schema.Type<typeof ParentCommentSchema>

export const CreateCommentResponseSchema = Schema.Struct({ comment: ParentCommentSchema })

export type CreateCommentResponse = Schema.Schema.Type<typeof CreateCommentResponseSchema>

export const CommentContentSchema = Schema.Struct({
  plaintext: Schema.String.annotate({
    description:
      'The content in plaintext.\nAny user mention tags are shown in the format `[user_id:team_id]`.',
    jsonSchemaExamples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
  }),
  markdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content in markdown.\nAny user mention tags are shown in the format `[user_id:team_id]`',
      jsonSchemaExamples: ['*_Great work_* [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
    }),
  ),
}).annotate({ description: 'The content of a comment thread or reply.' })

export type CommentContent = Schema.Schema.Type<typeof CommentContentSchema>

export const UserMentionSchema = Schema.Struct({
  tag: Schema.String.annotate({
    description:
      "The mention tag for the user mentioned in the comment thread or reply content. This has the format of the user's user ID and team ID separated by a colon (`user_id:team_id`).",
    jsonSchemaExamples: ['oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP'],
  }),
  user: TeamUserSchema,
}).annotate({
  description:
    "Information about the user mentioned in a comment thread or reply. Each user mention is keyed using the user's user ID and team ID separated by a colon (`user_id:team_id`).",
})

export type UserMention = Schema.Schema.Type<typeof UserMentionSchema>

export const CommentThreadTypeSchema = Schema.Struct({
  type: Schema.Literal('comment'),
  content: CommentContentSchema,
  mentions: Schema.Record(Schema.String, UserMentionSchema).annotate({
    description: 'The Canva users mentioned in the comment thread or reply.',
    jsonSchemaExamples: [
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
  assignee: Schema.optionalKey(UserSchema),
  resolver: Schema.optionalKey(UserSchema),
}).annotate({ description: 'A comment thread.' })

export type CommentThreadType = Schema.Schema.Type<typeof CommentThreadTypeSchema>

export const AddSuggestedEditSchema = Schema.Struct({
  type: Schema.Literal('add'),
  text: Schema.String.annotate({ jsonSchemaExamples: ['fantastic'] }),
}).annotate({ description: 'A suggestion to add some text.' })

export type AddSuggestedEdit = Schema.Schema.Type<typeof AddSuggestedEditSchema>

export const DeleteSuggestedEditSchema = Schema.Struct({
  type: Schema.Literal('delete'),
  text: Schema.String.annotate({ jsonSchemaExamples: ['just'] }),
}).annotate({ description: 'A suggestion to delete some text.' })

export type DeleteSuggestedEdit = Schema.Schema.Type<typeof DeleteSuggestedEditSchema>

export const SuggestionFormatSchema = Schema.Literals([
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
]).annotate({ description: 'The suggested format change.', jsonSchemaExamples: ['font_style'] })

export type SuggestionFormat = Schema.Schema.Type<typeof SuggestionFormatSchema>

export const FormatSuggestedEditSchema = Schema.Struct({
  type: Schema.Literal('format'),
  format: SuggestionFormatSchema,
}).annotate({ description: 'A suggestion to format some text.' })

export type FormatSuggestedEdit = Schema.Schema.Type<typeof FormatSuggestedEditSchema>

export const SuggestedEditSchema = Schema.Union([
  (() => {
    const M0 = AddSuggestedEditSchema
    const M1 = Schema.Struct({ type: Schema.Literal('add') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DeleteSuggestedEditSchema
    const M1 = Schema.Struct({ type: Schema.Literal('delete') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = FormatSuggestedEditSchema
    const M1 = Schema.Struct({ type: Schema.Literal('format') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description: 'The type of the suggested edit, along with additional type-specific properties.',
})

export type SuggestedEdit = Schema.Schema.Type<typeof SuggestedEditSchema>

export const SuggestionStatusSchema = Schema.Literals(['open', 'accepted', 'rejected']).annotate({
  description: 'The current status of the suggestion.',
})

export type SuggestionStatus = Schema.Schema.Type<typeof SuggestionStatusSchema>

export const SuggestionThreadTypeSchema = Schema.Struct({
  type: Schema.Literal('suggestion'),
  suggested_edits: Schema.Array(SuggestedEditSchema).check(Schema.isMinLength(1)),
  status: SuggestionStatusSchema,
}).annotate({ description: 'A suggestion thread.' })

export type SuggestionThreadType = Schema.Schema.Type<typeof SuggestionThreadTypeSchema>

export const ThreadTypeSchema = Schema.Union([
  (() => {
    const M0 = CommentThreadTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('comment') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SuggestionThreadTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('suggestion') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description: 'The type of the discussion thread, along with additional type-specific properties.',
})

export type ThreadType = Schema.Schema.Type<typeof ThreadTypeSchema>

export const ThreadSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The ID of the thread.\n\nYou can use this ID to create replies to the thread using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
    jsonSchemaExamples: ['KeAbiEAjZEj'],
  }),
  design_id: Schema.String.annotate({
    description: 'The ID of the design that the discussion thread is on.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  thread_type: ThreadTypeSchema,
  author: Schema.optionalKey(UserSchema),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the thread was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the thread was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1692928900],
    }),
}).annotate({
  description:
    'A discussion thread on a design.\n\nThe `type` of the thread can be found in the `thread_type` object, along with additional type-specific properties.\nThe `author` of the thread might be missing if that user account no longer exists.',
})

export type Thread = Schema.Schema.Type<typeof ThreadSchema>

export const CreateThreadResponseSchema = Schema.Struct({ thread: ThreadSchema })

export type CreateThreadResponse = Schema.Schema.Type<typeof CreateThreadResponseSchema>

export const CreateThreadRequestSchema = Schema.Struct({
  message_plaintext: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      'The comment message in plaintext. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
    jsonSchemaExamples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
  }),
  assignee_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
      jsonSchemaExamples: ['oUnPjZ2k2yuhftbWF7873o'],
    }),
  ),
})

export type CreateThreadRequest = Schema.Schema.Type<typeof CreateThreadRequestSchema>

export const ReplySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the reply.',
    jsonSchemaExamples: ['KeAZEAjijEb'],
  }),
  design_id: Schema.String.annotate({
    description: 'The ID of the design that the thread for this reply is attached to.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  thread_id: Schema.String.annotate({
    description: 'The ID of the thread this reply is in.',
    jsonSchemaExamples: ['KeAbiEAjZEj'],
  }),
  author: Schema.optionalKey(UserSchema),
  content: CommentContentSchema,
  mentions: Schema.Record(Schema.String, UserMentionSchema).annotate({
    description: 'The Canva users mentioned in the comment thread or reply.',
    jsonSchemaExamples: [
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
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1692929800],
    }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1692929900],
    }),
}).annotate({
  description:
    'A reply to a thread.\n\nThe `author` of the reply might be missing if that user account no longer exists.',
})

export type Reply = Schema.Schema.Type<typeof ReplySchema>

export const CreateReplyV2ResponseSchema = Schema.Struct({ reply: ReplySchema })

export type CreateReplyV2Response = Schema.Schema.Type<typeof CreateReplyV2ResponseSchema>

export const ReplyCommentSchema = Schema.Struct({
  type: Schema.Literal('reply'),
  id: Schema.String.annotate({
    description: 'The ID of the comment.',
    jsonSchemaExamples: ['KeAZEAjijEb'],
  }),
  attached_to: Schema.optionalKey(CommentObjectSchema),
  message: Schema.String.annotate({
    description:
      'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
    jsonSchemaExamples: ['Thanks!'],
  }),
  author: UserSchema,
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        jsonSchemaExamples: [1692929800],
      }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        jsonSchemaExamples: [1692929900],
      }),
  ),
  mentions: Schema.Record(Schema.String, TeamUserSchema).annotate({
    description: 'The Canva users mentioned in the comment.',
    jsonSchemaExamples: [
      {
        'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
          user_id: 'oUnPjZ2k2yuhftbWF7873o',
          team_id: 'oBpVhLW22VrqtwKgaayRbP',
          display_name: 'John Doe',
        },
      },
    ],
    jsonSchemaDeprecated: true,
  }),
  thread_id: Schema.String.annotate({
    description:
      'The ID of the comment thread this reply is in. This ID is the same as the `id` of the\nparent comment.',
    jsonSchemaExamples: ['KeAbiEAjZEj'],
  }),
}).annotate({
  description:
    'Data about the reply comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
  jsonSchemaDeprecated: true,
})

export type ReplyComment = Schema.Schema.Type<typeof ReplyCommentSchema>

export const CommentSchema = Schema.Union([
  (() => {
    const M0 = ParentCommentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('parent') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ReplyCommentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('reply') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    'The comment object, which contains metadata about the comment.\nDeprecated in favor of the new `thread` object.',
  jsonSchemaDeprecated: true,
})

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const GetThreadResponseSchema = Schema.Struct({
  comment: Schema.optionalKey(CommentSchema),
  thread: Schema.optionalKey(ThreadSchema),
}).annotate({
  description:
    'Successful response from a `getThread` request.\n\nThe `comment` property is deprecated.\nFor details of a comment thread, please use the `thread` property.',
})

export type GetThreadResponse = Schema.Schema.Type<typeof GetThreadResponseSchema>

export const GetReplyResponseSchema = Schema.Struct({ reply: ReplySchema }).annotate({
  description: 'Successful response from a `getReply` request.',
})

export type GetReplyResponse = Schema.Schema.Type<typeof GetReplyResponseSchema>

export const CommentEventTypeEnumSchema = Schema.Literals([
  'comment',
  'reply',
  'mention',
  'assign',
  'resolve',
]).annotate({ description: 'The type of comment event.', jsonSchemaDeprecated: true })

export type CommentEventTypeEnum = Schema.Schema.Type<typeof CommentEventTypeEnumSchema>

export const CommentEventDeprecatedSchema = Schema.Struct({
  type: CommentEventTypeEnumSchema,
  data: CommentSchema,
}).annotate({
  description:
    'Basic details about the comment.\n\nThe `comment` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
  jsonSchemaDeprecated: true,
})

export type CommentEventDeprecated = Schema.Schema.Type<typeof CommentEventDeprecatedSchema>

export const MentionsSchema = Schema.Record(Schema.String, TeamUserSchema).annotate({
  description: 'The Canva users mentioned in the comment.',
  jsonSchemaExamples: [
    {
      'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
        user_id: 'oUnPjZ2k2yuhftbWF7873o',
        team_id: 'oBpVhLW22VrqtwKgaayRbP',
        display_name: 'John Doe',
      },
    },
  ],
  jsonSchemaDeprecated: true,
})

export type Mentions = Schema.Schema.Type<typeof MentionsSchema>

export const NewCommentEventSchema = Schema.Struct({
  type: Schema.Literal('new'),
  comment_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the comment thread.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  comment: ThreadSchema,
}).annotate({ description: 'Event type for a new comment thread.' })

export type NewCommentEvent = Schema.Schema.Type<typeof NewCommentEventSchema>

export const AssignedCommentEventSchema = Schema.Struct({
  type: Schema.Literal('assigned'),
  comment_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the comment thread.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  comment: ThreadSchema,
}).annotate({ description: 'Event type for a comment thread that has been assigned.' })

export type AssignedCommentEvent = Schema.Schema.Type<typeof AssignedCommentEventSchema>

export const ResolvedCommentEventSchema = Schema.Struct({
  type: Schema.Literal('resolved'),
  comment_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the comment thread.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  comment: ThreadSchema,
}).annotate({ description: 'Event type for a comment thread that has been resolved.' })

export type ResolvedCommentEvent = Schema.Schema.Type<typeof ResolvedCommentEventSchema>

export const ReplyCommentEventSchema = Schema.Struct({
  type: Schema.Literal('reply'),
  reply_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the comment reply.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  reply: ReplySchema,
}).annotate({ description: 'Event type for a reply to a comment thread.' })

export type ReplyCommentEvent = Schema.Schema.Type<typeof ReplyCommentEventSchema>

export const ThreadMentionEventContentSchema = Schema.Struct({
  type: Schema.Literal('thread'),
  comment_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the comment thread.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  comment: ThreadSchema,
}).annotate({ description: 'Content for a mention in a comment thread.' })

export type ThreadMentionEventContent = Schema.Schema.Type<typeof ThreadMentionEventContentSchema>

export const ReplyMentionEventContentSchema = Schema.Struct({
  type: Schema.Literal('reply'),
  reply_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the comment reply.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  reply: ReplySchema,
}).annotate({ description: 'Content for a mention in a comment reply.' })

export type ReplyMentionEventContent = Schema.Schema.Type<typeof ReplyMentionEventContentSchema>

export const MentionEventContentSchema = Schema.Union([
  (() => {
    const M0 = ThreadMentionEventContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('thread') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ReplyMentionEventContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('reply') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description: 'The type of mention event content, along with additional type-specific properties.',
})

export type MentionEventContent = Schema.Schema.Type<typeof MentionEventContentSchema>

export const MentionCommentEventSchema = Schema.Struct({
  type: Schema.Literal('mention'),
  content: MentionEventContentSchema,
}).annotate({ description: 'Event type for a mention in a comment thread or reply.' })

export type MentionCommentEvent = Schema.Schema.Type<typeof MentionCommentEventSchema>

export const CommentEventSchema = Schema.Union([
  (() => {
    const M0 = NewCommentEventSchema
    const M1 = Schema.Struct({ type: Schema.Literal('new') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AssignedCommentEventSchema
    const M1 = Schema.Struct({ type: Schema.Literal('assigned') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ResolvedCommentEventSchema
    const M1 = Schema.Struct({ type: Schema.Literal('resolved') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ReplyCommentEventSchema
    const M1 = Schema.Struct({ type: Schema.Literal('reply') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = MentionCommentEventSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mention') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description: 'The type of comment event, including additional type-specific properties.',
})

export type CommentEvent = Schema.Schema.Type<typeof CommentEventSchema>

export const ListRepliesResponseSchema = Schema.Struct({
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, the list contains more items\nyou can list. You can use this token as a query parameter and retrieve more items\nfrom the list, for example `?continuation={continuation}`.\n\nTo retrieve all items, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
  items: Schema.Array(ReplySchema),
}).annotate({ description: 'Successful response from a `listReplies` request.' })

export type ListRepliesResponse = Schema.Schema.Type<typeof ListRepliesResponseSchema>

export const NewSuggestionEventTypeSchema = Schema.Struct({
  type: Schema.Literal('new'),
  suggestion_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the suggestion.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  suggestion: ThreadSchema,
}).annotate({ description: 'Event type for a new suggestion.' })

export type NewSuggestionEventType = Schema.Schema.Type<typeof NewSuggestionEventTypeSchema>

export const AcceptedSuggestionEventTypeSchema = Schema.Struct({
  type: Schema.Literal('accepted'),
  suggestion_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the suggestion.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  suggestion: ThreadSchema,
}).annotate({ description: 'Event type for a suggestion that has been accepted.' })

export type AcceptedSuggestionEventType = Schema.Schema.Type<
  typeof AcceptedSuggestionEventTypeSchema
>

export const RejectedSuggestionEventTypeSchema = Schema.Struct({
  type: Schema.Literal('rejected'),
  suggestion_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the suggestion.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  suggestion: ThreadSchema,
}).annotate({ description: 'Event type for a suggestion that has been rejected.' })

export type RejectedSuggestionEventType = Schema.Schema.Type<
  typeof RejectedSuggestionEventTypeSchema
>

export const ReplySuggestionEventTypeSchema = Schema.Struct({
  type: Schema.Literal('reply'),
  reply_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the suggestion reply.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  reply: ReplySchema,
}).annotate({ description: 'Event type for a reply to a suggestion.' })

export type ReplySuggestionEventType = Schema.Schema.Type<typeof ReplySuggestionEventTypeSchema>

export const MentionSuggestionEventTypeSchema = Schema.Struct({
  type: Schema.Literal('mention'),
  reply_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the suggestion reply.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  reply: ReplySchema,
}).annotate({ description: 'Event type for a mention in a reply to a suggestion.' })

export type MentionSuggestionEventType = Schema.Schema.Type<typeof MentionSuggestionEventTypeSchema>

export const SuggestionEventTypeSchema = Schema.Union([
  (() => {
    const M0 = NewSuggestionEventTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('new') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AcceptedSuggestionEventTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('accepted') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RejectedSuggestionEventTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('rejected') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ReplySuggestionEventTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('reply') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = MentionSuggestionEventTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mention') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description: 'The type of suggestion event, along with additional type-specific properties.',
})

export type SuggestionEventType = Schema.Schema.Type<typeof SuggestionEventTypeSchema>

export const UserMentionsSchema = Schema.Record(Schema.String, UserMentionSchema).annotate({
  description: 'The Canva users mentioned in the comment thread or reply.',
  jsonSchemaExamples: [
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

export type UserMentions = Schema.Schema.Type<typeof UserMentionsSchema>

export const EdDsaJwkSchema = Schema.Struct({
  kid: Schema.String.annotate({
    description:
      'The `kid` (key ID) is a unique identifier for a public key. When the keys used\nto sign webhooks are rotated, you can use this ID to select the correct key\nwithin a JWK Set during the key rollover. The `kid` value is case-sensitive.',
  }),
  kty: Schema.String.annotate({
    description:
      'The `kty` (key type) identifies the cryptographic algorithm family used with\nthe key, such as "RSA" or "EC". Only Octet Key Pairs\n(`OKPs`) are supported.\nThe `kty` value is case-sensitive. For more information on the `kty` property\nand OKPs, see [RFC-8037 — "kty" (Key Type)\nParameter](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
  }),
  crv: Schema.String.annotate({
    description:
      'The `crv` (curve) property identifies the curve used for elliptical curve\nencryptions. Only "Ed25519" is supported. For more information on the `crv`\nproperty, see [RFC-8037 — Key Type\n"OKP"](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
  }),
  x: Schema.String.annotate({
    description:
      'The `x` property is the public key of an elliptical curve encryption. The key\nis Base64urlUInt-encoded. For more information on the `x` property, see\n[RFC-8037 — "x" (X Coordinate)\nParameter](https://www.rfc-editor.org/rfc/rfc8037#section-2).',
  }),
}).annotate({
  description:
    'A JSON Web Key Set (JWKS) using the Edwards-curve Digital Signature Algorithm (EdDSA), as\ndescribed in [RFC-8037](https://www.rfc-editor.org/rfc/rfc8037.html#appendix-A).',
})

export type EdDsaJwk = Schema.Schema.Type<typeof EdDsaJwkSchema>

export const GetSigningPublicKeysResponseSchema = Schema.Struct({
  keys: Schema.Array(EdDsaJwkSchema).annotate({
    description:
      'A Json Web Key Set (JWKS) with public keys used for signing webhooks. You can use this JWKS\nto verify that a webhook was sent from Canva.',
    jsonSchemaExamples: [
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

export type GetSigningPublicKeysResponse = Schema.Schema.Type<
  typeof GetSigningPublicKeysResponseSchema
>

export const SortByTypeSchema = Schema.Literals([
  'relevance',
  'modified_descending',
  'modified_ascending',
  'title_descending',
  'title_ascending',
]).pipe(Schema.withDecodingDefault(Effect.succeed('relevance')))

export type SortByType = Schema.Schema.Type<typeof SortByTypeSchema>

export const OwnershipTypeSchema = Schema.Literals(['any', 'owned', 'shared']).pipe(
  Schema.withDecodingDefault(Effect.succeed('any')),
)

export type OwnershipType = Schema.Schema.Type<typeof OwnershipTypeSchema>

export const DesignTypeOutputNameSchema = Schema.Literals([
  'doc',
  'email',
  'presentation',
  'sheet',
  'whiteboard',
  'custom',
  'unknown',
]).annotate({
  description:
    "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
  jsonSchemaExamples: ['presentation'],
})

export type DesignTypeOutputName = Schema.Schema.Type<typeof DesignTypeOutputNameSchema>

export const DesignSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The design ID.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The design title.',
      jsonSchemaExamples: ['My summer holiday'],
    }),
  ),
  owner: TeamUserSummarySchema,
  thumbnail: Schema.optionalKey(ThumbnailSchema),
  urls: DesignLinksSchema,
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      jsonSchemaExamples: [1377396000],
    }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  page_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
      jsonSchemaExamples: [5],
    }),
  ),
  design_types: Schema.Array(DesignTypeOutputNameSchema).annotate({
    description:
      "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
    jsonSchemaExamples: [['presentation']],
  }),
}).annotate({ description: 'The design object, which contains metadata about the design.' })

export type Design = Schema.Schema.Type<typeof DesignSchema>

export const GetListDesignResponseSchema = Schema.Struct({
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A continuation token.\nIf the success response contains a continuation token, the list contains more designs\nyou can list. You can use this token as a query parameter and retrieve more\ndesigns from the list, for example\n`/v1/designs?continuation={continuation}`.\n\nTo retrieve all of a user's designs, you might need to make multiple requests.",
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
  items: Schema.Array(DesignSchema).annotate({ description: 'The list of designs.' }),
})

export type GetListDesignResponse = Schema.Schema.Type<typeof GetListDesignResponseSchema>

export const PresetDesignTypeNameSchema = Schema.Literals([
  'doc',
  'email',
  'presentation',
  'whiteboard',
]).annotate({ description: 'The name of the design type.' })

export type PresetDesignTypeName = Schema.Schema.Type<typeof PresetDesignTypeNameSchema>

export const PresetDesignTypeInputSchema = Schema.Struct({
  type: Schema.Literal('preset'),
  name: PresetDesignTypeNameSchema,
}).annotate({ description: 'Provide the common design type.' })

export type PresetDesignTypeInput = Schema.Schema.Type<typeof PresetDesignTypeInputSchema>

export const CustomDesignTypeInputSchema = Schema.Struct({
  type: Schema.Literal('custom'),
  width: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(40),
    Schema.isLessThanOrEqualTo(8000),
  ).annotate({ description: 'The width of the design, in pixels.', jsonSchemaExamples: [320] }),
  height: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(40),
    Schema.isLessThanOrEqualTo(8000),
  ).annotate({ description: 'The height of the design, in pixels.', jsonSchemaExamples: [200] }),
}).annotate({
  description:
    'Provide the width and height to define a custom design type.\n\nEach dimension must be between 40 and 8000 pixels, and the\ntotal area (width × height) must not exceed 25,000,000 pixels\nsquared. For example, a design with a width of 8000 pixels can\nhave a maximum height of 3125 pixels.',
})

export type CustomDesignTypeInput = Schema.Schema.Type<typeof CustomDesignTypeInputSchema>

export const DesignTypeInputSchema = Schema.Union([
  (() => {
    const M0 = PresetDesignTypeInputSchema
    const M1 = Schema.Struct({ type: Schema.Literal('preset') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CustomDesignTypeInputSchema
    const M1 = Schema.Struct({ type: Schema.Literal('custom') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'The desired design type.' })

export type DesignTypeInput = Schema.Schema.Type<typeof DesignTypeInputSchema>

export const DesignTypeCreateDesignRequestSchema = Schema.Struct({
  type: Schema.Literal('type_and_asset').annotate({
    description:
      "For backward compatibility, if `type` isn't specified in the request, the request type will be assumed to be `type_and_asset`.",
  }),
  design_type: Schema.optionalKey(DesignTypeInputSchema),
  asset_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of an asset to insert into the created design. Currently, this only supports image assets.',
      jsonSchemaExamples: ['Msd59349ff'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The name of the design.',
      jsonSchemaExamples: ['My Holiday Presentation'],
    }),
  ),
}).annotate({
  description:
    'Create a design by specifying the design type and/or an asset.\nAt least one of `design_type` or `asset_id` must be defined.',
})

export type DesignTypeCreateDesignRequest = Schema.Schema.Type<
  typeof DesignTypeCreateDesignRequestSchema
>

export const DesignCreateDesignRequestSchema = Schema.Struct({
  type: Schema.Literal('design'),
  design_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the design to copy.',
    jsonSchemaExamples: ['DAFVztcvetc'],
  }),
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)))
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'The pages to copy from the source design. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
      }),
  ),
}).annotate({
  description:
    "<Warning>\n\nCreating a copy of an existing design is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy of an existing design.",
})

export type DesignCreateDesignRequest = Schema.Schema.Type<typeof DesignCreateDesignRequestSchema>

export const BrandTemplateCreateDesignRequestSchema = Schema.Struct({
  type: Schema.Literal('brand_template'),
  brand_template_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the brand template used to create a design copy.',
    jsonSchemaExamples: ['EDMzWSwy3BI'],
  }),
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)))
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'The pages to copy from the brand template. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
      }),
  ),
}).annotate({
  description:
    "<Warning>\n\nCreating a copy from a brand template is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy from a brand template.",
})

export type BrandTemplateCreateDesignRequest = Schema.Schema.Type<
  typeof BrandTemplateCreateDesignRequestSchema
>

export const CreateDesignRequestSchema = Schema.Union([
  (() => {
    const M0 = DesignTypeCreateDesignRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('type_and_asset') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DesignCreateDesignRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = BrandTemplateCreateDesignRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('brand_template') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    "Body parameters for creating a new design. Use the `type` discriminator to choose the creation mode:\n\n- Use `type_and_asset` to create a design by specifying the design type and/or an asset.\n- Use `design` to create a copy of an existing design (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n- Use `brand_template` to create a design from a brand template (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type will be assumed to be `type_and_asset`.",
})

export type CreateDesignRequest = Schema.Schema.Type<typeof CreateDesignRequestSchema>

export const CreateDesignResponseSchema = Schema.Struct({ design: DesignSchema }).annotate({
  description: 'Details about the new design.',
})

export type CreateDesignResponse = Schema.Schema.Type<typeof CreateDesignResponseSchema>

export const PrintPartnerDesignDimensionsUnitsSchema = Schema.Literals(['in', 'cm', 'mm']).annotate(
  { description: 'The units of the dimensions.' },
)

export type PrintPartnerDesignDimensionsUnits = Schema.Schema.Type<
  typeof PrintPartnerDesignDimensionsUnitsSchema
>

export const PrintPartnerDesignDimensionsSchema = Schema.Struct({
  width: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The width of the design.',
    jsonSchemaExamples: [595],
  }),
  height: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The height of the design.',
    jsonSchemaExamples: [1295],
  }),
  units: PrintPartnerDesignDimensionsUnitsSchema,
}).annotate({
  description:
    'Dimensions of the design. Used to match a product type, or to create a custom-size design if\nno product matches.\n\nWhen no matching product is found, the dimensions of each side, converted to pixels, must be\nbetween 40 and 8000, and the total area (width × height) must not exceed 25,000,000 pixels\nsquared.',
})

export type PrintPartnerDesignDimensions = Schema.Schema.Type<
  typeof PrintPartnerDesignDimensionsSchema
>

export const PrintPartnerDimensionsDesignSourceSchema = Schema.Struct({
  type: Schema.Literal('dimensions'),
  dimensions: PrintPartnerDesignDimensionsSchema,
  product_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The product type is used alongside your dimensions to find a matching product in Canva Print's product catalogue, and templates for that product are recommended. If no match is found, only dimensions are used, so templates may include unrelated product types.",
      jsonSchemaExamples: ['tshirt'],
    }),
  ),
}).annotate({
  description:
    'Creates a design that matches your dimensions. Add a product type for more precise template matches.',
})

export type PrintPartnerDimensionsDesignSource = Schema.Schema.Type<
  typeof PrintPartnerDimensionsDesignSourceSchema
>

export const PrintPartnerProductIdDesignSourceSchema = Schema.Struct({
  type: Schema.Literal('partner_product_id'),
  partner_product_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the partner-defined product.',
    jsonSchemaExamples: ['CVAFDC1091'],
  }),
}).annotate({ description: 'Creates a design using an external partner product ID.' })

export type PrintPartnerProductIdDesignSource = Schema.Schema.Type<
  typeof PrintPartnerProductIdDesignSourceSchema
>

export const PrintPartnerDesignSourceSchema = Schema.Union([
  (() => {
    const M0 = PrintPartnerDimensionsDesignSourceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('dimensions') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PrintPartnerProductIdDesignSourceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('partner_product_id') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'The desired source for the design creation.' })

export type PrintPartnerDesignSource = Schema.Schema.Type<typeof PrintPartnerDesignSourceSchema>

export const CreatePrintPartnerDesignRequestSchema = Schema.Struct({
  design_source: PrintPartnerDesignSourceSchema,
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The name of the design.',
      jsonSchemaExamples: ['My Holiday Presentation'],
    }),
  ),
  bleed: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(150000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(3000)))
    .annotate({
      description:
        'Bleed in microns to apply around the design in the editor. Bleed is the area\noutside the trim line used to avoid white edges after cutting. Use 0 for no bleed. If bleed is not\nspecified, a default of 3000 microns is used.',
    }),
  min_pages: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(500),
    ).annotate({
      description:
        'Minimum number of pages the design must have in the editor. The user cannot\nreduce the page count below this value. If both min_pages and max_pages are\nprovided, min_pages must be less than or equal to max_pages.',
    }),
  ),
  max_pages: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(500),
    ).annotate({
      description:
        'Maximum number of pages the design can have in the editor. The user cannot\nadd pages beyond this value. If both min_pages and max_pages are provided,\nmin_pages must be less than or equal to max_pages.',
    }),
  ),
}).annotate({ description: 'Body parameters for creating a new design for a Print Partner.' })

export type CreatePrintPartnerDesignRequest = Schema.Schema.Type<
  typeof CreatePrintPartnerDesignRequestSchema
>

export const CreatePrintPartnerDesignResponseSchema = Schema.Struct({
  design: DesignSchema,
}).annotate({ description: 'Details about the new design.' })

export type CreatePrintPartnerDesignResponse = Schema.Schema.Type<
  typeof CreatePrintPartnerDesignResponseSchema
>

export const GetDesignResponseSchema = Schema.Struct({ design: DesignSchema }).annotate({
  description: 'Successful response from a `getDesign` request.',
})

export type GetDesignResponse = Schema.Schema.Type<typeof GetDesignResponseSchema>

export const GetPrintPartnerDesignResponseSchema = Schema.Struct({ design: DesignSchema }).annotate(
  { description: 'Successful response from a `getPrintPartnerDesign` request.' },
)

export type GetPrintPartnerDesignResponse = Schema.Schema.Type<
  typeof GetPrintPartnerDesignResponseSchema
>

export const PageDimensionsSchema = Schema.Struct({
  width: Schema.Number.annotate({
    description: 'The width of the design page in pixels.',
    jsonSchemaExamples: [595],
  }),
  height: Schema.Number.annotate({
    description: 'The height of the design page in pixels.',
    jsonSchemaExamples: [1295],
  }),
}).annotate({
  description:
    'The dimensions of a design page, if it is bounded. Design pages for non-bounded designs like Whiteboards and Docs will not include this property.',
})

export type PageDimensions = Schema.Schema.Type<typeof PageDimensionsSchema>

export const DesignPageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the page. This ID is unique within the design and can be used to\ncorrelate a page with per-page data from other APIs.\n\nSome designs might not have page IDs, in which case this property is omitted.',
      jsonSchemaExamples: ['PB2NFQ9W78kLDFCK'],
    }),
  ),
  index: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(500),
  ).annotate({
    description:
      'WARNING: This property is deprecated. Use `page_number` instead, which returns an identical value.\n\nThe index of the page in the design. The first page in a design has the index value `1`.',
    jsonSchemaDeprecated: true,
  }),
  page_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(500),
  ).annotate({
    description:
      'The 1-based page number within the design. The first page in a design has the value `1`.',
    jsonSchemaExamples: [1],
  }),
  dimensions: Schema.optionalKey(PageDimensionsSchema),
  thumbnail: Schema.optionalKey(ThumbnailSchema),
  design_type: DesignTypeOutputNameSchema,
}).annotate({
  description: 'Basic details about a page in a design, such as the page number and thumbnail.',
})

export type DesignPage = Schema.Schema.Type<typeof DesignPageSchema>

export const GetDesignPagesResponseSchema = Schema.Struct({
  items: Schema.Array(DesignPageSchema).annotate({ description: 'The list of pages.' }),
}).annotate({ description: 'Successful response from a `getDesignPages` request.' })

export type GetDesignPagesResponse = Schema.Schema.Type<typeof GetDesignPagesResponseSchema>

export const PdfExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as a PDF.' })

export type PdfExportFormatOption = Schema.Schema.Type<typeof PdfExportFormatOptionSchema>

export const JpgExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as a JPEG.' })

export type JpgExportFormatOption = Schema.Schema.Type<typeof JpgExportFormatOptionSchema>

export const PngExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as a PNG.' })

export type PngExportFormatOption = Schema.Schema.Type<typeof PngExportFormatOptionSchema>

export const SvgExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as an SVG.' })

export type SvgExportFormatOption = Schema.Schema.Type<typeof SvgExportFormatOptionSchema>

export const PptxExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as a PPTX.' })

export type PptxExportFormatOption = Schema.Schema.Type<typeof PptxExportFormatOptionSchema>

export const GifExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as a GIF.' })

export type GifExportFormatOption = Schema.Schema.Type<typeof GifExportFormatOptionSchema>

export const Mp4ExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as an MP4.' })

export type Mp4ExportFormatOption = Schema.Schema.Type<typeof Mp4ExportFormatOptionSchema>

export const HtmlBundleExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as an HTML bundle.' })

export type HtmlBundleExportFormatOption = Schema.Schema.Type<
  typeof HtmlBundleExportFormatOptionSchema
>

export const HtmlStandaloneExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as an standalone HTML file.' })

export type HtmlStandaloneExportFormatOption = Schema.Schema.Type<
  typeof HtmlStandaloneExportFormatOptionSchema
>

export const CsvExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as a CSV file.' })

export type CsvExportFormatOption = Schema.Schema.Type<typeof CsvExportFormatOptionSchema>

export const ExportFormatOptionsSchema = Schema.Struct({
  pdf: Schema.optionalKey(PdfExportFormatOptionSchema),
  jpg: Schema.optionalKey(JpgExportFormatOptionSchema),
  png: Schema.optionalKey(PngExportFormatOptionSchema),
  svg: Schema.optionalKey(SvgExportFormatOptionSchema),
  pptx: Schema.optionalKey(PptxExportFormatOptionSchema),
  gif: Schema.optionalKey(GifExportFormatOptionSchema),
  mp4: Schema.optionalKey(Mp4ExportFormatOptionSchema),
  html_bundle: Schema.optionalKey(HtmlBundleExportFormatOptionSchema),
  html_standalone: Schema.optionalKey(HtmlStandaloneExportFormatOptionSchema),
  csv: Schema.optionalKey(CsvExportFormatOptionSchema),
}).annotate({ description: 'The available file formats for exporting the design.' })

export type ExportFormatOptions = Schema.Schema.Type<typeof ExportFormatOptionsSchema>

export const GetDesignExportFormatsResponseSchema = Schema.Struct({
  formats: ExportFormatOptionsSchema,
}).annotate({ description: 'Successful response from a `getDesignExportFormats` request.' })

export type GetDesignExportFormatsResponse = Schema.Schema.Type<
  typeof GetDesignExportFormatsResponseSchema
>

export const PageNumberSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(500),
).annotate({
  description:
    'The 1-based page number within the design. The first page in a design has the value `1`.',
  jsonSchemaExamples: [1],
})

export type PageNumber = Schema.Schema.Type<typeof PageNumberSchema>

export const GetDesignDatasetResponseSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    Schema.Record(Schema.String, DataFieldSchema).annotate({
      description:
        'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
      jsonSchemaExamples: [
        {
          cute_pet_image_of_the_day: { type: 'image' },
          cute_pet_witty_pet_says: { type: 'text' },
          cute_pet_sales_chart: { type: 'chart' },
        },
      ],
    }),
  ),
}).annotate({ description: 'Successful response from a `getDesignDataset` request.' })

export type GetDesignDatasetResponse = Schema.Schema.Type<typeof GetDesignDatasetResponseSchema>

export const DatasetDefinitionSchema = Schema.Record(Schema.String, DataFieldSchema).annotate({
  description:
    'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
  jsonSchemaExamples: [
    {
      cute_pet_image_of_the_day: { type: 'image' },
      cute_pet_witty_pet_says: { type: 'text' },
      cute_pet_sales_chart: { type: 'chart' },
    },
  ],
})

export type DatasetDefinition = Schema.Schema.Type<typeof DatasetDefinitionSchema>

export const DesignGenerationDesignTypeV2Schema = Schema.Literal('preset').annotate({
  description: 'The kind of design type to generate.',
})

export type DesignGenerationDesignTypeV2 = Schema.Schema.Type<
  typeof DesignGenerationDesignTypeV2Schema
>

export const DesignGenerationDesignTypeNameV2Schema = Schema.Literals([
  'doc',
  'presentation',
]).annotate({ description: 'The name of the design type to generate.' })

export type DesignGenerationDesignTypeNameV2 = Schema.Schema.Type<
  typeof DesignGenerationDesignTypeNameV2Schema
>

export const DesignGenerationDesignTypeInputV2Schema = Schema.Struct({
  type: DesignGenerationDesignTypeV2Schema,
  name: DesignGenerationDesignTypeNameV2Schema,
}).annotate({ description: 'The preset Canva design type to generate.' })

export type DesignGenerationDesignTypeInputV2 = Schema.Schema.Type<
  typeof DesignGenerationDesignTypeInputV2Schema
>

export const DesignGenerationOutlineSectionV2Schema = Schema.Struct({
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'The slide title.', jsonSchemaExamples: ['The problem'] }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'A short description of what the slide should cover.',
      jsonSchemaExamples: ['Rooftop solar installations still take more than six weeks to quote.'],
    }),
  ),
  points: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    )
      .check(Schema.isMaxLength(50))
      .annotate({ description: 'Optional individual points the slide should make.' }),
  ),
}).annotate({ description: 'One slide in a presentation outline.' })

export type DesignGenerationOutlineSectionV2 = Schema.Schema.Type<
  typeof DesignGenerationOutlineSectionV2Schema
>

export const DesignGenerationOutlineV2Schema = Schema.Struct({
  sections: Schema.Array(DesignGenerationOutlineSectionV2Schema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100),
  ),
}).annotate({ description: 'The ordered slide structure for a generated presentation.' })

export type DesignGenerationOutlineV2 = Schema.Schema.Type<typeof DesignGenerationOutlineV2Schema>

export const CreateDesignGenerationJobRequestV2Schema = Schema.Struct({
  brief: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 5000, {
      expected: 'a string of at most 5000 characters',
    }),
  ).annotate({
    description:
      'A description of the design to generate, including its subject, purpose,\nrequired wording, tone, and visual direction.',
    jsonSchemaExamples: [
      'A 3-slide pitch deck for a solar-panel startup with an energetic, modern, blue-and-white visual direction.',
    ],
  }),
  design_type: DesignGenerationDesignTypeInputV2Schema.annotate({
    description: 'The preset Canva design type to generate. Supports `doc` and `presentation`.',
  }),
  outline: Schema.optionalKey(
    DesignGenerationOutlineV2Schema.annotate({
      description:
        'The slide structure to follow. This property is supported only when\n`design_type.name` is `presentation`.',
    }),
  ),
}).annotate({
  description: 'The brief, design type, and optional presentation outline for generation.',
})

export type CreateDesignGenerationJobRequestV2 = Schema.Schema.Type<
  typeof CreateDesignGenerationJobRequestV2Schema
>

export const DesignGenerationJobStatusV2Schema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({
  description:
    'The public status of the job. `result` is present only for `success`, and\n`error` is present only for `failed`.',
})

export type DesignGenerationJobStatusV2 = Schema.Schema.Type<
  typeof DesignGenerationJobStatusV2Schema
>

export const DesignGenerationJobResultV2Schema = Schema.Struct({
  design: DesignSummarySchema,
}).annotate({ description: 'Present only when the job status is `success`.' })

export type DesignGenerationJobResultV2 = Schema.Schema.Type<
  typeof DesignGenerationJobResultV2Schema
>

export const DesignGenerationJobErrorCodeV2Schema = Schema.Literals([
  'content_not_allowed',
  'generation_failed',
]).annotate({ description: 'The reason the design generation job failed.' })

export type DesignGenerationJobErrorCodeV2 = Schema.Schema.Type<
  typeof DesignGenerationJobErrorCodeV2Schema
>

export const DesignGenerationJobErrorV2Schema = Schema.Struct({
  code: DesignGenerationJobErrorCodeV2Schema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({ description: 'Details about a failed design generation job.' })

export type DesignGenerationJobErrorV2 = Schema.Schema.Type<typeof DesignGenerationJobErrorV2Schema>

export const DesignGenerationJobV2Schema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The public design generation job ID.',
    jsonSchemaExamples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
  }),
  status: DesignGenerationJobStatusV2Schema,
  result: Schema.optionalKey(DesignGenerationJobResultV2Schema),
  error: Schema.optionalKey(DesignGenerationJobErrorV2Schema),
}).annotate({ description: 'The status and result of a public design generation job.' })

export type DesignGenerationJobV2 = Schema.Schema.Type<typeof DesignGenerationJobV2Schema>

export const CreateDesignGenerationJobResponseV2Schema = Schema.Struct({
  job: DesignGenerationJobV2Schema,
})

export type CreateDesignGenerationJobResponseV2 = Schema.Schema.Type<
  typeof CreateDesignGenerationJobResponseV2Schema
>

export const GetDesignGenerationJobResponseV2Schema = Schema.Struct({
  job: DesignGenerationJobV2Schema,
})

export type GetDesignGenerationJobResponseV2 = Schema.Schema.Type<
  typeof GetDesignGenerationJobResponseV2Schema
>

export const DesignImportMetadataSchema = Schema.Struct({
  title_base64: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The design\'s title, encoded in Base64.\n\nThe maximum length of a design title in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows titles containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Design 😍" Base64 encoded\nis `TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ==`.',
    jsonSchemaExamples: ['TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ=='],
  }),
  mime_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
      jsonSchemaExamples: ['application/pdf'],
    }),
  ),
}).annotate({
  description:
    'Metadata about the design that you include as a header parameter when importing a design.',
})

export type DesignImportMetadata = Schema.Schema.Type<typeof DesignImportMetadataSchema>

export const DesignImportStatusSchema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({
  description: 'The status of the design import job.',
  jsonSchemaExamples: ['success'],
})

export type DesignImportStatus = Schema.Schema.Type<typeof DesignImportStatusSchema>

export const DesignImportJobResultSchema = Schema.Struct({
  designs: Schema.Array(DesignSummarySchema).annotate({
    description:
      'A list of designs imported from the external file. It usually contains one item.\nImports with a large number of pages or assets are split into multiple designs.',
  }),
})

export type DesignImportJobResult = Schema.Schema.Type<typeof DesignImportJobResultSchema>

export const DesignImportErrorCodeSchema = Schema.Literals([
  'design_creation_throttled',
  'design_import_throttled',
  'duplicate_import',
  'internal_error',
  'invalid_file',
  'fetch_failed',
]).annotate({
  description:
    'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
  jsonSchemaExamples: ['design_creation_throttled'],
})

export type DesignImportErrorCode = Schema.Schema.Type<typeof DesignImportErrorCodeSchema>

export const DesignImportErrorSchema = Schema.Struct({
  code: DesignImportErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
    jsonSchemaExamples: [
      "We're sorry, but the file upload quota has exceeded. Please try again later.",
    ],
  }),
}).annotate({
  description: 'If the import job fails, this object provides details about the error.',
})

export type DesignImportError = Schema.Schema.Type<typeof DesignImportErrorSchema>

export const DesignImportJobSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the design import job.',
    jsonSchemaExamples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'],
  }),
  status: DesignImportStatusSchema,
  result: Schema.optionalKey(DesignImportJobResultSchema),
  error: Schema.optionalKey(DesignImportErrorSchema),
}).annotate({ description: 'The status of the design import job.' })

export type DesignImportJob = Schema.Schema.Type<typeof DesignImportJobSchema>

export const CreateDesignImportJobResponseSchema = Schema.Struct({ job: DesignImportJobSchema })

export type CreateDesignImportJobResponse = Schema.Schema.Type<
  typeof CreateDesignImportJobResponseSchema
>

export const GetDesignImportJobResponseSchema = Schema.Struct({ job: DesignImportJobSchema })

export type GetDesignImportJobResponse = Schema.Schema.Type<typeof GetDesignImportJobResponseSchema>

export const CreateUrlImportJobRequestSchema = Schema.Struct({
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'A title for the design.', jsonSchemaExamples: ['My Awesome Design'] }),
  url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
  }),
  mime_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
      jsonSchemaExamples: ['application/vnd.apple.keynote'],
    }),
  ),
})

export type CreateUrlImportJobRequest = Schema.Schema.Type<typeof CreateUrlImportJobRequestSchema>

export const CreateUrlImportJobResponseSchema = Schema.Struct({ job: DesignImportJobSchema })

export type CreateUrlImportJobResponse = Schema.Schema.Type<typeof CreateUrlImportJobResponseSchema>

export const GetUrlImportJobResponseSchema = Schema.Struct({ job: DesignImportJobSchema })

export type GetUrlImportJobResponse = Schema.Schema.Type<typeof GetUrlImportJobResponseSchema>

export const ImageSourceSchema = Schema.Struct({
  asset_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description:
      "The ID of an image asset in the user's Canva account.\n\nThe asset must be one of the following image types: `png`, `jpeg`, `gif`,\n`webp`, `heic`, `heif`, `avif`, `tiff`, `jp2`, `jpx`, `jpm`, or `jxr`. Video\nassets are not supported.",
    jsonSchemaExamples: ['Msd59349ff'],
  }),
}).annotate({ description: 'The image to convert into a design.' })

export type ImageSource = Schema.Schema.Type<typeof ImageSourceSchema>

export const CreateImageToDesignImportJobRequestSchema = Schema.Struct({
  image: ImageSourceSchema,
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'A title for the created design. If not provided, Canva generates a title.',
      jsonSchemaExamples: ['My Image Design'],
    }),
  ),
})

export type CreateImageToDesignImportJobRequest = Schema.Schema.Type<
  typeof CreateImageToDesignImportJobRequestSchema
>

export const ImageToDesignImportJobResultSchema = Schema.Struct({ design: DesignSummarySchema })

export type ImageToDesignImportJobResult = Schema.Schema.Type<
  typeof ImageToDesignImportJobResultSchema
>

export const ImageToDesignImportErrorCodeSchema = Schema.Literals([
  'bad_input',
  'moderation_error',
  'quota_exceeded',
  'design_creation_throttled',
  'internal_error',
]).annotate({
  description:
    'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
  jsonSchemaExamples: ['bad_input'],
})

export type ImageToDesignImportErrorCode = Schema.Schema.Type<
  typeof ImageToDesignImportErrorCodeSchema
>

export const ImageToDesignImportErrorSchema = Schema.Struct({
  code: ImageToDesignImportErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
    jsonSchemaExamples: ['The image could not be converted into a design.'],
  }),
}).annotate({
  description: 'If the import job fails, this object provides details about the error.',
})

export type ImageToDesignImportError = Schema.Schema.Type<typeof ImageToDesignImportErrorSchema>

export const ImageToDesignImportJobSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the image-to-design import job.',
    jsonSchemaExamples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
  }),
  status: DesignImportStatusSchema,
  result: Schema.optionalKey(ImageToDesignImportJobResultSchema),
  error: Schema.optionalKey(ImageToDesignImportErrorSchema),
}).annotate({ description: 'The status and result of an image-to-design import job.' })

export type ImageToDesignImportJob = Schema.Schema.Type<typeof ImageToDesignImportJobSchema>

export const CreateImageToDesignImportJobResponseSchema = Schema.Struct({
  job: ImageToDesignImportJobSchema,
})

export type CreateImageToDesignImportJobResponse = Schema.Schema.Type<
  typeof CreateImageToDesignImportJobResponseSchema
>

export const GetImageToDesignImportJobResponseSchema = Schema.Struct({
  job: ImageToDesignImportJobSchema,
})

export type GetImageToDesignImportJobResponse = Schema.Schema.Type<
  typeof GetImageToDesignImportJobResponseSchema
>

export const FeatureQuotaExceededErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({
    upsell_url: Schema.String.annotate({
      description: 'URL to redirect users to upgrade their Canva account and reset their quota.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Feature quota exceeded' })

export type FeatureQuotaExceededError = Schema.Schema.Type<typeof FeatureQuotaExceededErrorSchema>

export const OauthErrorSchema = Schema.Struct({
  error: ErrorCodeSchema,
  error_description: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
})

export type OauthError = Schema.Schema.Type<typeof OauthErrorSchema>

export const ExportQualitySchema = Schema.Literals(['regular', 'pro'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('regular')))
  .annotate({ description: 'Specifies the export quality of the design.' })

export type ExportQuality = Schema.Schema.Type<typeof ExportQualitySchema>

export const ExportPageSizeSchema = Schema.Literals(['a4', 'a3', 'letter', 'legal'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('a4')))
  .annotate({
    description:
      'The paper size of the export PDF file. The `size` attribute is only supported for Documents (Canva Docs).',
    jsonSchemaExamples: ['a4'],
  })

export type ExportPageSize = Schema.Schema.Type<typeof ExportPageSizeSchema>

export const PdfExportFormatSchema = Schema.Struct({
  type: Schema.Literal('pdf'),
  export_quality: Schema.optionalKey(ExportQualitySchema),
  size: Schema.optionalKey(ExportPageSizeSchema),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({ description: 'Export the design as a PDF. Providing a paper size is optional.' })

export type PdfExportFormat = Schema.Schema.Type<typeof PdfExportFormatSchema>

export const JpgExportFormatSchema = Schema.Struct({
  type: Schema.Literal('jpg'),
  export_quality: Schema.optionalKey(ExportQualitySchema),
  quality: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({
    description:
      'For the `jpg` type, the `quality` of the exported JPEG determines how compressed the exported file should be. A _low_ `quality` value will create a file with a smaller file size, but the resulting file will have pixelated artifacts when compared to a file created with a _high_ `quality` value.',
    jsonSchemaExamples: [80],
  }),
  height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(40),
      Schema.isLessThanOrEqualTo(25000),
    ).annotate({
      description:
        "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      jsonSchemaExamples: [400],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(40),
      Schema.isLessThanOrEqualTo(25000),
    ).annotate({
      description:
        "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      jsonSchemaExamples: [400],
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({
  description:
    "Export the design as a JPEG. Compression quality must be provided. Height or width (or both)\nmay be specified, otherwise the file will be exported at it's default size.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
})

export type JpgExportFormat = Schema.Schema.Type<typeof JpgExportFormatSchema>

export const PngExportFormatSchema = Schema.Struct({
  type: Schema.Literal('png'),
  export_quality: Schema.optionalKey(ExportQualitySchema),
  height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(40),
      Schema.isLessThanOrEqualTo(25000),
    ).annotate({
      description:
        "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      jsonSchemaExamples: [400],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(40),
      Schema.isLessThanOrEqualTo(25000),
    ).annotate({
      description:
        "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      jsonSchemaExamples: [400],
    }),
  ),
  lossless: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'If set to `true` (default), the PNG is exported without compression.\n\nIf set to `false`, the PNG is compressed using a lossy compression algorithm.\n\nAVAILABILITY: Lossy PNG compression is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `false`, the export operation will fail.',
  }),
  transparent_background: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If set to `true`, the PNG is exported with a transparent background.\n\nAVAILABILITY: This option is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `true`, the export operation will fail.',
  }),
  as_single_image: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When `true`, multi-page designs are merged into a single image.\nWhen `false` (default), each page is exported as a separate image.',
  }),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({
  description:
    "Export the design as a PNG. Height or width (or both) may be specified, otherwise\nthe file will be exported at it's default size. You may also specify whether to export the\nfile losslessly, and whether to export a multi-page design as a single image.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
})

export type PngExportFormat = Schema.Schema.Type<typeof PngExportFormatSchema>

export const PptxExportFormatSchema = Schema.Struct({
  type: Schema.Literal('pptx'),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({ description: 'Export the design as a PPTX.' })

export type PptxExportFormat = Schema.Schema.Type<typeof PptxExportFormatSchema>

export const GifExportFormatSchema = Schema.Struct({
  type: Schema.Literal('gif'),
  export_quality: Schema.optionalKey(ExportQualitySchema),
  height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(40),
      Schema.isLessThanOrEqualTo(25000),
    ).annotate({
      description:
        "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      jsonSchemaExamples: [400],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(40),
      Schema.isLessThanOrEqualTo(25000),
    ).annotate({
      description:
        "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      jsonSchemaExamples: [400],
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({
  description:
    "Export the design as a GIF. Height or width (or both) may be specified, otherwise the file\nwill be exported at it's default size. Large designs will be scaled down, and aspect ratio\nwill always be maintained.",
})

export type GifExportFormat = Schema.Schema.Type<typeof GifExportFormatSchema>

export const Mp4ExportQualitySchema = Schema.Literals([
  'horizontal_480p',
  'horizontal_720p',
  'horizontal_1080p',
  'horizontal_4k',
  'vertical_480p',
  'vertical_720p',
  'vertical_1080p',
  'vertical_4k',
]).annotate({
  description:
    "The resolution of the exported video, as a target number of pixels. The resolution is one of\n`480p`, `720p`, `1080p` or `4k`.\n\nThe exported video always has the same aspect ratio as the design, which matches creating a\ndownload from the Canva editor. The resolution sets how many pixels to target, and the\ndesign's aspect ratio decides how they're split between width and height, so the\n`horizontal` and `vertical` values of a given resolution produce the same output:\n\n- A 2160x3840 portrait design exported as `horizontal_4k` is 2160x3840, not 3840x2160. The\n  orientation in the value's name doesn't rotate or crop the design.\n- A 1000x2000 design exported as `horizontal_720p` is 678x1357, the 1:2 size closest to the\n  921,600 pixels of 1280x720. Aspect ratios that don't match a standard video size aren't\n  rounded to one.\n- A square design exported as `horizontal_4k` or `vertical_4k` is 2880x2880, the square with\n  the same number of pixels as 3840x2160.",
})

export type Mp4ExportQuality = Schema.Schema.Type<typeof Mp4ExportQualitySchema>

export const Mp4ExportFormatSchema = Schema.Struct({
  type: Schema.Literal('mp4'),
  export_quality: Schema.optionalKey(ExportQualitySchema),
  quality: Mp4ExportQualitySchema,
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({
  description: 'Export the design as an MP4. You must specify the quality of the exported video.',
})

export type Mp4ExportFormat = Schema.Schema.Type<typeof Mp4ExportFormatSchema>

export const HtmlBundleExportFormatSchema = Schema.Struct({
  type: Schema.Literal('html_bundle'),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)))
      .check(Schema.isBetweenLength(1, 1))
      .annotate({
        description:
          'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
        jsonSchemaExamples: [[1]],
      }),
  ),
}).annotate({
  description:
    'Export the email design as an HTML bundle. An HTML bundle is a zip file that contains an HTML file and the associated assets.',
})

export type HtmlBundleExportFormat = Schema.Schema.Type<typeof HtmlBundleExportFormatSchema>

export const HtmlStandaloneExportFormatSchema = Schema.Struct({
  type: Schema.Literal('html_standalone'),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)))
      .check(Schema.isBetweenLength(1, 1))
      .annotate({
        description:
          'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
        jsonSchemaExamples: [[1]],
      }),
  ),
}).annotate({
  description: 'Export the email design as a standalone HTML file with hosted assets.',
})

export type HtmlStandaloneExportFormat = Schema.Schema.Type<typeof HtmlStandaloneExportFormatSchema>

export const CsvExportFormatSchema = Schema.Struct({
  type: Schema.Literal('csv'),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({
  description:
    'Export the design as a CSV file. CSV export is only available for designs that contain\ntabular data, such as Canva Sheets.',
})

export type CsvExportFormat = Schema.Schema.Type<typeof CsvExportFormatSchema>

export const ExportFormatSchema = Schema.Union([
  (() => {
    const M0 = PdfExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('pdf') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = JpgExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('jpg') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PngExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('png') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PptxExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('pptx') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = GifExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('gif') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Mp4ExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp4') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = HtmlBundleExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('html_bundle') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = HtmlStandaloneExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('html_standalone') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CsvExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('csv') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'Details about the desired export format.' })

export type ExportFormat = Schema.Schema.Type<typeof ExportFormatSchema>

export const CreateDesignExportJobRequestSchema = Schema.Struct({
  design_id: Schema.String.annotate({ description: 'The design ID.' }),
  format: ExportFormatSchema,
}).annotate({
  description:
    'Body parameters for starting an export job for a design.\nIt must include a design ID, and one of the supported export formats.',
  jsonSchemaExamples: [
    { design_id: 'DAVZr1z5464', format: { type: 'pdf', size: 'a4', pages: [2, 3, 4] } },
  ],
})

export type CreateDesignExportJobRequest = Schema.Schema.Type<
  typeof CreateDesignExportJobRequestSchema
>

export const DesignExportStatusSchema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({
  description:
    'The export status of the job. A newly created job will be `in_progress` and will eventually\nbecome `success` or `failed`.',
})

export type DesignExportStatus = Schema.Schema.Type<typeof DesignExportStatusSchema>

export const ExportErrorCodeSchema = Schema.Literals([
  'license_required',
  'approval_required',
  'internal_failure',
]).annotate({ description: 'If the export failed, this specifies the reason why it failed.' })

export type ExportErrorCode = Schema.Schema.Type<typeof ExportErrorCodeSchema>

export const ExportErrorSchema = Schema.Struct({
  code: ExportErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({ description: 'If the export fails, this object provides details about the error.' })

export type ExportError = Schema.Schema.Type<typeof ExportErrorSchema>

export const ExportJobSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The export job ID.',
    jsonSchemaExamples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'],
  }),
  status: DesignExportStatusSchema,
  urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Download URL(s) for the completed export job. These URLs expire after 24 hours.\n\nDepending on the design type and export format, there is a download URL for each page in the design. The list is sorted by page order.',
      jsonSchemaExamples: [['https://export-download.canva.com/...']],
    }),
  ),
  error: Schema.optionalKey(ExportErrorSchema),
}).annotate({ description: 'The status of the export job.' })

export type ExportJob = Schema.Schema.Type<typeof ExportJobSchema>

export const CreateDesignExportJobResponseSchema = Schema.Struct({ job: ExportJobSchema })

export type CreateDesignExportJobResponse = Schema.Schema.Type<
  typeof CreateDesignExportJobResponseSchema
>

export const PrintPartnerExportDimensionsUnitsSchema = Schema.Literals(['px', 'in', 'cm', 'mm'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('px')))
  .annotate({
    description: 'The units of the dimensions. If no units are specified, pixels are used.',
  })

export type PrintPartnerExportDimensionsUnits = Schema.Schema.Type<
  typeof PrintPartnerExportDimensionsUnitsSchema
>

export const PrintPartnerExportDimensionsSchema = Schema.Struct({
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "The width of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "The height of the exported image.  Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
    }),
  ),
  units: Schema.optionalKey(PrintPartnerExportDimensionsUnitsSchema),
}).annotate({
  description:
    'Dimensions of the export in the specified units. The design dimensions must be\nwithin a scale factor of 0.3 and 3 of the requested export dimensions.',
})

export type PrintPartnerExportDimensions = Schema.Schema.Type<
  typeof PrintPartnerExportDimensionsSchema
>

export const PrintPartnerPdfExportFormatSchema = Schema.Struct({
  type: Schema.Literal('pdf'),
  bleed: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(150000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(3000)))
    .annotate({
      description:
        'The size of the bleed that should be added to the design. The units of the bleed must be microns. This should match the bleed value used when creating the design with the [Create print partner design API](https://www.canva.dev/docs/apps/rest-apis/reference/print-partner/create-print-partner-design/). Use 0 for no bleed. If bleed is not specified, a default of 3000 microns is used.',
    }),
  crop_marks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether crop marks should be added to the image.',
  }),
  cmyk: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the PDF color space should be converted to CMYK.',
  }),
  pdfx: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the PDF standard should be updated to PDF/X, a printer friendly\nstandard.',
  }),
}).annotate({ description: 'Export the design as a Print-quality PDF.' })

export type PrintPartnerPdfExportFormat = Schema.Schema.Type<
  typeof PrintPartnerPdfExportFormatSchema
>

export const PrintPartnerJpgExportFormatSchema = Schema.Struct({
  type: Schema.Literal('jpg'),
}).annotate({ description: 'Export the design as a print-quality JPEG.' })

export type PrintPartnerJpgExportFormat = Schema.Schema.Type<
  typeof PrintPartnerJpgExportFormatSchema
>

export const PrintPartnerPngExportFormatSchema = Schema.Struct({
  type: Schema.Literal('png'),
}).annotate({ description: 'Export the design as a print-quality PNG.' })

export type PrintPartnerPngExportFormat = Schema.Schema.Type<
  typeof PrintPartnerPngExportFormatSchema
>

export const PrintPartnerExportFormatSchema = Schema.Union([
  (() => {
    const M0 = PrintPartnerPdfExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('pdf') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PrintPartnerJpgExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('jpg') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = PrintPartnerPngExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('png') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'Details about the desired export format.' })

export type PrintPartnerExportFormat = Schema.Schema.Type<typeof PrintPartnerExportFormatSchema>

export const CreatePrintPartnerDesignExportJobRequestSchema = Schema.Struct({
  design_id: Schema.String.annotate({ description: 'The design ID.' }),
  dimensions: Schema.optionalKey(PrintPartnerExportDimensionsSchema),
  format: PrintPartnerExportFormatSchema,
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page\nnumbers as an array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({
  description:
    'Body parameters for starting a Print Partner export job for a design.\nIt must include a design ID. Canva Docs are not supported for export.',
  jsonSchemaExamples: [
    {
      design_id: 'DAVZr1z5464',
      format: { type: 'pdf' },
      pages: [2, 3, 4],
      dimensions: { width: 200, height: 300, units: 'px' },
    },
  ],
})

export type CreatePrintPartnerDesignExportJobRequest = Schema.Schema.Type<
  typeof CreatePrintPartnerDesignExportJobRequestSchema
>

export const CreatePrintPartnerDesignExportJobResponseSchema = Schema.Struct({
  job: ExportJobSchema,
})

export type CreatePrintPartnerDesignExportJobResponse = Schema.Schema.Type<
  typeof CreatePrintPartnerDesignExportJobResponseSchema
>

export const GetDesignExportJobResponseSchema = Schema.Struct({ job: ExportJobSchema })

export type GetDesignExportJobResponse = Schema.Schema.Type<typeof GetDesignExportJobResponseSchema>

export const ExportHeightSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(40),
  Schema.isLessThanOrEqualTo(25000),
).annotate({
  description:
    "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  jsonSchemaExamples: [400],
})

export type ExportHeight = Schema.Schema.Type<typeof ExportHeightSchema>

export const ExportWidthSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(40),
  Schema.isLessThanOrEqualTo(25000),
).annotate({
  description:
    "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  jsonSchemaExamples: [400],
})

export type ExportWidth = Schema.Schema.Type<typeof ExportWidthSchema>

export const FolderItemSortBySchema = Schema.Literals([
  'created_ascending',
  'created_descending',
  'modified_ascending',
  'modified_descending',
  'title_ascending',
  'title_descending',
]).pipe(Schema.withDecodingDefault(Effect.succeed('modified_descending')))

export type FolderItemSortBy = Schema.Schema.Type<typeof FolderItemSortBySchema>

export const FolderItemTypeSchema = Schema.Literals(['design', 'folder', 'image', 'brand_template'])

export type FolderItemType = Schema.Schema.Type<typeof FolderItemTypeSchema>

export const FolderItemPinStatusSchema = Schema.Literals(['any', 'pinned'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
  .annotate({ description: 'Filter folder items by their pinned status.' })

export type FolderItemPinStatus = Schema.Schema.Type<typeof FolderItemPinStatusSchema>

export const FolderSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The folder ID.',
    jsonSchemaExamples: ['FAF2lZtloor'],
  }),
  name: Schema.String.annotate({
    description: 'The folder name.',
    jsonSchemaExamples: ['My awesome holiday'],
  }),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1377396000],
    }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  thumbnail: Schema.optionalKey(ThumbnailSchema),
}).annotate({ description: 'The folder object, which contains metadata about the folder.' })

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const GetFolderResponseSchema = Schema.Struct({ folder: FolderSchema }).annotate({
  description: 'The folder ID.',
})

export type GetFolderResponse = Schema.Schema.Type<typeof GetFolderResponseSchema>

export const CreateFolderRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The name of the folder.',
    jsonSchemaExamples: ['My awesome holiday'],
  }),
  parent_folder_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description:
      "The folder ID of the parent folder. To create a new folder at the top level of a user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.\nTo create it in their Uploads folder, use `uploads`.",
    jsonSchemaExamples: ['FAF2lZtloor'],
  }),
}).annotate({ description: 'Body parameters for creating a new folder.' })

export type CreateFolderRequest = Schema.Schema.Type<typeof CreateFolderRequestSchema>

export const CreateFolderResponseSchema = Schema.Struct({
  folder: Schema.optionalKey(FolderSchema),
}).annotate({ description: 'Details about the new folder.' })

export type CreateFolderResponse = Schema.Schema.Type<typeof CreateFolderResponseSchema>

export const UpdateFolderRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The folder name, as shown in the Canva UI.',
    jsonSchemaExamples: ['My awesome holiday'],
  }),
}).annotate({ description: "Body parameters for updating the folder's details." })

export type UpdateFolderRequest = Schema.Schema.Type<typeof UpdateFolderRequestSchema>

export const UpdateFolderResponseSchema = Schema.Struct({
  folder: Schema.optionalKey(FolderSchema),
}).annotate({ description: 'Details about the updated folder.' })

export type UpdateFolderResponse = Schema.Schema.Type<typeof UpdateFolderResponseSchema>

export const FolderItemSchema = Schema.Struct({
  type: Schema.Literal('folder'),
  folder: FolderSchema,
}).annotate({ description: 'Details about the folder.' })

export type FolderItem = Schema.Schema.Type<typeof FolderItemSchema>

export const DesignItemSchema = Schema.Struct({
  type: Schema.Literal('design'),
  design: DesignSummarySchema,
}).annotate({ description: 'Details about the design.' })

export type DesignItem = Schema.Schema.Type<typeof DesignItemSchema>

export const ImageItemSchema = Schema.Struct({
  type: Schema.Literal('image'),
  image: AssetSummarySchema,
}).annotate({ description: 'Details about the image asset.' })

export type ImageItem = Schema.Schema.Type<typeof ImageItemSchema>

export const BrandTemplateItemSchema = Schema.Struct({
  type: Schema.Literal('brand_template'),
  brand_template: BrandTemplateSummarySchema,
}).annotate({ description: 'Details about the brand template.' })

export type BrandTemplateItem = Schema.Schema.Type<typeof BrandTemplateItemSchema>

export const FolderItemSummarySchema = Schema.Union([
  (() => {
    const M0 = FolderItemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('folder') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DesignItemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ImageItemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('image') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = BrandTemplateItemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('brand_template') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'Details about the folder item.' })

export type FolderItemSummary = Schema.Schema.Type<typeof FolderItemSummarySchema>

export const ListFolderItemsResponseSchema = Schema.Struct({
  items: Schema.Array(FolderItemSummarySchema).annotate({
    description: 'An array of items in the folder.',
  }),
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
}).annotate({
  description:
    'A list of the items in a folder.\nIf the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
})

export type ListFolderItemsResponse = Schema.Schema.Type<typeof ListFolderItemsResponseSchema>

export const MoveFolderItemRequestSchema = Schema.Struct({
  to_folder_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description:
      "The ID of the folder you want to move the item to (the destination folder).\nIf you want to move the item to the top level of a Canva user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.",
    jsonSchemaExamples: ['FAF2lZtloor'],
  }),
  item_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description: 'The ID of the item you want to move. Currently, video assets are not supported.',
    jsonSchemaExamples: ['Msd59349ff'],
  }),
}).annotate({ description: 'Body parameters for moving the folder.' })

export type MoveFolderItemRequest = Schema.Schema.Type<typeof MoveFolderItemRequestSchema>

export const FolderSummarySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The folder ID.',
    jsonSchemaExamples: ['FAF2lZtloor'],
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The folder name, as shown in the Canva UI. This property is deprecated, so you should\nuse the `name` property instead.',
      jsonSchemaExamples: ['My awesome holiday'],
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.String.annotate({
    description: 'The folder name, as shown in the Canva UI.',
    jsonSchemaExamples: ['My awesome holiday'],
  }),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1377396000],
    }),
  updated_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The folder URL.',
      jsonSchemaExamples: ['https://www.canva.com/folder/FAF2lZtloor'],
    }),
  ),
}).annotate({
  description:
    'This object contains some folder metadata. You can retrieve additional metadata\nusing the folder ID and the `/v1/folders/{folderId}` endpoint.',
})

export type FolderSummary = Schema.Schema.Type<typeof FolderSummarySchema>

export const GroupSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the group with permissions to access the design.',
    jsonSchemaExamples: ['dl9n9SoWoExMsw6Ri1iTg'],
  }),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the group.',
      jsonSchemaExamples: ['Sales team'],
    }),
  ),
  external: Schema.Boolean.annotate({
    description:
      "Is the user making the API call (the authenticated user) and the Canva Group\nfrom different Canva Teams?\n\n- When `true`, the user and the group aren't in the same Canva Team.\n- When `false`, the user and the group are in the same Canva Team.",
  }),
}).annotate({
  description:
    "Metadata for the Canva Group, consisting of the Group ID,\ndisplay name, and whether it's an external Canva Group.",
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const ImageGenerationAspectRatioSchema = Schema.Literals([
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
]).annotate({
  description:
    "The aspect ratio of the generated image. Every aspect ratio is supported by every model\nyou can select with `model`, so the choice of model never limits the aspect ratios you\ncan use. The pixel dimensions of the output depend on the model. The job result reports\nthe actual `width` and `height`. If you omit the aspect ratio, Canva chooses one for the\nimage. Don't rely on a specific default: set the aspect ratio when the shape matters.",
})

export type ImageGenerationAspectRatio = Schema.Schema.Type<typeof ImageGenerationAspectRatioSchema>

export const ImageGenerationModelSchema = Schema.Literals([
  'craft_v1_2k',
  'lucid_origin',
  'z_image_turbo',
]).annotate({
  description:
    "The model to use for image generation. We recommend omitting this parameter: Canva\nthen selects the best available model for the request and falls back to another\nmodel if one is temporarily unavailable. Set it only if you need a specific model's\noutput. If the requested model can't serve the request, the job fails. Canva never\nuses a different model to serve the request.\n\nThe model strengths below are based on Canva's evaluations. Results vary by\nprompt, so test with your own prompts before pinning a model.",
})

export type ImageGenerationModel = Schema.Schema.Type<typeof ImageGenerationModelSchema>

export const NoneImageGenerationAssetUploadSchema = Schema.Struct({
  type: Schema.Literal('none'),
}).annotate({
  description: "Don't save the generated image. The result contains only its download URL.",
})

export type NoneImageGenerationAssetUpload = Schema.Schema.Type<
  typeof NoneImageGenerationAssetUploadSchema
>

export const UploadImageGenerationAssetUploadSchema = Schema.Struct({
  type: Schema.Literal('upload'),
  asset_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "A name for the image asset. Canva doesn't localize this value, so provide a name in\nthe user's language. If omitted, Canva generates a name for the asset.",
      jsonSchemaExamples: ['Red apple on a wooden table'],
    }),
  ),
}).annotate({
  description:
    "Save the generated image as an image asset in the user's Canva account. The asset appears\nin the user's Uploads, and the generated image in the result includes the `asset`\nalongside its download `url`.",
})

export type UploadImageGenerationAssetUpload = Schema.Schema.Type<
  typeof UploadImageGenerationAssetUploadSchema
>

export const ImageGenerationAssetUploadSchema = Schema.Union([
  (() => {
    const M0 = NoneImageGenerationAssetUploadSchema
    const M1 = Schema.Struct({ type: Schema.Literal('none') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UploadImageGenerationAssetUploadSchema
    const M1 = Schema.Struct({ type: Schema.Literal('upload') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    "Whether to save the generated image as an image asset in the user's Canva account.\nOmitting `asset_upload` (or using `type: none`) returns only a download URL.\n\nSaving the asset (`type: upload`) requires a user access token.",
})

export type ImageGenerationAssetUpload = Schema.Schema.Type<typeof ImageGenerationAssetUploadSchema>

export const CreateImageGenerationJobRequestSchema = Schema.Struct({
  prompt: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  ).annotate({ description: 'A plain-text description of the image to generate.' }),
  aspect_ratio: Schema.optionalKey(ImageGenerationAspectRatioSchema),
  model: Schema.optionalKey(ImageGenerationModelSchema),
  idempotency_key: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A key to make create requests idempotent. Retrying with the same key returns the\noriginal job without creating a duplicate, even if the other request parameters\ndiffer. Keys are held for 24 hours from job creation.',
    jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
  }),
  asset_upload: Schema.optionalKey(ImageGenerationAssetUploadSchema),
})

export type CreateImageGenerationJobRequest = Schema.Schema.Type<
  typeof CreateImageGenerationJobRequestSchema
>

export const ImageGenerationJobStatusSchema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({
  description:
    "The status of the image generation job. A newly created job will be `in_progress` and\nwill eventually become `success` or `failed`. If the status is `success`, the job's\n`result` is present.",
})

export type ImageGenerationJobStatus = Schema.Schema.Type<typeof ImageGenerationJobStatusSchema>

export const GeneratedImageSchema = Schema.Struct({
  url: Schema.String.annotate({
    description:
      'A download URL for the generated image. The download URL is only valid for 24\nhours.',
  }),
  asset: Schema.optionalKey(
    AssetSummarySchema.annotate({
      description:
        "The image asset the generated image was saved as. Only present if the job was created\nwith `asset_upload` set to `type: upload` and the asset still exists (for example, it's\nabsent if the user has since deleted the asset).",
    }),
  ),
  width: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The width of the generated image in pixels.',
    jsonSchemaExamples: [1024],
  }),
  height: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The height of the generated image in pixels.',
    jsonSchemaExamples: [1024],
  }),
}).annotate({ description: 'A generated image.' })

export type GeneratedImage = Schema.Schema.Type<typeof GeneratedImageSchema>

export const ImageGenerationJobResultSchema = Schema.Struct({
  image: GeneratedImageSchema,
}).annotate({
  description: 'Result of the image generation job. Only present if job status is `success`.',
})

export type ImageGenerationJobResult = Schema.Schema.Type<typeof ImageGenerationJobResultSchema>

export const ImageGenerationErrorCodeSchema = Schema.Literals([
  'unsafe_input',
  'timeout',
  'model_not_available',
  'model_retired',
  'internal_error',
]).annotate({ description: 'Error code indicating what went wrong with the image generation.' })

export type ImageGenerationErrorCode = Schema.Schema.Type<typeof ImageGenerationErrorCodeSchema>

export const ImageGenerationErrorSchema = Schema.Struct({
  code: ImageGenerationErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({
  description:
    'If the image generation job fails, this object provides details about the error. Only present if status is `failed`.',
})

export type ImageGenerationError = Schema.Schema.Type<typeof ImageGenerationErrorSchema>

export const ImageGenerationJobSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The image generation job ID.',
  }),
  status: ImageGenerationJobStatusSchema,
  result: Schema.optionalKey(ImageGenerationJobResultSchema),
  error: Schema.optionalKey(ImageGenerationErrorSchema),
}).annotate({
  description:
    "Details about the image generation job. If the job status is `success`, the job's\n`result` is present.",
})

export type ImageGenerationJob = Schema.Schema.Type<typeof ImageGenerationJobSchema>

export const ImageGenerationModelExpirySchema = Schema.Struct({
  model: ImageGenerationModelSchema,
  expires_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the model stops being available, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      jsonSchemaExamples: [1798761600],
    }),
}).annotate({
  description:
    "Notice that the `model` requested is scheduled for retirement. Only present when the\nrequest pins a model that has an expiry time. From the expiry time, new jobs that pin the\nmodel fail with the `model_retired` error code and don't include this notice. Canva doesn't\nguarantee a minimum notice period, so handle this notice as soon as it appears: switch to a\ndifferent model, or omit `model` to let Canva select one.",
})

export type ImageGenerationModelExpiry = Schema.Schema.Type<typeof ImageGenerationModelExpirySchema>

export const CreateImageGenerationJobResponseSchema = Schema.Struct({
  job: ImageGenerationJobSchema,
  model_expiry: Schema.optionalKey(ImageGenerationModelExpirySchema),
})

export type CreateImageGenerationJobResponse = Schema.Schema.Type<
  typeof CreateImageGenerationJobResponseSchema
>

export const GetImageGenerationJobResponseSchema = Schema.Struct({ job: ImageGenerationJobSchema })

export type GetImageGenerationJobResponse = Schema.Schema.Type<
  typeof GetImageGenerationJobResponseSchema
>

export const BackgroundRemovalImageTransformationSchema = Schema.Struct({
  type: Schema.Literal('background_removal').annotate({
    description:
      'The type of transformation to apply. Currently, the only supported value is\n`background_removal`.',
    jsonSchemaExamples: ['background_removal'],
  }),
}).annotate({
  description:
    'Removes the background from an image, keeping the foreground subject. The resulting\nimage has a transparent background. This transformation takes no parameters.\n\nThe output image is limited to a maximum of 25 megapixels. If the source image is\nlarger, the output image is scaled down to stay within this limit.\n\nRequires the user to have the `background_removal` capability. To check this before\ncreating a job, use the\n[Get user capabilities API](https://www.canva.dev/docs/apps/rest-apis/reference/users/get-user-capabilities/).',
})

export type BackgroundRemovalImageTransformation = Schema.Schema.Type<
  typeof BackgroundRemovalImageTransformationSchema
>

export const ImageTransformationTypeSchema = Schema.Union([
  (() => {
    const M0 = BackgroundRemovalImageTransformationSchema
    const M1 = Schema.Struct({ type: Schema.Literal('background_removal') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    'A transformation to apply to the image asset. Each transformation type is identified\nby its `type` value and declares its own parameters; `background_removal` takes no\nparameters.',
})

export type ImageTransformationType = Schema.Schema.Type<typeof ImageTransformationTypeSchema>

export const CreateImageTransformationJobRequestSchema = Schema.Struct({
  asset_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description:
      "The ID of the source asset to transform. The asset must be an image asset;\nreferencing any other asset type (such as a video) fails with an\n`unsupported_content_type` error.\n\nThe asset must also have finished uploading. An asset that is still uploading has no\nimage to transform yet and fails with an `asset_not_ready` error. If you've just\ncreated the asset, poll its upload job — for example with the\n[Get asset upload job](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-asset-upload-job/)\nendpoint — until it returns a `success` status before starting a transformation.",
    jsonSchemaExamples: ['Msd59349ff'],
  }),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "A name for the new image asset that the job produces. Canva doesn't localize this\nvalue, so provide a name in the user's language. When omitted, the new asset inherits\nthe name of the source asset.",
      jsonSchemaExamples: ['My Awesome Upload with the background removed'],
    }),
  ),
  transformations: Schema.Array(ImageTransformationTypeSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(20))
    .annotate({
      description:
        "The transformations to apply, in order. Must contain at least one transformation.\nEach transformation is stacked on the result of the previous one. The job's result\nis a single new image asset with all of the transformations applied; intermediate\nresults are not returned.",
    }),
  idempotency_key: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "A key that makes the request idempotent. If you retry a request with the same key,\nthe API returns the original job instead of starting a new transformation, even if\nthe other request parameters differ. Canva keeps each key for 24 hours after the job\nis created. If you don't specify a key, each request starts a new job.",
      jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
  ),
})

export type CreateImageTransformationJobRequest = Schema.Schema.Type<
  typeof CreateImageTransformationJobRequestSchema
>

export const ImageTransformationJobStatusSchema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({
  description:
    "The status of the image transformation job. A newly created job will be `in_progress`\nand will eventually become `success` or `failed`. A job may also complete\nimmediately, returning `success` or `failed` from job creation. If the status is\n`success`, the job's `result` is present.",
})

export type ImageTransformationJobStatus = Schema.Schema.Type<
  typeof ImageTransformationJobStatusSchema
>

export const ImageTransformationJobResultSchema = Schema.Struct({
  asset: AssetSchema.annotate({
    description: 'The new image asset produced by applying all of the requested transformations.',
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A URL for retrieving the transformed image at full resolution.\nThis URL is temporary and includes a query string that's required for retrieving the\nimage. To get a new URL, call the\n[Get image transformation job](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/)\nAPI again.\n\nOnly present if the user is allowed to access the transformed image at full\nresolution. For example, it's omitted if the source asset contains premium content\nthat the user doesn't have a license for.",
      jsonSchemaExamples: [
        'https://media-private.canva.com/Vczz9/zF9vzVtdADc/1/p.png?<query-string>',
      ],
    }),
  ),
}).annotate({
  description:
    'Result of the image transformation job. Only present if the job status is `success`.',
})

export type ImageTransformationJobResult = Schema.Schema.Type<
  typeof ImageTransformationJobResultSchema
>

export const ImageTransformationErrorCodeSchema = Schema.Literals([
  'no_foreground_found',
  'quota_exceeded',
  'internal_error',
]).annotate({ description: 'Error code indicating what went wrong with the image transformation.' })

export type ImageTransformationErrorCode = Schema.Schema.Type<
  typeof ImageTransformationErrorCodeSchema
>

export const ImageTransformationErrorSchema = Schema.Struct({
  code: ImageTransformationErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({
  description:
    'If the image transformation job fails, this object provides details about the error.\nOnly present if the job status is `failed`.',
})

export type ImageTransformationError = Schema.Schema.Type<typeof ImageTransformationErrorSchema>

export const ImageTransformationJobSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
      description:
        'The image transformation job ID. Only present if the job status is `in_progress`.\nA job that completes immediately returns its `result` or `error` directly and has\nno ID to poll.',
    }),
  ),
  status: ImageTransformationJobStatusSchema,
  result: Schema.optionalKey(ImageTransformationJobResultSchema),
  error: Schema.optionalKey(ImageTransformationErrorSchema),
}).annotate({
  description:
    "Details about the image transformation job. If the job status is `success`, the job's\n`result` is present.",
})

export type ImageTransformationJob = Schema.Schema.Type<typeof ImageTransformationJobSchema>

export const CreateImageTransformationJobResponseSchema = Schema.Struct({
  job: ImageTransformationJobSchema,
})

export type CreateImageTransformationJobResponse = Schema.Schema.Type<
  typeof CreateImageTransformationJobResponseSchema
>

export const GetImageTransformationJobResponseSchema = Schema.Struct({
  job: ImageTransformationJobSchema,
})

export type GetImageTransformationJobResponse = Schema.Schema.Type<
  typeof GetImageTransformationJobResponseSchema
>

export const JsonWebKeySetSchema = Schema.Struct({
  keys: Schema.Array(JsonWebKeySchema).annotate({
    description: 'An array of JSON Web Key values. The order of keys has no meaning.',
  }),
})

export type JsonWebKeySet = Schema.Schema.Type<typeof JsonWebKeySetSchema>

export const DesignMergeSourceForInsertPagesOperationSchema = Schema.Struct({
  type: Schema.Literal('design').annotate({
    description: 'The type of source to insert pages from.',
    jsonSchemaExamples: ['design'],
  }),
  design_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the source design.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)))
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'One-based page numbers to insert from the source design. If omitted, all pages from the design are inserted.',
        jsonSchemaExamples: [[1, 2]],
      }),
  ),
}).annotate({ description: 'A design source from which pages are inserted.' })

export type DesignMergeSourceForInsertPagesOperation = Schema.Schema.Type<
  typeof DesignMergeSourceForInsertPagesOperationSchema
>

export const MergeSourceForInsertPagesOperationSchema = Schema.Union([
  (() => {
    const M0 = DesignMergeSourceForInsertPagesOperationSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type MergeSourceForInsertPagesOperation = Schema.Schema.Type<
  typeof MergeSourceForInsertPagesOperationSchema
>

export const InsertPagesDesignMergeOperationSchema = Schema.Struct({
  type: Schema.Literal('insert_pages').annotate({
    description: 'The type of merge operation.',
    jsonSchemaExamples: ['insert_pages'],
  }),
  source: MergeSourceForInsertPagesOperationSchema,
  after_page_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Insert after this one-based page number in the evolving target layout. Use 0 to insert at the beginning, and the default is inserting at the end (append).\n',
      jsonSchemaExamples: [2],
    }),
  ),
}).annotate({ description: 'Inserts pages from a source design into the target design.' })

export type InsertPagesDesignMergeOperation = Schema.Schema.Type<
  typeof InsertPagesDesignMergeOperationSchema
>

export const MovePagesDesignMergeOperationSchema = Schema.Struct({
  type: Schema.Literal('move_pages').annotate({
    description: 'The type of merge operation.',
    jsonSchemaExamples: ['move_pages'],
  }),
  from_page_numbers: Schema.Array(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
  )
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'One-based number of the pages to move (evaluated at the time this operation runs). Pages are moved in order.',
      jsonSchemaExamples: [[1, 3]],
    }),
  to_after_page_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({
    description:
      'Destination position: insert the moved pages after this one-based page number. Use 0 to move to the beginning.\n',
    jsonSchemaExamples: [2],
  }),
}).annotate({ description: 'Moves pages within the target design to a new position.' })

export type MovePagesDesignMergeOperation = Schema.Schema.Type<
  typeof MovePagesDesignMergeOperationSchema
>

export const DeletePagesDesignMergeOperationSchema = Schema.Struct({
  type: Schema.Literal('delete_pages').annotate({
    description: 'The type of merge operation.',
    jsonSchemaExamples: ['delete_pages'],
  }),
  page_numbers: Schema.Array(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
  )
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'One-based numbers of the pages to delete (evaluated at the time this operation runs). Pages are deleted in reverse order to maintain page numbers.',
      jsonSchemaExamples: [[2, 4]],
    }),
}).annotate({ description: 'Deletes pages from the target design.' })

export type DeletePagesDesignMergeOperation = Schema.Schema.Type<
  typeof DeletePagesDesignMergeOperationSchema
>

export const DesignMergeOperationSchema = Schema.Union([
  (() => {
    const M0 = InsertPagesDesignMergeOperationSchema
    const M1 = Schema.Struct({ type: Schema.Literal('insert_pages') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = MovePagesDesignMergeOperationSchema
    const M1 = Schema.Struct({ type: Schema.Literal('move_pages') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DeletePagesDesignMergeOperationSchema
    const M1 = Schema.Struct({ type: Schema.Literal('delete_pages') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type DesignMergeOperation = Schema.Schema.Type<typeof DesignMergeOperationSchema>

export const NewDesignCreateDesignMergeJobRequestSchema = Schema.Struct({
  type: Schema.Literal('create_new_design').annotate({
    description: 'The type of merge job to create.',
    jsonSchemaExamples: ['create_new_design'],
  }),
  operations: Schema.Array(DesignMergeOperationSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(500))
    .annotate({ description: 'For this job type, only insert operations are supported.' }),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'Title for the new design.',
    jsonSchemaExamples: ['My merged design'],
  }),
}).annotate({ description: 'Creates a new design by inserting pages from other designs.' })

export type NewDesignCreateDesignMergeJobRequest = Schema.Schema.Type<
  typeof NewDesignCreateDesignMergeJobRequestSchema
>

export const ModifyDesignCreateDesignMergeJobRequestSchema = Schema.Struct({
  type: Schema.Literal('modify_existing_design').annotate({
    description: 'The type of merge job to create.',
    jsonSchemaExamples: ['modify_existing_design'],
  }),
  design_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the design to modify.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  operations: Schema.Array(DesignMergeOperationSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(500))
    .annotate({ description: 'Supports insert, move, and delete operations.' }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Optional new title for the design.',
      jsonSchemaExamples: ['My updated design'],
    }),
  ),
}).annotate({ description: 'Modifies an existing design by inserting, moving, or deleting pages.' })

export type ModifyDesignCreateDesignMergeJobRequest = Schema.Schema.Type<
  typeof ModifyDesignCreateDesignMergeJobRequestSchema
>

export const CreateDesignMergeJobRequestSchema = Schema.Union([
  (() => {
    const M0 = NewDesignCreateDesignMergeJobRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('create_new_design') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ModifyDesignCreateDesignMergeJobRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('modify_existing_design') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type CreateDesignMergeJobRequest = Schema.Schema.Type<
  typeof CreateDesignMergeJobRequestSchema
>

export const DesignMergeJobStatusSchema = Schema.Literals(['in_progress', 'success', 'failed'])

export type DesignMergeJobStatus = Schema.Schema.Type<typeof DesignMergeJobStatusSchema>

export const DesignMergeJobResultSchema = Schema.Struct({ design: DesignSummarySchema })

export type DesignMergeJobResult = Schema.Schema.Type<typeof DesignMergeJobResultSchema>

export const DesignMergeErrorCodeSchema = Schema.Literals([
  'thumbnail_generation_error',
  'merge_error',
  'create_design_error',
  'modify_design_error',
])

export type DesignMergeErrorCode = Schema.Schema.Type<typeof DesignMergeErrorCodeSchema>

export const DesignMergeErrorSchema = Schema.Struct({
  code: DesignMergeErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
    jsonSchemaExamples: ['The merge job failed due to an internal error.'],
  }),
}).annotate({
  description: 'If the merge job fails, this object provides details about the error.',
})

export type DesignMergeError = Schema.Schema.Type<typeof DesignMergeErrorSchema>

export const DesignMergeJobSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the design merge job.',
    jsonSchemaExamples: ['a7by3wd-abc123'],
  }),
  status: DesignMergeJobStatusSchema,
  result: Schema.optionalKey(DesignMergeJobResultSchema),
  error: Schema.optionalKey(DesignMergeErrorSchema),
}).annotate({ description: 'The details of a design merge job.' })

export type DesignMergeJob = Schema.Schema.Type<typeof DesignMergeJobSchema>

export const CreateDesignMergeJobResponseSchema = Schema.Struct({ job: DesignMergeJobSchema })

export type CreateDesignMergeJobResponse = Schema.Schema.Type<
  typeof CreateDesignMergeJobResponseSchema
>

export const GetDesignMergeJobResponseSchema = Schema.Struct({ job: DesignMergeJobSchema })

export type GetDesignMergeJobResponse = Schema.Schema.Type<typeof GetDesignMergeJobResponseSchema>

export const ExchangeAuthCodeRequestSchema = Schema.Struct({
  grant_type: Schema.Literal('authorization_code').annotate({
    description: 'For exchanging an authorization code for an access token.',
    jsonSchemaExamples: ['authorization_code'],
  }),
  code_verifier: Schema.String.annotate({
    description:
      'The `code_verifier` value that you generated when creating the user authorization URL.',
    jsonSchemaExamples: ['i541qdcfkb4htnork0w92lnu43en99ls5a48ittv6udqgiflqon8vusojojakbq4'],
  }),
  code: Schema.String.annotate({
    description: 'The authorization code you received after the user authorized the app.',
    jsonSchemaExamples: [
      'kp8nnroja7qnx00.opyc1p76rcbyflsxbycjqfp3ub8vzsvltpzwafy9q5l45dn5fxzhe7i7a6mg1i2t8jpsa6sebdeumkzzhicskabgevrxsssec4dvjwfvhq4gs3ugghguar0voiqpfb7axsapiojoter8v3w2s5s3st84jpv2l06h667iw241xngy9c8=vu1tnjp7sz',
    ],
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['cnvcaAbcdefg12345_hijklm6789'],
    }),
  ),
  redirect_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only required if a redirect URL was supplied when you [created the user authorization URL](https://www.canva.dev/docs/apps/rest-apis/authentication/#create-the-authorization-url).\n\nMust be one of those already specified by the client. If not supplied, the first redirect_uri defined for the client will be used by default.\n',
      jsonSchemaExamples: ['https://example.com/process-auth'],
    }),
  ),
})

export type ExchangeAuthCodeRequest = Schema.Schema.Type<typeof ExchangeAuthCodeRequestSchema>

export const ExchangeRefreshTokenRequestSchema = Schema.Struct({
  grant_type: Schema.Literal('refresh_token').annotate({
    description: 'For generating an access token using a refresh token.',
    jsonSchemaExamples: ['refresh_token'],
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['cnvcaAbcdefg12345_hijklm6789'],
    }),
  ),
  refresh_token: Schema.String.annotate({
    description:
      'The refresh token to be exchanged. You can copy this value from the successful response received when generating an access token.',
    jsonSchemaExamples: [
      'JABix5nolsk9k8n2r0f8nq1gw4zjo40ht6sb4i573wgdzmkwdmiy6muh897hp0bxyab276wtgqkvtob2mg9aidt5d6rcltcbcgs101',
    ],
  }),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional scope value when refreshing an access token. Separate multiple [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) with a single space between each scope.\n\nThe requested scope cannot include any permissions not already granted, so this parameter allows you to limit the scope when refreshing a token. If omitted, the scope for the token remains unchanged.\n',
      jsonSchemaExamples: ['design:meta:read'],
    }),
  ),
})

export type ExchangeRefreshTokenRequest = Schema.Schema.Type<
  typeof ExchangeRefreshTokenRequestSchema
>

export const ExchangeClientCredentialsRequestSchema = Schema.Struct({
  grant_type: Schema.Literal('client_credentials').annotate({
    description:
      "For generating an access token using your app's client credentials. Only service apps can use this grant type.",
    jsonSchemaExamples: ['client_credentials'],
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['cnvcaAbcdefg12345_hijklm6789'],
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional scope value when generating an access token using client credentials. Separate multiple [scopes for service apps](https://www.canva.dev/docs/apps/rest-apis/scopes/#scopes-for-service-apps) with a single space between each scope.\n\nThe requested scopes must be enabled for your app in the Developer Portal. If omitted, the token is granted all the scopes that are enabled for your app.\n',
      jsonSchemaExamples: ['service:design:meta:read'],
    }),
  ),
})

export type ExchangeClientCredentialsRequest = Schema.Schema.Type<
  typeof ExchangeClientCredentialsRequestSchema
>

export const ExchangeAccessTokenRequestSchema = Schema.Union([
  (() => {
    const M0 = ExchangeAuthCodeRequestSchema
    const M1 = Schema.Struct({ grant_type: Schema.Literal('authorization_code') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ExchangeRefreshTokenRequestSchema
    const M1 = Schema.Struct({ grant_type: Schema.Literal('refresh_token') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ExchangeClientCredentialsRequestSchema
    const M1 = Schema.Struct({ grant_type: Schema.Literal('client_credentials') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type ExchangeAccessTokenRequest = Schema.Schema.Type<typeof ExchangeAccessTokenRequestSchema>

export const ExchangeAccessTokenResponseSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    description:
      'The bearer access token to use to authenticate to Canva REST API endpoints. If requested using `authorization_code` or `refresh_token`, this allows you to act on behalf of a user. If requested using `client_credentials`, this allows your service app to act on its own behalf.',
    jsonSchemaExamples: [
      'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
    ],
  }),
  refresh_token: Schema.String.annotate({
    description:
      "The token that you can use to refresh the access token.\n\nThis is only returned when the access token was requested using `authorization_code` or `refresh_token`. Access tokens requested using `client_credentials` don't have a refresh token, so service apps generate a new access token instead.\n",
    jsonSchemaExamples: [
      'JABix5nolsk9k8n2r0f8nq1gw4zjo40ht6sb4i573wgdzmkwdmiy6muh897hp0bxyab276wtgqkvtob2mg9aidt5d6rcltcbcgs101',
    ],
  }),
  token_type: Schema.String.annotate({
    description: 'The token type returned. This is always `Bearer`.',
    jsonSchemaExamples: ['Bearer'],
  }),
  expires_in: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The expiry time (in seconds) for the access token.',
      jsonSchemaExamples: [14400],
    }),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
      jsonSchemaExamples: ['asset:read design:meta:read design:permission:read folder:read'],
    }),
  ),
}).annotate({ description: 'Exchange auth token to access token.' })

export type ExchangeAccessTokenResponse = Schema.Schema.Type<
  typeof ExchangeAccessTokenResponseSchema
>

export const IntrospectTokenRequestSchema = Schema.Struct({
  token: Schema.String.annotate({
    description: 'The token to introspect.',
    jsonSchemaExamples: [
      'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
    ],
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['cnvcaAbcdefg12345_hijklm6789'],
    }),
  ),
})

export type IntrospectTokenRequest = Schema.Schema.Type<typeof IntrospectTokenRequestSchema>

export const IntrospectTokenResponseSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description:
      'Whether the access token is active.\n\nIf `true`, the access token is valid and active. If `false`, the access token is invalid.\n',
    jsonSchemaExamples: [true],
  }),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
      jsonSchemaExamples: ['asset:read design:meta:read design:permission:read folder:read'],
    }),
  ),
  client: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the client that requested the token.',
      jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
    }),
  ),
  exp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The expiration time of the token, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        jsonSchemaExamples: [1712216144],
      }),
  ),
  iat: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When the token was issued, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        jsonSchemaExamples: [1712201744],
      }),
  ),
  nbf: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The "not before" time of the token, which specifies the time before which the access token most not be accepted, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        jsonSchemaExamples: [1712201744],
      }),
  ),
  jti: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique ID for the access token.',
      jsonSchemaExamples: ['AbC1d-efgHIJKLMN2oPqrS'],
    }),
  ),
  sub: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subject of the claim. This is the ID of the Canva user that the access token acts on behalf of.\n\nThis is an obfuscated value, so a single user has a unique ID for each app. If the same user authorizes another app, their ID in that other app is different.\n',
      jsonSchemaExamples: ['oBCdEF1Gh2i3jkLmno-pq'],
    }),
  ),
}).annotate({ description: 'Introspection result of access or refresh tokens' })

export type IntrospectTokenResponse = Schema.Schema.Type<typeof IntrospectTokenResponseSchema>

export const RevokeTokensRequestSchema = Schema.Struct({
  token: Schema.String.annotate({
    description: 'The token to revoke.',
    jsonSchemaExamples: [
      'agALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
    ],
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['cnvcaAbcdefg12345_hijklm6789'],
    }),
  ),
}).annotate({ description: 'Supply an access token or refresh token to have its lineage revoked.' })

export type RevokeTokensRequest = Schema.Schema.Type<typeof RevokeTokensRequestSchema>

export const RevokeTokensResponseSchema = Schema.Struct({}).annotate({
  description: 'The response on a successful token revocation.',
})

export type RevokeTokensResponse = Schema.Schema.Type<typeof RevokeTokensResponseSchema>

export const ScopeResponseSchema = Schema.String.annotate({
  description:
    'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
  jsonSchemaExamples: ['asset:read design:meta:read design:permission:read folder:read'],
})

export type ScopeResponse = Schema.Schema.Type<typeof ScopeResponseSchema>

export const ClientIdSchema = Schema.String.annotate({
  description:
    "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
})

export type ClientId = Schema.Schema.Type<typeof ClientIdSchema>

export const ClientSecretSchema = Schema.String.annotate({
  description:
    "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  jsonSchemaExamples: ['cnvcaAbcdefg12345_hijklm6789'],
})

export type ClientSecret = Schema.Schema.Type<typeof ClientSecretSchema>

export const UserInfoResponseSchema = Schema.Struct({
  sub: Schema.String.annotate({ description: 'Identifier for the End-User at the Issuer.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "End-User's full name in displayable form including all name parts, possibly including\ntitles and suffixes, ordered according to the End-User's locale and preferences.",
    }),
  ),
  given_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Given name(s) or first name(s) of the End-User. Note that in some cultures, people can\nhave multiple given names; all can be present, with the names being separated by space\ncharacters.',
    }),
  ),
  family_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Surname(s) or last name(s) of the End-User. Note that in some cultures, people can have\nmultiple family names or no family name; all can be present, with the names being\nseparated by space characters.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        "End-User's preferred e-mail address. Its value MUST conform to the RFC 5322 [RFC5322]\naddr-spec syntax. The RP MUST NOT rely upon this value being unique, as discussed in\nSection 5.7.",
    }),
  ),
  email_verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if the End-User's e-mail address has been verified; otherwise false. When this\nClaim Value is true, this means that the OP took affirmative steps to ensure that this\ne-mail address was controlled by the End-User at the time the verification was\nperformed. The means by which an e-mail address is verified is context specific,\nand dependent upon the trust framework or contractual agreements within which the\nparties are operating.",
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type UserInfoResponse = Schema.Schema.Type<typeof UserInfoResponseSchema>

export const IntervalSchema = Schema.Literals(['day', 'week', 'month', 'year', 'never']).annotate({
  description:
    "The interval at which the usage resets. 'never' means lifetime quota that never resets.",
})

export type Interval = Schema.Schema.Type<typeof IntervalSchema>

export const FeatureIdSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9-]+\.[a-z0-9-]+$/),
).annotate({
  description:
    'Unique identification string for the feature. Need to be in `{application-id}.{feature-name}` pattern',
  jsonSchemaExamples: ['ingredient-generation.generate-image'],
})

export type FeatureId = Schema.Schema.Type<typeof FeatureIdSchema>

export const FeatureQuotaLimitSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({
  description:
    'The quota limit set by the caller for this feature. This limit is used to determine if usage exceeds the customer-defined threshold.\nIf not provided, we assume the usage is unlimited.\n',
})

export type FeatureQuotaLimit = Schema.Schema.Type<typeof FeatureQuotaLimitSchema>

export const CreateDesignResizeJobRequestSchema = Schema.Struct({
  design_id: Schema.String.annotate({ description: 'The design ID.' }),
  design_type: DesignTypeInputSchema,
}).annotate({
  description:
    'Body parameters for starting a resize job for a design.\nIt must include a design ID, and one of the supported design type.',
})

export type CreateDesignResizeJobRequest = Schema.Schema.Type<
  typeof CreateDesignResizeJobRequestSchema
>

export const DesignResizeStatusSchema = Schema.Literals([
  'in_progress',
  'success',
  'failed',
]).annotate({ description: 'Status of the design resize job.', jsonSchemaExamples: ['success'] })

export type DesignResizeStatus = Schema.Schema.Type<typeof DesignResizeStatusSchema>

export const TrialInformationSchema = Schema.Struct({
  uses_remaining: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The number of uses remaining in the free trial.',
    jsonSchemaExamples: [0],
  }),
  upgrade_url: Schema.String.annotate({
    description: 'The URL for a user to upgrade their Canva account.',
    jsonSchemaExamples: ['https://www.canva.com/?tailoringUpsellDialog=GENERIC_C4W'],
  }),
}).annotate({
  description:
    "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for non-qualifying users. Non-qualifying users have a limited number of\nresize uses. Once the trial is exhausted, users must upgrade to a Canva plan with premium\nfeatures (such as Canva Pro) to continue using the Resize API.",
})

export type TrialInformation = Schema.Schema.Type<typeof TrialInformationSchema>

export const DesignResizeJobResultSchema = Schema.Struct({
  design: DesignSummarySchema,
  trial_information: Schema.optionalKey(TrialInformationSchema),
}).annotate({
  description:
    "Design has been created and saved to user's root\n([projects](https://www.canva.com/help/find-designs-and-folders/)) folder.",
})

export type DesignResizeJobResult = Schema.Schema.Type<typeof DesignResizeJobResultSchema>

export const DesignResizeErrorCodeSchema = Schema.Literals([
  'thumbnail_generation_error',
  'design_resize_error',
  'create_design_error',
  'trial_quota_exceeded',
])

export type DesignResizeErrorCode = Schema.Schema.Type<typeof DesignResizeErrorCodeSchema>

export const DesignResizeErrorSchema = Schema.Struct({
  code: DesignResizeErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({
  description: 'If the design resize job fails, this object provides details about the error.',
})

export type DesignResizeError = Schema.Schema.Type<typeof DesignResizeErrorSchema>

export const DesignResizeJobSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The design resize job ID.',
    jsonSchemaExamples: ['bbd8dfcd-ead1-4871-81d5-962bfec82274'],
  }),
  status: DesignResizeStatusSchema,
  result: Schema.optionalKey(DesignResizeJobResultSchema),
  error: Schema.optionalKey(DesignResizeErrorSchema),
}).annotate({ description: 'Details about the design resize job.' })

export type DesignResizeJob = Schema.Schema.Type<typeof DesignResizeJobSchema>

export const CreateDesignResizeJobResponseSchema = Schema.Struct({ job: DesignResizeJobSchema })

export type CreateDesignResizeJobResponse = Schema.Schema.Type<
  typeof CreateDesignResizeJobResponseSchema
>

export const GetDesignResizeJobResponseSchema = Schema.Struct({ job: DesignResizeJobSchema })

export type GetDesignResizeJobResponse = Schema.Schema.Type<typeof GetDesignResizeJobResponseSchema>

export const TeamSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the Canva Team.',
    jsonSchemaExamples: ['Oi2RJILTrKk0KRhRUZozX'],
  }),
  display_name: Schema.String.annotate({
    description: 'The name of the Canva Team as shown in the Canva UI.',
    jsonSchemaExamples: ['Acme Corporation'],
  }),
  external: Schema.Boolean.annotate({
    description:
      "Is the user making the API call (the authenticated user) from the Canva Team shown?\n\n- When `true`, the user isn't in the Canva Team shown.\n- When `false`, the user is in the Canva Team shown.",
  }),
}).annotate({
  description:
    "Metadata for the Canva Team, consisting of the Team ID,\ndisplay name, and whether it's an external Canva Team.",
})

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const UserProfileSchema = Schema.Struct({
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user as shown in the Canva UI.',
      jsonSchemaExamples: ['Jane Doe'],
    }),
  ),
}).annotate({
  description: 'Profile for the user, consisting of the display name and other attributes.',
})

export type UserProfile = Schema.Schema.Type<typeof UserProfileSchema>

export const UsersMeResponseSchema = Schema.Struct({ team_user: TeamUserSummarySchema })

export type UsersMeResponse = Schema.Schema.Type<typeof UsersMeResponseSchema>

export const UserProfileResponseSchema = Schema.Struct({ profile: UserProfileSchema })

export type UserProfileResponse = Schema.Schema.Type<typeof UserProfileResponseSchema>

export const GetUserCapabilitiesResponseSchema = Schema.Struct({
  capabilities: Schema.optionalKey(Schema.Array(CapabilitySchema)),
})

export type GetUserCapabilitiesResponse = Schema.Schema.Type<
  typeof GetUserCapabilitiesResponseSchema
>

export const ShareActionSchema = Schema.Struct({
  message: Schema.String.annotate({
    description:
      'The optional message users can include when sharing something with another\nuser using the Canva UI.',
    jsonSchemaExamples: ['Check this out!'],
  }),
}).annotate({ description: 'Metadata about the share event.' })

export type ShareAction = Schema.Schema.Type<typeof ShareActionSchema>

export const ShareDesignNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('share_design').annotate({ jsonSchemaExamples: ['share_design'] }),
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
  share_url: Schema.String.annotate({
    description:
      'A URL that the user who receives the notification can use to access the shared design.',
    jsonSchemaExamples: [
      'https://www.canva.com/api/action?token=zWiz3GqRaWVkolwSgfBa9sKbsKgfHAoxv_mjs-mlX2M',
    ],
  }),
  share: Schema.optionalKey(ShareActionSchema),
}).annotate({ description: 'The notification content for when someone shares a design.' })

export type ShareDesignNotificationContent = Schema.Schema.Type<
  typeof ShareDesignNotificationContentSchema
>

export const ShareFolderNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('share_folder').annotate({ jsonSchemaExamples: ['share_folder'] }),
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  folder: FolderSummarySchema,
  share: Schema.optionalKey(ShareActionSchema),
}).annotate({ description: 'The notification content for when someone shares a folder.' })

export type ShareFolderNotificationContent = Schema.Schema.Type<
  typeof ShareFolderNotificationContentSchema
>

export const CommentNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('comment').annotate({ jsonSchemaExamples: ['comment'] }),
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
  comment_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL to the design, focused on the new comment.\n\nThe `comment_url` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
      jsonSchemaExamples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
      jsonSchemaDeprecated: true,
    }),
  ),
  comment: Schema.optionalKey(CommentEventDeprecatedSchema),
  comment_event: Schema.optionalKey(CommentEventSchema),
}).annotate({ description: 'The notification content for when someone comments on a design.' })

export type CommentNotificationContent = Schema.Schema.Type<typeof CommentNotificationContentSchema>

export const DesignAccessRequestedNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('design_access_requested').annotate({
    jsonSchemaExamples: ['design_access_requested'],
  }),
  triggering_user: TeamUserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
  grant_access_url: Schema.String.annotate({
    description:
      'A URL, which is scoped only to the user that can grant the requested access to the\ndesign, that approves the requested access.',
    jsonSchemaExamples: [
      'https://www.canva.com/api/action?token=OosRN8M_eO2-QbLpUmP5JCwTMSXWfadtQYWuj9WKzoE',
    ],
  }),
}).annotate({
  description: 'The notification content for when someone requests access to a design.',
})

export type DesignAccessRequestedNotificationContent = Schema.Schema.Type<
  typeof DesignAccessRequestedNotificationContentSchema
>

export const ApprovalRequestActionSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The message included by the user when requesting a design approval.',
      jsonSchemaExamples: ['LGTM!'],
    }),
  ),
}).annotate({ description: 'Metadata about the design approval request.' })

export type ApprovalRequestAction = Schema.Schema.Type<typeof ApprovalRequestActionSchema>

export const DesignApprovalRequestedNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('design_approval_requested').annotate({
    jsonSchemaExamples: ['design_approval_requested'],
  }),
  triggering_user: UserSchema,
  initial_requesting_user: TeamUserSchema,
  receiving_team_user: TeamUserSchema,
  requested_groups: Schema.Array(GroupSchema),
  design: DesignSummarySchema,
  approve_url: Schema.String.annotate({
    description:
      'A URL, which is scoped only to the user requested to review the design, that links to\nthe design with the approval UI opened.',
    jsonSchemaExamples: [
      'https://canva.com/api/action?token=HZb0lLHaEhNkT1qQrAwoe0-8SqyXUgJ4vnHGvN2rLZ0',
    ],
  }),
  approval_request: ApprovalRequestActionSchema,
}).annotate({
  description:
    'The notification content for when someone requests a user to\n[approve a design](https://www.canva.com/help/get-approval/).',
})

export type DesignApprovalRequestedNotificationContent = Schema.Schema.Type<
  typeof DesignApprovalRequestedNotificationContentSchema
>

export const ApprovalResponseActionSchema = Schema.Struct({
  approved: Schema.Boolean.annotate({
    description:
      'Whether the design was approved. When `true`, the reviewer has approved\nthe design.',
  }),
  ready_to_publish: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the design is ready to publish. When `true`, the design has been approved\nby all reviewers and can be published.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The message included by a user responding to a design approval request.',
    }),
  ),
}).annotate({ description: 'Metadata about the design approval response.' })

export type ApprovalResponseAction = Schema.Schema.Type<typeof ApprovalResponseActionSchema>

export const DesignApprovalResponseNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('design_approval_response').annotate({
    jsonSchemaExamples: ['design_approval_response'],
  }),
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  initial_requesting_user: TeamUserSchema,
  responding_groups: Schema.Array(GroupSchema),
  design: DesignSummarySchema,
  approval_response: ApprovalResponseActionSchema,
}).annotate({
  description: 'The notification content for when someone approves a design or gives feedback.',
})

export type DesignApprovalResponseNotificationContent = Schema.Schema.Type<
  typeof DesignApprovalResponseNotificationContentSchema
>

export const DesignApprovalReviewerInvalidatedNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('design_approval_reviewer_invalidated').annotate({
    jsonSchemaExamples: ['design_approval_reviewer_invalidated'],
  }),
  receiving_team_user: TeamUserSummarySchema,
  design: DesignSummarySchema,
}).annotate({
  description: 'The notification content for when a reviewer in a design is invalidated.',
})

export type DesignApprovalReviewerInvalidatedNotificationContent = Schema.Schema.Type<
  typeof DesignApprovalReviewerInvalidatedNotificationContentSchema
>

export const DesignMentionNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('design_mention').annotate({ jsonSchemaExamples: ['design_mention'] }),
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
}).annotate({
  description:
    'The notification content for when someone mentions a user in a design.\n\nThe link to the design in this notification is valid for 30 days, and can only be opened by\nthe recipient of the notification.',
})

export type DesignMentionNotificationContent = Schema.Schema.Type<
  typeof DesignMentionNotificationContentSchema
>

export const TeamInviteNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('team_invite').annotate({ jsonSchemaExamples: ['team_invite'] }),
  triggering_user: UserSchema,
  receiving_user: UserSchema,
  inviting_team: TeamSchema,
}).annotate({
  description:
    'The notification content for when someone is invited to a\n[Canva team](https://www.canva.com/help/about-canva-for-teams/).',
})

export type TeamInviteNotificationContent = Schema.Schema.Type<
  typeof TeamInviteNotificationContentSchema
>

export const FolderAccessRequestedNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('folder_access_requested').annotate({
    jsonSchemaExamples: ['folder_access_requested'],
  }),
  triggering_user: TeamUserSchema,
  receiving_team_user: TeamUserSchema,
  folder: FolderSummarySchema,
}).annotate({
  description: 'The notification content for when someone requests access to a folder.',
})

export type FolderAccessRequestedNotificationContent = Schema.Schema.Type<
  typeof FolderAccessRequestedNotificationContentSchema
>

export const SuggestionNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('suggestion'),
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
  suggestion_event_type: SuggestionEventTypeSchema,
}).annotate({
  description:
    'The notification content when someone does one of the following actions:\n\n - Suggests edits to a design.\n - Applies or rejects a suggestion.\n - Replies to a suggestion.\n - Mentions a user in a reply to a suggestion.',
})

export type SuggestionNotificationContent = Schema.Schema.Type<
  typeof SuggestionNotificationContentSchema
>

export const NotificationContentSchema = Schema.Union([
  (() => {
    const M0 = ShareDesignNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('share_design') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ShareFolderNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('share_folder') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CommentNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('comment') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DesignAccessRequestedNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design_access_requested') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DesignApprovalRequestedNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design_approval_requested') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DesignApprovalResponseNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design_approval_response') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DesignApprovalReviewerInvalidatedNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design_approval_reviewer_invalidated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DesignMentionNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design_mention') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = TeamInviteNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('team_invite') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = FolderAccessRequestedNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('folder_access_requested') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SuggestionNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('suggestion') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description: 'The notification content object, which contains metadata about the event.',
})

export type NotificationContent = Schema.Schema.Type<typeof NotificationContentSchema>

export const NotificationSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the notification.',
    jsonSchemaExamples: ['eb595730'],
  }),
  created_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the notification was created, as a UNIX timestamp (in seconds\nsince the UNIX epoch).',
      jsonSchemaExamples: [1377396000],
    }),
  content: NotificationContentSchema,
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const AppIdParamsSchema = Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/))
export const BrandTemplateIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/),
)
export const ThreadIdParamsSchema = Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/))
export const ReplyIdParamsSchema = Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/))
export const DesignIdParamsSchema = Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/))
export const TransactionIdParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/),
)
export const PageIndicesParameterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
        ).check(Schema.isMaxLength(4)),
      ),
    ).annotate({ jsonSchemaExamples: [[2, 3, 4]] }),
  ),
)
export const ExportIdParamsSchema = Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/))
export const FileIdParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/),
)
export const FolderIdParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/),
)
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignAnalyticsResponseSchema),
})

export const getV1DesignsDesignIdAnalyticsViewersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      link_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
          jsonSchemaExamples: ['hddb98a3716'],
        }),
      ),
      first_viewed_after: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [1745452800] }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ jsonSchemaExamples: [50] }),
      continuation: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignAnalyticsViewersResponseSchema),
})

export const getV1DesignsDesignIdAnalyticsViewsOverTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [1745452800] }),
      ),
      end_time: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [1748044800] }),
      ),
      timezone: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('+00:00')),
      ).annotate({ jsonSchemaExamples: ['600'] }),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ jsonSchemaExamples: [50] }),
      continuation: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignAnalyticsViewsOverTimeResponseSchema),
})

export const postV1DesignsDesignIdAnalyticsPageViewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(GetDesignAnalyticsPageViewsRequestSchema),
  response: Schema.toStandardSchemaV1(GetDesignAnalyticsPageViewsResponseSchema),
})

export const getV1DesignsDesignIdAnalyticsLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ jsonSchemaExamples: [50] }),
      continuation: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignAnalyticsLinksResponseSchema),
})

export const getV1AppsAppIdJwksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ appId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetAppJwksResponseSchema),
})

export const getV1AssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ assetId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetAssetResponseSchema),
})

export const deleteV1AssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ assetId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
})

export const patchV1AssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ assetId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAssetRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateAssetResponseSchema),
})

export const postV1AssetUploadsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CreateAssetUploadJobResponseSchema),
})

export const getV1AssetUploadsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetAssetUploadJobResponseSchema),
})

export const postV1UrlAssetUploadsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateUrlAssetUploadJobRequestSchema),
  response: Schema.toStandardSchemaV1(CreateUrlAssetUploadJobResponseSchema),
})

export const getV1UrlAssetUploadsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetUrlAssetUploadJobResponseSchema),
})

export const postV1AutofillsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateDesignAutofillJobRequestSchema),
  response: Schema.toStandardSchemaV1(CreateDesignAutofillJobResponseSchema),
})

export const getV1AutofillsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignAutofillJobResponseSchema),
})

export const getV1BrandTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      continuation: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      ownership: Schema.Literals(['any', 'owned', 'shared']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('any')),
      ),
      sort_by: Schema.Literals([
        'relevance',
        'modified_descending',
        'modified_ascending',
        'title_descending',
        'title_ascending',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
      dataset: Schema.Literals(['any', 'non_empty']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('any')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBrandTemplatesResponseSchema),
})

export const postV1BrandTemplatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PublishBrandTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(PublishBrandTemplateResponseSchema),
})

export const getV1BrandTemplatesBrandTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      brandTemplateId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBrandTemplateResponseSchema),
})

export const getV1BrandTemplatesBrandTemplateIdDatasetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      brandTemplateId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBrandTemplateDatasetResponseSchema),
})

export const postV1CommentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateCommentRequestSchema),
  response: Schema.toStandardSchemaV1(CreateCommentResponseSchema),
})

export const getV1DesignsDesignIdCommentsThreadIdRepliesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
      threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ description: 'The number of replies to return.' }),
      continuation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRepliesResponseSchema),
})

export const postV1DesignsDesignIdCommentsThreadIdRepliesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
      threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateReplyV2RequestSchema),
  response: Schema.toStandardSchemaV1(CreateReplyV2ResponseSchema),
})

export const getV1DesignsDesignIdCommentsThreadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
      threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetThreadResponseSchema),
})

export const getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
      threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
      replyId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetReplyResponseSchema),
})

export const postV1DesignsDesignIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(CreateThreadRequestSchema),
  response: Schema.toStandardSchemaV1(CreateThreadResponseSchema),
})

export const getV1ConnectKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetSigningPublicKeysResponseSchema),
})

export const getV1DesignsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
      continuation: Schema.optionalKey(Schema.String),
      ownership: Schema.Literals(['any', 'owned', 'shared']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('any')),
      ),
      sort_by: Schema.Literals([
        'relevance',
        'modified_descending',
        'modified_ascending',
        'title_descending',
        'title_ascending',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetListDesignResponseSchema),
})

export const postV1DesignsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateDesignRequestSchema),
  response: Schema.toStandardSchemaV1(CreateDesignResponseSchema),
})

export const getV1DesignsDesignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignResponseSchema),
})

export const getV1DesignsDesignIdPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignPagesResponseSchema),
})

export const getV1DesignsDesignIdExportFormatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignExportFormatsResponseSchema),
})

export const getV1DesignsDesignIdDatasetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignDatasetResponseSchema),
})

export const postV1PrintPartnerDesignsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePrintPartnerDesignRequestSchema),
  response: Schema.toStandardSchemaV1(CreatePrintPartnerDesignResponseSchema),
})

export const getV1PrintPartnerDesignsDesignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bleed: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(150000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(3000))),
      min_pages: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ),
      ),
      max_pages: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPrintPartnerDesignResponseSchema),
})

export const postV1GenerationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateDesignGenerationJobRequestV2Schema),
  response: Schema.toStandardSchemaV1(CreateDesignGenerationJobResponseV2Schema),
})

export const getV1GenerationsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
        jsonSchemaExamples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignGenerationJobResponseV2Schema),
})

export const postV1ImportsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CreateDesignImportJobResponseSchema),
})

export const getV1ImportsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignImportJobResponseSchema),
})

export const postV1UrlImportsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateUrlImportJobRequestSchema),
  response: Schema.toStandardSchemaV1(CreateUrlImportJobResponseSchema),
})

export const getV1UrlImportsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetUrlImportJobResponseSchema),
})

export const postV1ImageToDesignImportsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateImageToDesignImportJobRequestSchema),
  response: Schema.toStandardSchemaV1(CreateImageToDesignImportJobResponseSchema),
})

export const getV1ImageToDesignImportsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetImageToDesignImportJobResponseSchema),
})

export const postV1ExportsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateDesignExportJobRequestSchema),
  response: Schema.toStandardSchemaV1(CreateDesignExportJobResponseSchema),
})

export const postV1PrintPartnerExportsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePrintPartnerDesignExportJobRequestSchema),
  response: Schema.toStandardSchemaV1(CreatePrintPartnerDesignExportJobResponseSchema),
})

export const getV1ExportsExportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ exportId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignExportJobResponseSchema),
})

export const getV1FoldersFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetFolderResponseSchema),
})

export const deleteV1FoldersFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
})

export const patchV1FoldersFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateFolderRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateFolderResponseSchema),
})

export const getV1FoldersFolderIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      continuation: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ description: 'The number of folder items to return.' }),
      item_types: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(FolderItemTypeSchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['design', 'folder', 'image']))),
      sort_by: Schema.Literals([
        'created_ascending',
        'created_descending',
        'modified_ascending',
        'modified_descending',
        'title_ascending',
        'title_descending',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('modified_descending'))),
      pin_status: Schema.Literals(['any', 'pinned'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('any')))
        .annotate({ description: 'Filter folder items by their pinned status.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFolderItemsResponseSchema),
})

export const postV1FoldersMoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MoveFolderItemRequestSchema),
})

export const postV1FoldersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateFolderRequestSchema),
  response: Schema.toStandardSchemaV1(CreateFolderResponseSchema),
})

export const postV1ImageGenerationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateImageGenerationJobRequestSchema),
  response: Schema.toStandardSchemaV1(CreateImageGenerationJobResponseSchema),
})

export const getV1ImageGenerationsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetImageGenerationJobResponseSchema),
})

export const postV1ImageTransformationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateImageTransformationJobRequestSchema),
  response: Schema.toStandardSchemaV1(CreateImageTransformationJobResponseSchema),
})

export const getV1ImageTransformationsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetImageTransformationJobResponseSchema),
})

export const postV1MergesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateDesignMergeJobRequestSchema),
  response: Schema.toStandardSchemaV1(CreateDesignMergeJobResponseSchema),
})

export const getV1MergesJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
        jsonSchemaExamples: ['a7by3wd-abc123'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignMergeJobResponseSchema),
})

export const postV1OauthTokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(ExchangeAccessTokenRequestSchema),
  response: Schema.toStandardSchemaV1(ExchangeAccessTokenResponseSchema),
})

export const postV1OauthIntrospectHandler = defineHandler({
  form: Schema.toStandardSchemaV1(IntrospectTokenRequestSchema),
  response: Schema.toStandardSchemaV1(IntrospectTokenResponseSchema),
})

export const postV1OauthRevokeHandler = defineHandler({
  form: Schema.toStandardSchemaV1(RevokeTokensRequestSchema),
  response: Schema.toStandardSchemaV1(RevokeTokensResponseSchema),
})

export const getV1OidcJwksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(JsonWebKeySetSchema),
})

export const getV1OidcUserinfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserInfoResponseSchema),
})

export const postV1ResizesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateDesignResizeJobRequestSchema),
  response: Schema.toStandardSchemaV1(CreateDesignResizeJobResponseSchema),
})

export const getV1ResizesJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(GetDesignResizeJobResponseSchema),
})

export const getV1UsersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UsersMeResponseSchema),
})

export const getV1UsersMeCapabilitiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetUserCapabilitiesResponseSchema),
})

export const getV1UsersMeProfileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserProfileResponseSchema),
})
