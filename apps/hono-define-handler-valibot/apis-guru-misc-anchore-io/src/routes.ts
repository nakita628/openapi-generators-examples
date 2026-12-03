import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessCredentialSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(v.string(), v.description('The timestamp of creation of the credential')),
    ),
    type: v.pipe(v.literal('password'), v.description('The type of credential')),
    value: v.pipe(v.string(), v.description('The credential value (e.g. the password)')),
  }),
  v.description(
    "A login credential mapped to a user identity. For password credentials, the username to present for Basic auth is the user's username from the user record",
  ),
)

export type AccessCredential = v.InferOutput<typeof AccessCredentialSchema>

export const AccountSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the account was created'),
      ),
    ),
    email: v.optional(
      v.pipe(v.string(), v.description('Optional email address associated with the account')),
    ),
    last_updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp of the last update to the account metadata itself (not users or creds)',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('The account identifier, not updatable after creation')),
    state: v.optional(
      v.pipe(
        v.picklist(['enabled', 'disabled', 'deleting']),
        v.description(
          'State of the account. Disabled accounts prevent member users from logging in, deleting accounts are disabled and pending deletion and will be removed once all owned resources are garbage collected by the system',
        ),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['user', 'admin', 'service']),
        v.description(
          "The user type (admin vs user). If not specified in a POST request, 'user' is default",
        ),
      ),
    ),
  }),
  v.description('Account information'),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountCreationRequestSchema = v.pipe(
  v.object({
    email: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/,
          ),
        ),
        v.description('An optional email to associate with the account for contact purposes'),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)),
      v.description(
        'The account name to use. This will identify the account and must be globally unique in the system.',
      ),
    ),
  }),
  v.description('An account to create/add to the system. If already exists will return 400.'),
)

export type AccountCreationRequest = v.InferOutput<typeof AccountCreationRequestSchema>

export const AccountListSchema = v.array(AccountSchema)

export type AccountList = v.InferOutput<typeof AccountListSchema>

export const AccountStatusSchema = v.pipe(
  v.partial(
    v.object({
      state: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the account'),
      ),
    }),
  ),
  v.description('A summary of account status'),
)

export type AccountStatus = v.InferOutput<typeof AccountStatusSchema>

export const AnalysisArchiveAddResultSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(v.string(), v.description('Details on the status, e.g. the error message')),
      digest: v.pipe(v.string(), v.description('The image digest requested to be added')),
      status: v.pipe(
        v.picklist(['archived', 'archiving', 'error']),
        v.description(
          "The status of the archive add operation. Typically either 'archived' or 'error'",
        ),
      ),
    }),
  ),
  v.description('The result of adding a single digest to the archive'),
)

export type AnalysisArchiveAddResult = v.InferOutput<typeof AnalysisArchiveAddResultSchema>

export const AddAnalysisArchiveResultSchema = v.pipe(
  v.array(AnalysisArchiveAddResultSchema),
  v.description('List of analysis archive add results'),
)

export type AddAnalysisArchiveResult = v.InferOutput<typeof AddAnalysisArchiveResultSchema>

export const ImageSelectorSchema = v.pipe(
  v.partial(
    v.object({
      registry: v.pipe(
        v.string(),
        v.description(
          'The registry section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "docker.io"',
        ),
      ),
      repository: v.pipe(
        v.string(),
        v.description(
          'The repository section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "anchore/anchore-engine"',
        ),
      ),
      tag: v.pipe(
        v.string(),
        v.description(
          'The tag-only section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "latest"',
        ),
      ),
    }),
  ),
  v.description(
    'A set of selection criteria to match an image by a tagged pullstring based on its components, with regex support in each field',
  ),
)

export type ImageSelector = v.InferOutput<typeof ImageSelectorSchema>

export const AnalysisArchiveTransitionRuleExcludeSchema = v.pipe(
  v.object({
    expiration_days: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), -1),
      v.description('How long the image selected will be excluded from the archive transition'),
    ),
    selector: v.optional(ImageSelectorSchema),
  }),
  v.description('Which Images to exclude from auto-archiving logic'),
)

export type AnalysisArchiveTransitionRuleExclude = v.InferOutput<
  typeof AnalysisArchiveTransitionRuleExcludeSchema
>

export const AnalysisArchiveTransitionRuleSchema = v.pipe(
  v.object({
    analysis_age_days: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Matches if the analysis is strictly older than this number of days'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    exclude: v.optional(AnalysisArchiveTransitionRuleExcludeSchema),
    last_updated: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    max_images_per_account: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'This is the maximum number of image analyses an account can have. Can only be set on system_global rules',
        ),
      ),
    ),
    rule_id: v.optional(v.pipe(v.string(), v.description('Unique identifier for archive rule'))),
    selector: v.optional(ImageSelectorSchema),
    system_global: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True if the rule applies to all accounts in the system. This is only available to admin users to update/modify, but all users with permission to list rules can see them',
        ),
      ),
    ),
    tag_versions_newer: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of images mapped to the tag that are newer'),
      ),
    ),
    transition: v.pipe(
      v.picklist(['archive', 'delete']),
      v.description(
        'The type of transition to make. If "archive", then archive an image from the working set and remove it from the working set. If "delete", then match against archived images and delete from the archive if match.',
      ),
    ),
  }),
  v.description('A rule for auto-archiving image analysis by time and/or tag-history'),
)

export type AnalysisArchiveTransitionRule = v.InferOutput<
  typeof AnalysisArchiveTransitionRuleSchema
>

export const AnalysisArchiveRulesSchema = v.pipe(
  v.array(AnalysisArchiveTransitionRuleSchema),
  v.description(
    'Rule set for automatic archiving of system objects and flushing of archived objects (permament delete).',
  ),
)

export type AnalysisArchiveRules = v.InferOutput<typeof AnalysisArchiveRulesSchema>

export const AnalysisArchiveRulesSummarySchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of rules for this account'),
      ),
      last_updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The newest last_updated timestamp from the set of rules'),
      ),
    }),
  ),
  v.description('Summary of the transition rule set'),
)

export type AnalysisArchiveRulesSummary = v.InferOutput<typeof AnalysisArchiveRulesSummarySchema>

export const AnalysisArchiveSourceSchema = v.pipe(
  v.nullable(
    v.object({
      digest: v.pipe(
        v.pipe(v.string(), v.regex(/^sha256:[a-fA-F0-9]{64}$/)),
        v.description(
          'The image digest identify the analysis. Archived analyses are based on digest, tag records are restored as analysis is restored.',
        ),
      ),
    }),
  ),
  v.description(
    'An image reference in the analysis archive for the purposes of loading analysis from the archive into th working set',
  ),
)

export type AnalysisArchiveSource = v.InferOutput<typeof AnalysisArchiveSourceSchema>

export const AnalysisArchiveSummarySchema = v.pipe(
  v.partial(
    v.object({
      last_updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp of the most recent archived image'),
      ),
      total_data_bytes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The total sum of all the bytes stored to the backing storage. Accounts for anchore-applied compression, but not compression by the underlying storage system.',
        ),
      ),
      total_image_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of unique images (digests) in the archive'),
      ),
      total_tag_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of tag records (registry/repo:tag pull strings) in the archive. This may include repeated tags but will always have a unique tag->digest mapping per record.',
        ),
      ),
    }),
  ),
  v.description(
    'A summarization of the analysis archive, including size, counts, etc. This archive stores image analysis only, never the actual image content or layers.',
  ),
)

export type AnalysisArchiveSummary = v.InferOutput<typeof AnalysisArchiveSummarySchema>

export const AnalysisArchiveTransitionHistorySchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      imageDigest: v.string(),
      last_updated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      rule_id: v.string(),
      transition: v.picklist(['archive', 'delete']),
      transition_task_id: v.pipe(
        v.string(),
        v.description('The task that created & updated this entry'),
      ),
    }),
  ),
  v.description('A rule for auto-archiving image analysis by time and/or tag-history'),
)

export type AnalysisArchiveTransitionHistory = v.InferOutput<
  typeof AnalysisArchiveTransitionHistorySchema
>

export const AnalysisUpdateEvalSchema = v.pipe(
  v.partial(
    v.object({ analysis_status: v.string(), annotations: v.object({}), image_digest: v.string() }),
  ),
  v.description('Evaluation Results for an entity (current or last)'),
)

export type AnalysisUpdateEval = v.InferOutput<typeof AnalysisUpdateEvalSchema>

export const NotificationBaseSchema = v.pipe(
  v.object({
    created_at: v.optional(v.pipe(v.number(), v.integer())),
    dataId: v.optional(v.string()),
    last_updated: v.optional(v.pipe(v.number(), v.integer())),
    max_tries: v.optional(v.pipe(v.number(), v.integer())),
    queueId: v.optional(v.string()),
    record_state_key: v.optional(v.string(), 'active'),
    record_state_val: v.optional(v.nullable(v.string())),
    tries: v.optional(v.pipe(v.number(), v.integer())),
    userId: v.optional(v.string()),
  }),
  v.description('base object for Notifications (every notification has this basic structure)'),
)

export type NotificationBase = v.InferOutput<typeof NotificationBaseSchema>

export const BaseNotificationDataSchema = v.pipe(
  v.partial(
    v.object({
      notification_type: v.string(),
      notification_user: v.string(),
      notification_user_email: v.string(),
    }),
  ),
  v.description('Every notification has a payload, which follows this basic structure'),
)

export type BaseNotificationData = v.InferOutput<typeof BaseNotificationDataSchema>

export const GenericNotificationPayloadSchema = v.pipe(
  v.partial(
    v.object({
      notificationId: v.string(),
      subscription_key: v.string(),
      subscription_type: v.string(),
      userId: v.string(),
    }),
  ),
  v.description('Parent class for Notification Payloads'),
)

export type GenericNotificationPayload = v.InferOutput<typeof GenericNotificationPayloadSchema>

export const AnalysisUpdateNotificationPayloadSchema = v.intersect([
  GenericNotificationPayloadSchema,
  v.partial(
    v.object({
      annotations: v.pipe(
        v.nullable(v.object({})),
        v.description('List of Corresponding Image Annotations'),
      ),
      curr_eval: AnalysisUpdateEvalSchema,
      last_eval: AnalysisUpdateEvalSchema,
    }),
  ),
])

export type AnalysisUpdateNotificationPayload = v.InferOutput<
  typeof AnalysisUpdateNotificationPayloadSchema
>

export const AnalysisUpdateNotificationDataSchema = v.intersect([
  BaseNotificationDataSchema,
  v.partial(v.object({ notification_payload: AnalysisUpdateNotificationPayloadSchema })),
])

export type AnalysisUpdateNotificationData = v.InferOutput<
  typeof AnalysisUpdateNotificationDataSchema
>

export const AnalysisUpdateNotificationSchema = v.intersect([
  NotificationBaseSchema,
  v.pipe(
    v.partial(v.object({ data: AnalysisUpdateNotificationDataSchema })),
    v.description('The Notification Object definition for Tag Update Notifications'),
  ),
])

export type AnalysisUpdateNotification = v.InferOutput<typeof AnalysisUpdateNotificationSchema>

export const AnchoreErrorCodeSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description of the error code')),
      name: v.pipe(v.string(), v.description('Error code name')),
    }),
  ),
  v.description('A description of an anchore error code (name, description)'),
)

export type AnchoreErrorCode = v.InferOutput<typeof AnchoreErrorCodeSchema>

export const ImageContentSchema = v.pipe(
  v.object({}),
  v.description(
    'A metadata content record for a specific image, containing different content type entries',
  ),
)

export type ImageContent = v.InferOutput<typeof ImageContentSchema>

export const ImageDetailSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dockerfile: v.nullable(v.string()),
      fulldigest: v.pipe(
        v.string(),
        v.description(
          'Full docker-pullable digest string including the registry url and repository necessary get the image',
        ),
      ),
      fulltag: v.pipe(
        v.string(),
        v.description('Full docker-pullable tag string referencing the image'),
      ),
      imageDigest: v.pipe(
        v.string(),
        v.description('The parent Anchore Image record to which this detail maps'),
      ),
      imageId: v.string(),
      last_updated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      registry: v.string(),
      repo: v.string(),
      userId: v.string(),
    }),
  ),
  v.description(
    'A metadata detail record for a specific image. Multiple detail records may map a single catalog image.',
  ),
)

export type ImageDetail = v.InferOutput<typeof ImageDetailSchema>

export const AnchoreImageSchema = v.pipe(
  v.partial(
    v.object({
      analysis_status: v.pipe(
        v.picklist(['not_analyzed', 'analyzing', 'analyzed', 'analysis_failed']),
        v.description('A state value for the current status of the analysis progress of the image'),
      ),
      annotations: v.object({}),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      imageDigest: v.string(),
      image_content: ImageContentSchema,
      image_detail: v.pipe(
        v.array(ImageDetailSchema),
        v.description(
          'Details specific to an image reference and type such as tag and image source',
        ),
      ),
      image_status: v.pipe(
        v.picklist(['active', 'inactive', 'disabled']),
        v.description('State of the image'),
      ),
      last_updated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      record_version: v.pipe(
        v.string(),
        v.description(
          'The version of the record, used for internal schema updates and data migrations.',
        ),
      ),
      userId: v.string(),
    }),
  ),
  v.description(
    'A unique image in the engine. May have multiple tags or references. Unique to an image content across registries or repositories.',
  ),
)

export type AnchoreImage = v.InferOutput<typeof AnchoreImageSchema>

export const AnchoreImageListSchema = v.pipe(
  v.array(AnchoreImageSchema),
  v.description('A list of Anchore Images'),
)

export type AnchoreImageList = v.InferOutput<typeof AnchoreImageListSchema>

export const AnchoreImageTagSummarySchema = v.pipe(
  v.partial(
    v.object({
      analysis_status: v.string(),
      analyzed_at: v.pipe(v.number(), v.integer()),
      created_at: v.pipe(v.number(), v.integer()),
      fulltag: v.string(),
      imageDigest: v.string(),
      imageId: v.string(),
      image_status: v.string(),
      parentDigest: v.string(),
      tag_detected_at: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('A unique image in the engine.'),
)

export type AnchoreImageTagSummary = v.InferOutput<typeof AnchoreImageTagSummarySchema>

export const AnchoreImageTagSummaryListSchema = v.pipe(
  v.array(AnchoreImageTagSummarySchema),
  v.description('a list of AnchoreImageTagSummary objects'),
)

export type AnchoreImageTagSummaryList = v.InferOutput<typeof AnchoreImageTagSummaryListSchema>

export const AnnotationsSchema = v.pipe(
  v.object({}),
  v.description('Simple key/value pairs where the value may be optional'),
)

export type Annotations = v.InferOutput<typeof AnnotationsSchema>

export const ApiErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      detail: v.pipe(
        v.object({}),
        v.description(
          'Details structure for additional information about the error if available. Content and structure will be error specific.',
        ),
      ),
      error_type: v.string(),
      message: v.string(),
    }),
  ),
  v.description('Generic HTTP API error response'),
)

export type ApiErrorResponse = v.InferOutput<typeof ApiErrorResponseSchema>

export const ArchiveSummarySchema = v.pipe(
  v.partial(
    v.object({ images: AnalysisArchiveSummarySchema, rules: AnalysisArchiveRulesSummarySchema }),
  ),
  v.description(
    "A summarization of the available archives, a place to for long-term storage of audit, analysis, or other data to remove it from the system's working set but keep it available.",
  ),
)

export type ArchiveSummary = v.InferOutput<typeof ArchiveSummarySchema>

export const TagEntrySchema = v.pipe(
  v.partial(
    v.object({
      detected_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp at which the Anchore Engine detected this tag was mapped to the image digest. Does not necessarily indicate when the tag was actually pushed to the registry.',
        ),
      ),
      pullstring: v.pipe(
        v.string(),
        v.description('The pullable string for the tag. E.g. "docker.io/library/node:latest"'),
      ),
      registry: v.pipe(
        v.string(),
        v.description('The registry hostname:port section of the pull string'),
      ),
      repository: v.pipe(v.string(), v.description('The repository section of the pull string')),
      tag: v.pipe(v.string(), v.description('The tag-only section of the pull string')),
    }),
  ),
  v.description('A docker-pullable tag value as well as deconstructed components'),
)

export type TagEntry = v.InferOutput<typeof TagEntrySchema>

export const ArchivedAnalysisSchema = v.partial(
  v.object({
    analyzed_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    annotations: v.pipe(
      v.object({}),
      v.description('User provided annotations as key-value pairs'),
    ),
    archive_size_bytes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The size, in bytes, of the analysis archive file'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    imageDigest: v.pipe(
      v.string(),
      v.description(
        'The image digest (digest of the manifest describing the image, per docker spec)',
      ),
    ),
    image_detail: v.pipe(
      v.array(TagEntrySchema),
      v.description('List of tags associated with the image digest'),
    ),
    last_updated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    parentDigest: v.pipe(
      v.string(),
      v.description('The digest of a parent manifest (for manifest-list images)'),
    ),
    status: v.pipe(
      v.picklist(['archiving', 'archived', 'deleting', 'deleted']),
      v.description('The archival status'),
    ),
  }),
)

export type ArchivedAnalysis = v.InferOutput<typeof ArchivedAnalysisSchema>

export const ArchivedAnalysesSchema = v.pipe(
  v.array(ArchivedAnalysisSchema),
  v.description('List of archived analyses'),
)

export type ArchivedAnalyses = v.InferOutput<typeof ArchivedAnalysesSchema>

export const CVSSV2ScoresSchema = v.partial(
  v.object({
    base_score: v.nullable(v.number()),
    exploitability_score: v.nullable(v.number()),
    impact_score: v.nullable(v.number()),
  }),
)

export type CVSSV2Scores = v.InferOutput<typeof CVSSV2ScoresSchema>

export const CVSSV3ScoresSchema = v.partial(
  v.object({
    base_score: v.nullable(v.number()),
    exploitability_score: v.nullable(v.number()),
    impact_score: v.nullable(v.number()),
  }),
)

export type CVSSV3Scores = v.InferOutput<typeof CVSSV3ScoresSchema>

export const ContentFilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.array(
        v.partial(
          v.object({
            filename: v.string(),
            gid: v.pipe(v.number(), v.integer()),
            linkdest: v.nullable(v.string()),
            mode: v.string(),
            sha256: v.nullable(v.string()),
            size: v.pipe(v.number(), v.integer()),
            type: v.string(),
            uid: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      content_type: v.string(),
      imageDigest: v.string(),
    }),
  ),
  v.description('File content listings from images'),
)

export type ContentFilesResponse = v.InferOutput<typeof ContentFilesResponseSchema>

export const ContentJAVAPackageResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.array(
        v.partial(
          v.object({
            cpes: v.pipe(
              v.array(v.string()),
              v.description(
                'A list of Common Platform Enumerations that may uniquely identify the package',
              ),
            ),
            'implementation-version': v.string(),
            location: v.string(),
            'maven-version': v.string(),
            origin: v.string(),
            package: v.string(),
            'specification-version': v.string(),
            type: v.string(),
          }),
        ),
      ),
      content_type: v.string(),
      imageDigest: v.string(),
    }),
  ),
  v.description('Java package content listings from images'),
)

export type ContentJAVAPackageResponse = v.InferOutput<typeof ContentJAVAPackageResponseSchema>

export const MalwareScanSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(v.boolean(), v.description('Indicates if the scanner is enabled')),
      findings: v.array(
        v.partial(
          v.object({
            path: v.pipe(v.string(), v.description("A path for a file in the image's rootfs")),
            signature: v.pipe(v.string(), v.description('The malware signature found at the path')),
          }),
        ),
      ),
      metadata: v.pipe(
        v.object({}),
        v.description('Open schema for scanner-specific metadata related to the scan result'),
      ),
      scanner: v.pipe(
        v.string(),
        v.description('The name of the scanner that produced the finding'),
      ),
    }),
  ),
  v.description('A single scan from a scanner'),
)

export type MalwareScan = v.InferOutput<typeof MalwareScanSchema>

export const ContentMalwareResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.array(MalwareScanSchema),
        v.description('List of malware scan results, one per scanner configured to run'),
      ),
      content_type: v.string(),
      imageDigest: v.string(),
    }),
  ),
  v.description('Malware listing response'),
)

export type ContentMalwareResponse = v.InferOutput<typeof ContentMalwareResponseSchema>

export const ContentPackageResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.array(
        v.partial(
          v.object({
            cpes: v.pipe(
              v.array(v.string()),
              v.description(
                'A list of Common Platform Enumerations that may uniquely identify the package',
              ),
            ),
            license: v.pipe(
              v.string(),
              v.description("Deprecated in favor of the 'licenses' field\""),
            ),
            licenses: v.array(v.string()),
            location: v.string(),
            origin: v.string(),
            package: v.string(),
            size: v.string(),
            type: v.string(),
            version: v.string(),
          }),
        ),
      ),
      content_type: v.string(),
      imageDigest: v.string(),
    }),
  ),
  v.description('Package content listings from images'),
)

export type ContentPackageResponse = v.InferOutput<typeof ContentPackageResponseSchema>

export const ContentResponseSchema = v.pipe(
  v.partial(
    v.object({ content: v.array(v.object({})), content_type: v.string(), imageDigest: v.string() }),
  ),
  v.description('Generic wrapper for content listings from images'),
)

export type ContentResponse = v.InferOutput<typeof ContentResponseSchema>

export const CredentialListSchema = v.array(AccessCredentialSchema)

export type CredentialList = v.InferOutput<typeof CredentialListSchema>

export const DeleteImageResponseSchema = v.pipe(
  v.object({
    detail: v.optional(v.string()),
    digest: v.string(),
    status: v.pipe(
      v.picklist(['not_found', 'deleting', 'delete_failed']),
      v.description('Current status of the image deletion'),
    ),
  }),
  v.description('Image deletion response containing status and details'),
)

export type DeleteImageResponse = v.InferOutput<typeof DeleteImageResponseSchema>

export const DeleteImageResponseListSchema = v.pipe(
  v.array(DeleteImageResponseSchema),
  v.description('A list of delete image responses'),
)

export type DeleteImageResponseList = v.InferOutput<typeof DeleteImageResponseListSchema>

export const EventDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('The message associated with the event type')),
      name: v.pipe(
        v.string(),
        v.description(
          'The event type. The last component of the fully-qualified event_type (category.subcategory.event)',
        ),
      ),
      resource_type: v.pipe(
        v.string(),
        v.description('The type of resource this event is generated from'),
      ),
      type: v.pipe(
        v.string(),
        v.description('The fully qualified event type as would be seen in the event payload'),
      ),
    }),
  ),
  v.description('A description of an event type'),
)

export type EventDescription = v.InferOutput<typeof EventDescriptionSchema>

export const EventSubcategorySchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      events: v.array(EventDescriptionSchema),
      name: v.string(),
    }),
  ),
  v.description('A collection of events related to each other'),
)

export type EventSubcategory = v.InferOutput<typeof EventSubcategorySchema>

export const EventCategorySchema = v.pipe(
  v.partial(
    v.object({
      category: v.string(),
      description: v.string(),
      subcategories: v.array(EventSubcategorySchema),
    }),
  ),
  v.description('A collection of event subcategories'),
)

export type EventCategory = v.InferOutput<typeof EventCategorySchema>

export const EventResponseSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      event: v.partial(
        v.object({
          category: v.string(),
          details: v.object({}),
          level: v.string(),
          message: v.string(),
          resource: v.partial(v.object({ id: v.string(), type: v.string(), user_id: v.string() })),
          source: v.partial(
            v.object({
              base_url: v.string(),
              hostid: v.string(),
              request_id: v.string(),
              servicename: v.string(),
            }),
          ),
          timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          type: v.string(),
        }),
      ),
      generated_uuid: v.string(),
    }),
  ),
  v.description(
    'A record of occurance of an asynchronous event triggered either by system or by user activity',
  ),
)

export type EventResponse = v.InferOutput<typeof EventResponseSchema>

export const EventTypesListSchema = v.pipe(
  v.array(EventCategorySchema),
  v.description('Array of EventCategory objects'),
)

export type EventTypesList = v.InferOutput<typeof EventTypesListSchema>

export const EventsListSchema = v.pipe(
  v.partial(
    v.object({
      item_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of events in this page'),
      ),
      next_page: v.pipe(
        v.boolean(),
        v.description('Boolean flag, True indicates there are more events and False otherwise'),
      ),
      page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Page number of this result set'),
      ),
      results: v.pipe(v.array(EventResponseSchema), v.description('List of events')),
    }),
  ),
  v.description('Response envelope for paginated listing of events'),
)

export type EventsList = v.InferOutput<typeof EventsListSchema>

export const FeedGroupMetadataSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    last_sync: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    record_count: v.pipe(v.number(), v.integer()),
  }),
)

export type FeedGroupMetadata = v.InferOutput<typeof FeedGroupMetadataSchema>

export const FeedMetadataSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the metadata record was created in engine (first seen on source)'),
      ),
      groups: v.array(FeedGroupMetadataSchema),
      last_full_sync: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      name: v.pipe(v.string(), v.description('name of the feed')),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the metadata was last updated'),
      ),
    }),
  ),
  v.description(
    'Metadata on a single feed based on what the engine finds from querying the endpoints',
  ),
)

export type FeedMetadata = v.InferOutput<typeof FeedMetadataSchema>

export const GroupSyncResultSchema = v.partial(
  v.object({
    group: v.pipe(v.string(), v.description('The name of the group')),
    status: v.picklist(['success', 'failure']),
    total_time_seconds: v.pipe(
      v.number(),
      v.description('The duration of the group sync in seconds'),
    ),
    updated_image_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The number of images updated by the this group sync, across all accounts. This is typically only non-zero for vulnerability feeds which update images' vulnerability results during the sync.",
      ),
    ),
    updated_record_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of feed data records synced down as either updates or new records'),
    ),
  }),
)

export type GroupSyncResult = v.InferOutput<typeof GroupSyncResultSchema>

export const FeedSyncResultSchema = v.pipe(
  v.partial(
    v.object({
      feed: v.pipe(v.string(), v.description('The name of the feed synced')),
      groups: v.pipe(v.array(GroupSyncResultSchema), v.description('Array of group sync results')),
      status: v.pipe(
        v.picklist(['success', 'failure']),
        v.description('The result of the sync operations, either co'),
      ),
      total_time_seconds: v.pipe(
        v.number(),
        v.description(
          'The duratin, in seconds, of the sync of the feed, the sum of all the group syncs',
        ),
      ),
    }),
  ),
  v.description('The result of a sync of a single feed'),
)

export type FeedSyncResult = v.InferOutput<typeof FeedSyncResultSchema>

export const FeedSyncResultsSchema = v.pipe(
  v.array(FeedSyncResultSchema),
  v.description(
    'An array of feed sync summaries representing the result of an explicit feed sync operation',
  ),
)

export type FeedSyncResults = v.InferOutput<typeof FeedSyncResultsSchema>

export const RegexContentMatchSchema = v.pipe(
  v.partial(
    v.object({
      lines: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('A list of line numbers in the file that matched the regex'),
      ),
      name: v.pipe(v.string(), v.description('The name associated with the regular expression')),
      regex: v.pipe(v.string(), v.description('The regular expression used for the match')),
    }),
  ),
  v.description('Match of a named regex on a file'),
)

export type RegexContentMatch = v.InferOutput<typeof RegexContentMatchSchema>

export const FileContentSearchResultSchema = v.pipe(
  v.partial(v.object({ matches: v.array(RegexContentMatchSchema), path: v.string() })),
  v.description('The retrieved file entry including content (b64 encoded)'),
)

export type FileContentSearchResult = v.InferOutput<typeof FileContentSearchResultSchema>

export const FileContentSearchListSchema = v.pipe(
  v.array(FileContentSearchResultSchema),
  v.description('Simple array of RetrievedFileMetadata objects'),
)

export type FileContentSearchList = v.InferOutput<typeof FileContentSearchListSchema>

export const TriggerParamSpecSchema = v.partial(
  v.object({
    description: v.string(),
    example: v.pipe(
      v.nullable(v.string()),
      v.description(
        'An example value for the parameter (encoded as a string if the parameter is an object or list type)',
      ),
    ),
    name: v.pipe(v.string(), v.description('Parameter name as it appears in policy document')),
    required: v.pipe(v.boolean(), v.description('Is this a required parameter or optional')),
    state: v.pipe(
      v.picklist(['active', 'deprecated', 'eol']),
      v.description('State of the trigger parameter'),
    ),
    superceded_by: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of another trigger that supercedes this on functionally if this is deprecated',
      ),
    ),
    validator: v.pipe(
      v.object({}),
      v.description(
        'If present, a definition for validation of input. Typically a jsonschema object that can be used to validate an input against.',
      ),
    ),
  }),
)

export type TriggerParamSpec = v.InferOutput<typeof TriggerParamSpecSchema>

export const TriggerSpecSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Trigger description for what it tests and when it will fire during evaluation',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the trigger as it would appear in a policy document'),
      ),
      parameters: v.pipe(
        v.array(TriggerParamSpecSchema),
        v.description('The list of parameters that are valid for this trigger'),
      ),
      state: v.pipe(
        v.picklist(['active', 'deprecated', 'eol']),
        v.description('State of the trigger'),
      ),
      superceded_by: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of another trigger that supercedes this on functionally if this is deprecated',
        ),
      ),
    }),
  ),
  v.description('Definition of a trigger and its parameters'),
)

export type TriggerSpec = v.InferOutput<typeof TriggerSpecSchema>

export const GateSpecSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description of the gate')),
      name: v.pipe(v.string(), v.description('Gate name, as it would appear in a policy document')),
      state: v.pipe(
        v.picklist(['active', 'deprecated', 'eol']),
        v.description(
          "State of the gate and transitively all triggers it contains if not 'active'",
        ),
      ),
      superceded_by: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of another trigger that supercedes this on functionally if this is deprecated',
        ),
      ),
      triggers: v.pipe(
        v.array(TriggerSpecSchema),
        v.description('List of the triggers that can fire for this Gate'),
      ),
    }),
  ),
  v.description(
    'A description of the set of gates available in this engine and the triggers and parameters supported',
  ),
)

export type GateSpec = v.InferOutput<typeof GateSpecSchema>

export const ImageAnalysisReferencesSchema = v.pipe(
  v.array(v.pipe(v.string(), v.description('Image digest'))),
  v.description('List of image digests to archive'),
)

export type ImageAnalysisReferences = v.InferOutput<typeof ImageAnalysisReferencesSchema>

export const ImageAnalysisReportSchema = v.pipe(
  v.object({}),
  v.description('Analysis report json to be imported'),
)

export type ImageAnalysisReport = v.InferOutput<typeof ImageAnalysisReportSchema>

export const RegistryDigestSourceSchema = v.pipe(
  v.nullable(
    v.object({
      creation_timestamp_override: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Optional override of the image creation time to support proper tag history construction in cases of out-of-order analysis compared to registry history for the tag',
          ),
        ),
      ),
      dockerfile: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9+\/=]+$/)),
          v.description(
            'Base64 encoded content of the dockerfile used to build the image, if available.',
          ),
        ),
      ),
      pullstring: v.pipe(
        v.string(),
        v.description('A digest-based pullstring (e.g. docker.io/nginx@sha256:123abc)'),
      ),
      tag: v.pipe(
        v.string(),
        v.description(
          'A valid docker tag reference (e.g. docker.io/nginx:latest) that will be associated with the image but not used to pull the image.',
        ),
      ),
    }),
  ),
  v.description(
    'An image reference using a digest in a registry, includes some extra tag and timestamp info in addition to the pull string to allow proper tag history reconstruction.',
  ),
)

export type RegistryDigestSource = v.InferOutput<typeof RegistryDigestSourceSchema>

export const ImportContentDigestsSchema = v.pipe(
  v.object({
    dockerfile: v.optional(
      v.pipe(v.string(), v.description('Digest for reference content for dockerfile')),
    ),
    image_config: v.pipe(
      v.string(),
      v.description('Digest for reference content for image config'),
    ),
    manifest: v.pipe(
      v.string(),
      v.description('Digest to reference content for the image manifest'),
    ),
    packages: v.pipe(v.string(), v.description('Digest to use for the packages content')),
    parent_manifest: v.optional(
      v.pipe(v.string(), v.description('Digest for reference content for parent manifest')),
    ),
  }),
  v.description('Digest of content to use in the final import'),
)

export type ImportContentDigests = v.InferOutput<typeof ImportContentDigestsSchema>

export const ImageImportManifestSchema = v.nullable(
  v.object({
    contents: ImportContentDigestsSchema,
    digest: v.string(),
    local_image_id: v.optional(
      v.pipe(v.string(), v.description('An "imageId" as used by Docker if available')),
    ),
    operation_uuid: v.string(),
    parent_digest: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The digest of the images's manifest-list parent if it was accessed from a multi-arch tag where the tag pointed to a manifest-list. This allows preservation of that relationship in the data",
        ),
      ),
    ),
    tags: v.array(
      v.pipe(
        v.string(),
        v.description('Full docker reference tags'),
        v.metadata({ examples: ['docker.io/library/nginx:latest'] }),
      ),
    ),
  }),
)

export type ImageImportManifest = v.InferOutput<typeof ImageImportManifestSchema>

export const RegistryTagSourceSchema = v.pipe(
  v.nullable(
    v.object({
      dockerfile: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9+\/=]+$/)),
          v.description(
            'Base64 encoded content of the dockerfile used to build the image, if available.',
          ),
        ),
      ),
      pullstring: v.pipe(
        v.string(),
        v.description(
          'A docker pull string (e.g. docker.io/nginx:latest, or docker.io/nginx@sha256:abd) to retrieve the image',
        ),
      ),
    }),
  ),
  v.description(
    'An image reference using a tag in a registry, this is the most common source type.',
  ),
)

export type RegistryTagSource = v.InferOutput<typeof RegistryTagSourceSchema>

export const ImageSourceSchema = v.pipe(
  v.partial(
    v.object({
      archive: AnalysisArchiveSourceSchema,
      digest: RegistryDigestSourceSchema,
      import: ImageImportManifestSchema,
      tag: RegistryTagSourceSchema,
    }),
  ),
  v.description('A set of analysis source types. Only one may be set in any given request.'),
)

export type ImageSource = v.InferOutput<typeof ImageSourceSchema>

export const ImageAnalysisRequestSchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.object({}),
        v.description('Annotations to be associated with the added image in key/value form'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
        ),
      ),
      digest: v.pipe(
        v.string(),
        v.description(
          "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
        ),
      ),
      dockerfile: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9+\/=]+$/)),
        v.description(
          "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
        ),
      ),
      image_type: v.pipe(
        v.string(),
        v.description(
          'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
        ),
      ),
      source: ImageSourceSchema,
      tag: v.pipe(
        v.string(),
        v.description(
          "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
        ),
      ),
    }),
  ),
  v.description(
    'A request to add an image to be watched and analyzed by the engine. Optionally include the dockerfile content. Either source, digest or tag must be present.',
  ),
)

export type ImageAnalysisRequest = v.InferOutput<typeof ImageAnalysisRequestSchema>

export const ImageContentDeleteResponseSchema = v.object({})

export type ImageContentDeleteResponse = v.InferOutput<typeof ImageContentDeleteResponseSchema>

export const ImageFilterSchema = v.pipe(
  v.partial(v.object({ digest: v.string(), tag: v.string() })),
  v.description('Filter for an image list by id, tag, or digest, but not both'),
)

export type ImageFilter = v.InferOutput<typeof ImageFilterSchema>

export const ImageImportContentResponseSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    digest: v.string(),
  }),
)

export type ImageImportContentResponse = v.InferOutput<typeof ImageImportContentResponseSchema>

export const ImageImportOperationSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      expires_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.picklist(['pending', 'queued', 'processing', 'complete', 'failed', 'expired']),
      uuid: v.string(),
    }),
  ),
  v.description(
    'An import record, creating a unique identifier for referencing the operation as well as its state',
  ),
)

export type ImageImportOperation = v.InferOutput<typeof ImageImportOperationSchema>

export const ImageImportsSchema = v.array(ImageImportOperationSchema)

export type ImageImports = v.InferOutput<typeof ImageImportsSchema>

export const ImportPackageRelationshipSchema = v.looseObject({
  child: v.string(),
  metadata: v.optional(v.any()),
  parent: v.string(),
  type: v.string(),
})

export type ImportPackageRelationship = v.InferOutput<typeof ImportPackageRelationshipSchema>

export const ImportPackageLocationSchema = v.looseObject({
  layerID: v.optional(v.string()),
  path: v.string(),
})

export type ImportPackageLocation = v.InferOutput<typeof ImportPackageLocationSchema>

export const ImportPackageSchema = v.looseObject({
  cpes: v.array(v.string()),
  foundBy: v.optional(v.string()),
  id: v.optional(v.string()),
  language: v.string(),
  licenses: v.array(v.string()),
  locations: v.array(ImportPackageLocationSchema),
  metadata: v.optional(v.object({})),
  metadataType: v.string(),
  name: v.string(),
  purl: v.optional(v.string()),
  type: v.string(),
  version: v.string(),
})

export type ImportPackage = v.InferOutput<typeof ImportPackageSchema>

export const ImportDescriptorSchema = v.looseObject({ name: v.string(), version: v.string() })

export type ImportDescriptor = v.InferOutput<typeof ImportDescriptorSchema>

export const ImportDistributionSchema = v.looseObject({
  idLike: v.string(),
  name: v.string(),
  version: v.string(),
})

export type ImportDistribution = v.InferOutput<typeof ImportDistributionSchema>

export const ImportSchemaSchema = v.looseObject({ url: v.string(), version: v.string() })

export type ImportSchema = v.InferOutput<typeof ImportSchemaSchema>

export const ImportSourceSchema = v.looseObject({ target: v.any(), type: v.string() })

export type ImportSource = v.InferOutput<typeof ImportSourceSchema>

export const ImagePackageManifestSchema = v.looseObject({
  artifactRelationships: v.optional(v.array(ImportPackageRelationshipSchema)),
  artifacts: v.array(ImportPackageSchema),
  descriptor: v.optional(ImportDescriptorSchema),
  distro: ImportDistributionSchema,
  schema: v.optional(ImportSchemaSchema),
  source: ImportSourceSchema,
})

export type ImagePackageManifest = v.InferOutput<typeof ImagePackageManifestSchema>

export const ImageRefSchema = v.pipe(
  v.object({ type: v.picklist(['tag', 'digest', 'id']), value: v.string() }),
  v.description('A reference to an image'),
)

export type ImageRef = v.InferOutput<typeof ImageRefSchema>

export const ImageReferenceSchema = v.pipe(
  v.partial(
    v.object({
      analyzed_at: v.pipe(
        v.string(),
        v.description(
          "Timestamp, in rfc3339 format, indicating when the image state became 'analyzed' in Anchore Engine.",
        ),
      ),
      digest: v.pipe(v.string(), v.description('The image digest')),
      id: v.pipe(v.string(), v.description('The image id if available')),
      tag_history: v.array(TagEntrySchema),
    }),
  ),
  v.description(
    'A summary of an image identity, including digest, id (if available), and any tags known to have ever been mapped to the digest',
  ),
)

export type ImageReference = v.InferOutput<typeof ImageReferenceSchema>

export const ImageSelectionRuleSchema = v.object({
  id: v.optional(v.string()),
  image: ImageRefSchema,
  name: v.string(),
  registry: v.string(),
  repository: v.string(),
})

export type ImageSelectionRule = v.InferOutput<typeof ImageSelectionRuleSchema>

export const PackageReferenceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Package name')),
      type: v.pipe(
        v.string(),
        v.description('Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)'),
      ),
      version: v.pipe(
        v.nullable(v.string()),
        v.description('A version for the package. If null, then references all versions'),
      ),
      will_not_fix: v.pipe(
        v.boolean(),
        v.description('Whether a vendor will or will not fix a vulnerabitlity'),
      ),
    }),
  ),
  v.description(
    'A record of a software item which is vulnerable or carries a fix for a vulnerability',
  ),
)

export type PackageReference = v.InferOutput<typeof PackageReferenceSchema>

export const ImageWithPackagesSchema = v.pipe(
  v.partial(v.object({ image: ImageReferenceSchema, packages: v.array(PackageReferenceSchema) })),
  v.description('An image record that contains packages'),
)

export type ImageWithPackages = v.InferOutput<typeof ImageWithPackagesSchema>

export const ImportContentDigestListSchema = v.array(
  v.pipe(v.string(), v.description('String digest of an uploaded content')),
)

export type ImportContentDigestList = v.InferOutput<typeof ImportContentDigestListSchema>

export const LocalAnalysisSourceSchema = v.partial(v.object({ digest: v.string() }))

export type LocalAnalysisSource = v.InferOutput<typeof LocalAnalysisSourceSchema>

export const MappingRuleSchema = v.object({
  id: v.optional(v.string()),
  image: ImageRefSchema,
  name: v.string(),
  policy_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional single policy to evalute, if set will override any value in policy_ids, for backwards compatibility. Generally, policy_ids should be used even with a array of length 1.',
      ),
    ),
  ),
  policy_ids: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.description('PolicyId to evaluate'))),
      v.description('List of policyIds to evaluate in order, to completion'),
    ),
  ),
  registry: v.string(),
  repository: v.string(),
  whitelist_ids: v.optional(v.array(v.string())),
})

export type MappingRule = v.InferOutput<typeof MappingRuleSchema>

export const MetadataResponseSchema = v.pipe(
  v.partial(v.object({ imageDigest: v.string(), metadata: v.any(), metadata_type: v.string() })),
  v.description('Generic wrapper for metadata listings from images'),
)

export type MetadataResponse = v.InferOutput<typeof MetadataResponseSchema>

export const NativeSbomSchema = v.object({})

export type NativeSbom = v.InferOutput<typeof NativeSbomSchema>

export const NvdDataObjectSchema = v.partial(
  v.object({
    cvss_v2: CVSSV2ScoresSchema,
    cvss_v3: CVSSV3ScoresSchema,
    id: v.pipe(v.string(), v.description('NVD Vulnerability ID')),
  }),
)

export type NvdDataObject = v.InferOutput<typeof NvdDataObjectSchema>

export const NvdDataListSchema = v.pipe(
  v.array(NvdDataObjectSchema),
  v.description('List of Nvd Data objects'),
)

export type NvdDataList = v.InferOutput<typeof NvdDataListSchema>

export const PaginationPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      next_page: v.pipe(
        v.string(),
        v.description(
          'True if additional pages exist (page + 1) or False if this is the last page',
        ),
      ),
      page: v.pipe(
        v.string(),
        v.description(
          'The page number returned (should match the requested page query string param)',
        ),
      ),
      returned_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of items sent in this response'),
      ),
    }),
  ),
  v.description(
    'Properties for common pagination handling to be included in any wrapping object that needs pagination elements',
  ),
)

export type PaginationProperties = v.InferOutput<typeof PaginationPropertiesSchema>

export const PaginatedImageListSchema = v.pipe(
  v.intersect([
    PaginationPropertiesSchema,
    v.partial(v.object({ images: v.array(ImageWithPackagesSchema) })),
  ]),
  v.description('Pagination wrapped list of images that match some filter'),
)

export type PaginatedImageList = v.InferOutput<typeof PaginatedImageListSchema>

export const VulnerabilityReferenceSchema = v.pipe(
  v.partial(
    v.object({
      source: v.pipe(v.string(), v.description('The reference source')),
      tags: v.array(v.string()),
      url: v.pipe(v.string(), v.description('The reference url')),
    }),
  ),
  v.description('An external link/reference'),
)

export type VulnerabilityReference = v.InferOutput<typeof VulnerabilityReferenceSchema>

export const VendorDataObjectSchema = v.partial(
  v.object({
    cvss_v2: CVSSV2ScoresSchema,
    cvss_v3: CVSSV3ScoresSchema,
    id: v.pipe(v.string(), v.description('Vendor Vulnerability ID')),
  }),
)

export type VendorDataObject = v.InferOutput<typeof VendorDataObjectSchema>

export const VendorDataListSchema = v.pipe(
  v.array(VendorDataObjectSchema),
  v.description('List of Vendor Data objects'),
)

export type VendorDataList = v.InferOutput<typeof VendorDataListSchema>

export const StandaloneVulnerabilitySchema = v.pipe(
  v.partial(
    v.object({
      affected_packages: v.pipe(
        v.array(PackageReferenceSchema),
        v.description(
          'The array of packages (typically packages) that are vulnerable-to or provide fixes-for this vulnerability',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the vulnerability if available'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Vulnerability identifier. May be CVE-X, RHSA-X, etc. Not necessarily unique across namespaces',
        ),
      ),
      link: v.pipe(
        v.string(),
        v.description(
          'URL for the upstream CVE record in the reporting source (e.g. ubuntu security tracker)',
        ),
      ),
      namespace: v.pipe(
        v.string(),
        v.description(
          'The namespace for the vulnerability record to avoid conflicts for the same id in different distros or sources (e.g. deb vs ubuntu for same CVE)',
        ),
      ),
      nvd_data: NvdDataListSchema,
      references: v.pipe(
        v.array(VulnerabilityReferenceSchema),
        v.description('List of references including'),
      ),
      severity: v.pipe(
        v.picklist(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical']),
        v.description('Severity label specific to the namepsace'),
      ),
      vendor_data: VendorDataListSchema,
    }),
  ),
  v.description(
    'A single vulnerability record in a single namespace, the unique key is the combination of the id and namespace',
  ),
)

export type StandaloneVulnerability = v.InferOutput<typeof StandaloneVulnerabilitySchema>

export const PaginatedVulnerabilityListSchema = v.pipe(
  v.intersect([
    PaginationPropertiesSchema,
    v.partial(
      v.object({
        vulnerabilities: v.pipe(
          v.array(StandaloneVulnerabilitySchema),
          v.description(
            'The listing of matching vulnerabilities for the query subject to pagination',
          ),
        ),
      }),
    ),
  ]),
  v.description('A paginated listing of vulnerability records sorted by ID in descending order'),
)

export type PaginatedVulnerabilityList = v.InferOutput<typeof PaginatedVulnerabilityListSchema>

export const VulnerablePackageReferenceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Package name')),
      namespace: v.pipe(v.string(), v.description('Vulnerability namespace of affected package')),
      severity: v.pipe(v.string(), v.description('Severity of vulnerability affecting package')),
      type: v.pipe(
        v.string(),
        v.description('Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)'),
      ),
      version: v.pipe(
        v.nullable(v.string()),
        v.description('A version for the package. If null, then references all versions'),
      ),
    }),
  ),
  v.description(
    'A record of a software item which is vulnerable or carries a fix for a vulnerability',
  ),
)

export type VulnerablePackageReference = v.InferOutput<typeof VulnerablePackageReferenceSchema>

export const VulnerableImageSchema = v.pipe(
  v.partial(
    v.object({
      affected_packages: v.array(VulnerablePackageReferenceSchema),
      image: ImageReferenceSchema,
    }),
  ),
  v.description(
    'A record of an image vulnerable to some known vulnerability. Includes vulnerable package information',
  ),
)

export type VulnerableImage = v.InferOutput<typeof VulnerableImageSchema>

export const PaginatedVulnerableImageListSchema = v.pipe(
  v.intersect([
    PaginationPropertiesSchema,
    v.partial(v.object({ images: v.array(VulnerableImageSchema) })),
  ]),
  v.description('Pagination wrapped list of images with vulnerabilties that match some filter'),
)

export type PaginatedVulnerableImageList = v.InferOutput<typeof PaginatedVulnerableImageListSchema>

export const PolicyRuleSchema = v.pipe(
  v.object({
    action: v.picklist(['GO', 'STOP', 'WARN']),
    gate: v.string(),
    id: v.optional(v.string()),
    params: v.optional(v.array(v.object({ name: v.string(), value: v.string() }))),
    trigger: v.string(),
  }),
  v.description(
    'A rule that defines and decision value if the match is found true for a given image.',
  ),
)

export type PolicyRule = v.InferOutput<typeof PolicyRuleSchema>

export const PolicySchema = v.object({
  comment: v.optional(v.string()),
  id: v.string(),
  name: v.optional(v.string()),
  rules: v.optional(v.array(PolicyRuleSchema)),
  version: v.string(),
})

export type Policy = v.InferOutput<typeof PolicySchema>

export const WhitelistItemSchema = v.pipe(
  v.object({
    expires_on: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:\:\d+)?[A-Z]?$/),
      ),
    ),
    gate: v.string(),
    id: v.optional(v.string()),
    trigger_id: v.string(),
  }),
  v.description(
    'Identifies a specific gate and trigger match from a policy against an image and indicates it should be ignored in final policy decisions',
  ),
)

export type WhitelistItem = v.InferOutput<typeof WhitelistItemSchema>

export const WhitelistSchema = v.pipe(
  v.object({
    comment: v.optional(v.string()),
    id: v.string(),
    items: v.optional(v.array(WhitelistItemSchema)),
    name: v.optional(v.string()),
    version: v.string(),
  }),
  v.description('A collection of whitelist items to match a policy evaluation against.'),
)

export type Whitelist = v.InferOutput<typeof WhitelistSchema>

export const PolicyBundleSchema = v.pipe(
  v.object({
    blacklisted_images: v.optional(
      v.pipe(
        v.array(ImageSelectionRuleSchema),
        v.description(
          'List of mapping rules that define which images should always result in a STOP/FAIL policy result regardless of policy content or presence in whitelisted_images',
        ),
      ),
    ),
    comment: v.optional(
      v.pipe(v.string(), v.description('Description of the bundle, human readable')),
    ),
    id: v.pipe(v.string(), v.description('Id of the bundle')),
    mappings: v.pipe(
      v.array(MappingRuleSchema),
      v.description(
        'Mapping rules for defining which policy and whitelist(s) to apply to an image based on a match of the image tag or id. Evaluated in order.',
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Human readable name for the bundle'))),
    policies: v.pipe(
      v.array(PolicySchema),
      v.description(
        'Policies which define the go/stop/warn status of an image using rule matches on image properties',
      ),
    ),
    version: v.pipe(v.string(), v.description('Version id for this bundle format')),
    whitelisted_images: v.optional(
      v.pipe(
        v.array(ImageSelectionRuleSchema),
        v.description(
          'List of mapping rules that define which images should always be passed (unless also on the blacklist), regardless of policy result.',
        ),
      ),
    ),
    whitelists: v.optional(
      v.pipe(
        v.array(WhitelistSchema),
        v.description(
          'Whitelists which define which policy matches to disregard explicitly in the final policy decision',
        ),
      ),
    ),
  }),
  v.description(
    'A bundle containing a set of policies, whitelists, and rules for mapping them to specific images',
  ),
)

export type PolicyBundle = v.InferOutput<typeof PolicyBundleSchema>

export const PolicyBundleRecordSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('True if the bundle is currently defined to be used automatically'),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      last_updated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      policyId: v.pipe(v.string(), v.description("The bundle's identifier")),
      policy_source: v.pipe(
        v.string(),
        v.description('Source location of where the policy bundle originated'),
      ),
      policybundle: PolicyBundleSchema,
      userId: v.pipe(v.string(), v.description('UserId of the user that owns the bundle')),
    }),
  ),
  v.description('A policy bundle plus some metadata'),
)

export type PolicyBundleRecord = v.InferOutput<typeof PolicyBundleRecordSchema>

export const PolicyBundleListSchema = v.pipe(
  v.array(PolicyBundleRecordSchema),
  v.description('List of PolicyBundleRecord objects'),
)

export type PolicyBundleList = v.InferOutput<typeof PolicyBundleListSchema>

export const PolicyEvalNotificationPayloadSchema = v.intersect([
  GenericNotificationPayloadSchema,
  v.partial(
    v.object({
      annotations: v.pipe(
        v.nullable(v.object({})),
        v.description('List of Corresponding Image Annotations'),
      ),
      curr_eval: v.pipe(v.object({}), v.description('The Current Policy Evaluation result')),
      last_eval: v.pipe(v.object({}), v.description('The Previous Policy Evaluation result')),
    }),
  ),
])

export type PolicyEvalNotificationPayload = v.InferOutput<
  typeof PolicyEvalNotificationPayloadSchema
>

export const PolicyEvalNotificationDataSchema = v.intersect([
  BaseNotificationDataSchema,
  v.partial(v.object({ notification_payload: PolicyEvalNotificationPayloadSchema })),
])

export type PolicyEvalNotificationData = v.InferOutput<typeof PolicyEvalNotificationDataSchema>

export const PolicyEvalNotificationSchema = v.intersect([
  NotificationBaseSchema,
  v.pipe(
    v.partial(v.object({ data: PolicyEvalNotificationDataSchema })),
    v.description('The Notification Object definition for Policy Eval Notifications'),
  ),
])

export type PolicyEvalNotification = v.InferOutput<typeof PolicyEvalNotificationSchema>

export const PolicyEvaluationSchema = v.pipe(
  v.object({}),
  v.description('Evaluation response object'),
)

export type PolicyEvaluation = v.InferOutput<typeof PolicyEvaluationSchema>

export const PolicyEvaluationListSchema = v.pipe(
  v.array(PolicyEvaluationSchema),
  v.description('Evaluation response object'),
)

export type PolicyEvaluationList = v.InferOutput<typeof PolicyEvaluationListSchema>

export const RegistryConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      last_upated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      registry: v.pipe(
        v.string(),
        v.description(
          'hostname:port string for accessing the registry, as would be used in a docker pull operation',
        ),
      ),
      registry_name: v.pipe(
        v.string(),
        v.description('human readable name associated with registry record'),
      ),
      registry_type: v.pipe(v.string(), v.description('Type of registry')),
      registry_user: v.pipe(
        v.string(),
        v.description('Username portion of credential to use for this registry'),
      ),
      registry_verify: v.pipe(
        v.boolean(),
        v.description('Use TLS/SSL verification for the registry URL'),
      ),
      userId: v.pipe(v.string(), v.description('Engine user that owns this registry entry')),
    }),
  ),
  v.description(
    'A registry entry describing the endpoint and credentials for a registry to pull images from',
  ),
)

export type RegistryConfiguration = v.InferOutput<typeof RegistryConfigurationSchema>

export const RegistryConfigurationListSchema = v.pipe(
  v.array(RegistryConfigurationSchema),
  v.description('List of registry configurations'),
)

export type RegistryConfigurationList = v.InferOutput<typeof RegistryConfigurationListSchema>

export const RegistryConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      registry: v.pipe(
        v.string(),
        v.description(
          'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
        ),
      ),
      registry_name: v.pipe(
        v.string(),
        v.description('human readable name associated with registry record'),
      ),
      registry_pass: v.pipe(
        v.string(),
        v.description('Password portion of credential to use for this registry'),
      ),
      registry_type: v.pipe(v.string(), v.description('Type of registry')),
      registry_user: v.pipe(
        v.string(),
        v.description('Username portion of credential to use for this registry'),
      ),
      registry_verify: v.pipe(
        v.boolean(),
        v.description('Use TLS/SSL verification for the registry URL'),
      ),
    }),
  ),
  v.description('A registry record describing the endpoint and credentials for a registry'),
)

export type RegistryConfigurationRequest = v.InferOutput<typeof RegistryConfigurationRequestSchema>

export const RepositoryTagListSchema = v.pipe(
  v.array(v.string()),
  v.description('List of discovered tags in a repository'),
)

export type RepositoryTagList = v.InferOutput<typeof RepositoryTagListSchema>

export const RetrievedFileSchema = v.pipe(
  v.partial(v.object({ b64_content: v.string(), path: v.string() })),
  v.description('The retrieved file entry including content (b64 encoded)'),
)

export type RetrievedFile = v.InferOutput<typeof RetrievedFileSchema>

export const RetrievedFileListSchema = v.pipe(
  v.array(RetrievedFileSchema),
  v.description('Simple array of RetrievedFileMetadata objects'),
)

export type RetrievedFileList = v.InferOutput<typeof RetrievedFileListSchema>

export const SecretSearchResultSchema = v.pipe(
  v.partial(v.object({ matches: v.array(RegexContentMatchSchema), path: v.string() })),
  v.description('The retrieved file entry including content (b64 encoded)'),
)

export type SecretSearchResult = v.InferOutput<typeof SecretSearchResultSchema>

export const SecretSearchListSchema = v.pipe(
  v.array(SecretSearchResultSchema),
  v.description('Simple array of RetrievedFileMetadata objects'),
)

export type SecretSearchList = v.InferOutput<typeof SecretSearchListSchema>

export const StatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      available: v.boolean(),
      busy: v.boolean(),
      db_version: v.string(),
      detail: v.object({}),
      message: v.string(),
      up: v.boolean(),
      version: v.string(),
    }),
  ),
  v.description('System status response'),
)

export type StatusResponse = v.InferOutput<typeof StatusResponseSchema>

export const ServiceSchema = v.pipe(
  v.partial(
    v.object({
      base_url: v.pipe(
        v.string(),
        v.description('The url to reach the service, including port as needed'),
      ),
      hostid: v.pipe(
        v.string(),
        v.description('The unique id of the host on which the service is executing'),
      ),
      service_detail: StatusResponseSchema,
      servicename: v.pipe(v.string(), v.description('Registered service name')),
      status: v.boolean(),
      status_message: v.pipe(
        v.string(),
        v.description(
          "A state indicating the condition of the service. Normal operation is 'registered'",
        ),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'The version of the service as reported by the service implementation on registration',
        ),
      ),
    }),
  ),
  v.description('A service status record'),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const ServiceListSchema = v.pipe(
  v.array(ServiceSchema),
  v.description('A list of service objects'),
)

export type ServiceList = v.InferOutput<typeof ServiceListSchema>

export const ServiceVersionSchema = v.pipe(
  v.partial(
    v.object({
      api: v.pipe(
        v.partial(
          v.object({ version: v.pipe(v.string(), v.description('Semantic version of the api')) }),
        ),
        v.description('Api Version string'),
      ),
      db: v.partial(
        v.object({
          schema_version: v.pipe(v.string(), v.description('Semantic version of the db schema')),
        }),
      ),
      service: v.partial(
        v.object({
          version: v.pipe(
            v.string(),
            v.description('Semantic Version string of the service implementation'),
          ),
        }),
      ),
    }),
  ),
  v.description('Version information for a service'),
)

export type ServiceVersion = v.InferOutput<typeof ServiceVersionSchema>

export const SubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(v.boolean(), v.description('Is the subscription currently active')),
      subscription_id: v.pipe(
        v.string(),
        v.description('the unique id for this subscription record'),
      ),
      subscription_key: v.pipe(
        v.string(),
        v.description(
          'The key value that the subscription references. E.g. a tag value or a repo name.',
        ),
      ),
      subscription_type: v.pipe(v.string(), v.description('The type of the subscription')),
      subscription_value: v.pipe(
        v.nullable(v.string()),
        v.description('The value of the subscription target'),
      ),
      userId: v.pipe(v.string(), v.description('The userId of the subscribed user')),
    }),
  ),
  v.description('Subscription entry'),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionListSchema = v.pipe(
  v.array(SubscriptionSchema),
  v.description('List of subscriptions'),
)

export type SubscriptionList = v.InferOutput<typeof SubscriptionListSchema>

export const SubscriptionRequestSchema = v.pipe(
  v.partial(
    v.object({
      subscription_key: v.string(),
      subscription_type: v.string(),
      subscription_value: v.nullable(v.string()),
    }),
  ),
  v.description('A subscription entry to add to the system'),
)

export type SubscriptionRequest = v.InferOutput<typeof SubscriptionRequestSchema>

export const SubscriptionUpdateSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(v.boolean(), v.description('Toggle the subscription processing on or off')),
      subscription_value: v.pipe(
        v.nullable(v.string()),
        v.description('The new subscription value, e.g. the new tag to be subscribed to'),
      ),
    }),
  ),
  v.description('A modification to a subscription entry to change its status or value'),
)

export type SubscriptionUpdate = v.InferOutput<typeof SubscriptionUpdateSchema>

export const SystemStatusResponseSchema = v.pipe(
  v.partial(v.object({ service_states: ServiceListSchema })),
  v.description('System status response'),
)

export type SystemStatusResponse = v.InferOutput<typeof SystemStatusResponseSchema>

export const TagUpdateNotificationPayloadSchema = v.intersect([
  GenericNotificationPayloadSchema,
  v.partial(
    v.object({
      annotations: v.pipe(
        v.nullable(v.object({})),
        v.description('List of Corresponding Image Annotations'),
      ),
      curr_eval: v.pipe(
        v.array(v.any()),
        v.description('A list containing the current image digest'),
      ),
      last_eval: v.pipe(
        v.array(v.any()),
        v.description('A list containing the previous image digests'),
      ),
    }),
  ),
])

export type TagUpdateNotificationPayload = v.InferOutput<typeof TagUpdateNotificationPayloadSchema>

export const TagUpdateNotificationDataSchema = v.intersect([
  BaseNotificationDataSchema,
  v.partial(v.object({ notification_payload: TagUpdateNotificationPayloadSchema })),
])

export type TagUpdateNotificationData = v.InferOutput<typeof TagUpdateNotificationDataSchema>

export const TagUpdateNotificationSchema = v.intersect([
  NotificationBaseSchema,
  v.pipe(
    v.partial(v.object({ data: TagUpdateNotificationDataSchema })),
    v.description('The Notification Object definition for Tag Update Notifications'),
  ),
])

export type TagUpdateNotification = v.InferOutput<typeof TagUpdateNotificationSchema>

export const TokenResponseSchema = v.object({
  token: v.pipe(v.string(), v.description('The token content')),
})

export type TokenResponse = v.InferOutput<typeof TokenResponseSchema>

export const UserSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestampt the user record was created'),
      ),
    ),
    last_updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp of the last update to this record'),
      ),
    ),
    source: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the user is external, this is the source that the user was initialized from. All other user types have this set to null',
        ),
      ),
    ),
    type: v.optional(
      v.pipe(v.picklist(['native', 'internal', 'external']), v.description("The user's type")),
    ),
    username: v.pipe(v.string(), v.description('The username to authenticate with')),
  }),
  v.description(
    'A username for authenticating with one or more types of credentials. User type defines the expected credentials allowed for the user. Native users have passwords, External users have no credential internally. Internal users are service/system users for inter-service communication.',
  ),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserCreationRequestSchema = v.pipe(
  v.object({
    password: v.pipe(
      v.pipe(v.string(), v.regex(/.{6,128}$/)),
      v.description('The initial password for the user, must be at least 6 characters, up to 128'),
    ),
    username: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)),
      v.description('The username to create'),
    ),
  }),
  v.description(
    'A payload for creating a new user, includes the username and password in a single request',
  ),
)

export type UserCreationRequest = v.InferOutput<typeof UserCreationRequestSchema>

export const UserListSchema = v.array(UserSchema)

export type UserList = v.InferOutput<typeof UserListSchema>

export const VulnDiffResultSchema = v.pipe(
  v.partial(
    v.object({ added: v.array(v.any()), removed: v.array(v.any()), updated: v.array(v.any()) }),
  ),
  v.description('The results of the comparing two vulnerability records during an update'),
)

export type VulnDiffResult = v.InferOutput<typeof VulnDiffResultSchema>

export const VulnUpdateNotificationPayloadSchema = v.intersect([
  GenericNotificationPayloadSchema,
  v.partial(
    v.object({
      annotations: v.pipe(
        v.nullable(v.object({})),
        v.description('List of Corresponding Image Annotations'),
      ),
      diff_vulnerability_result: VulnDiffResultSchema,
      imageDigest: v.string(),
    }),
  ),
])

export type VulnUpdateNotificationPayload = v.InferOutput<
  typeof VulnUpdateNotificationPayloadSchema
>

export const VulnUpdateNotificationDataSchema = v.intersect([
  BaseNotificationDataSchema,
  v.partial(v.object({ notification_payload: VulnUpdateNotificationPayloadSchema })),
])

export type VulnUpdateNotificationData = v.InferOutput<typeof VulnUpdateNotificationDataSchema>

export const VulnUpdateNotificationSchema = v.intersect([
  NotificationBaseSchema,
  v.pipe(
    v.partial(v.object({ data: VulnUpdateNotificationDataSchema })),
    v.description('The Notification Object definition for Tag Update Notifications'),
  ),
])

export type VulnUpdateNotification = v.InferOutput<typeof VulnUpdateNotificationSchema>

export const VulnerabilitySchema = v.partial(
  v.object({
    feed: v.pipe(
      v.string(),
      v.description('The name of the feed where vulnerability match was made'),
    ),
    feed_group: v.pipe(
      v.string(),
      v.description('The name of the feed group where vulnerability match was made'),
    ),
    fix: v.pipe(v.string(), v.description('The package containing a fix, if available')),
    nvd_data: NvdDataListSchema,
    package: v.pipe(
      v.string(),
      v.description('The package name and version that are vulnerable in the image'),
    ),
    package_cpe: v.pipe(
      v.string(),
      v.description('The CPE string (if applicable) describing the package to vulnerability match'),
    ),
    package_name: v.pipe(v.string(), v.description('The name of the vulnerable package artifact')),
    package_path: v.pipe(
      v.string(),
      v.description(
        'The location (if applicable) of the vulnerable package in the container filesystem',
      ),
    ),
    package_type: v.pipe(v.string(), v.description('The type of vulnerable package')),
    package_version: v.pipe(
      v.string(),
      v.description('The version of the vulnerable package artifact'),
    ),
    severity: v.pipe(v.string(), v.description('The severity of the vulnerability')),
    url: v.pipe(v.string(), v.description('The url for more information about the vulnerability')),
    vendor_data: VendorDataListSchema,
    vuln: v.pipe(
      v.string(),
      v.description('The vulnerability identifier, such as CVE-2017-100, or RHSA-2017123'),
    ),
    will_not_fix: v.pipe(
      v.boolean(),
      v.description('Whether a vendor will fix or not fix the vulnerability'),
    ),
  }),
)

export type Vulnerability = v.InferOutput<typeof VulnerabilitySchema>

export const VulnerabilityListSchema = v.pipe(
  v.array(VulnerabilitySchema),
  v.description('List of Vulnerability objects'),
)

export type VulnerabilityList = v.InferOutput<typeof VulnerabilityListSchema>

export const VulnerabilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      imageDigest: v.string(),
      vulnerabilities: VulnerabilityListSchema,
      vulnerability_type: v.string(),
    }),
  ),
  v.description('envelope containing list of vulnerabilities'),
)

export type VulnerabilityResponse = v.InferOutput<typeof VulnerabilityResponseSchema>

export const AsAccountParameterParamsSchema = v.string()

export const AccessCredentialRequestBody = {
  content: { 'application/json': { schema: AccessCredentialSchema } },
  required: true,
}
export const RegistryConfigurationRequestRequestBody = {
  content: { 'application/json': { schema: RegistryConfigurationRequestSchema } },
  required: true,
}

export const getHandler = defineHandler({ response: v.string() })

export const getAccountHandler = defineHandler({ response: AccountSchema })

export const getAccountsHandler = defineHandler({
  query: v.partial(v.object({ state: v.picklist(['enabled', 'disabled', 'deleting']) })),
  response: AccountListSchema,
})

export const postAccountsHandler = defineHandler({
  json: AccountCreationRequestSchema,
  response: AccountSchema,
})

export const getAccountsAccountnameHandler = defineHandler({
  param: v.object({ accountname: v.string() }),
  response: AccountSchema,
})

export const deleteAccountsAccountnameHandler = defineHandler({
  param: v.object({ accountname: v.string() }),
})

export const putAccountsAccountnameStateHandler = defineHandler({
  param: v.object({ accountname: v.string() }),
  json: AccountStatusSchema,
  response: AccountStatusSchema,
})

export const getAccountsAccountnameUsersHandler = defineHandler({
  param: v.object({ accountname: v.string() }),
  response: v.pipe(v.array(UserSchema), v.description('List of user credential records')),
})

export const postAccountsAccountnameUsersHandler = defineHandler({
  param: v.object({ accountname: v.string() }),
  json: UserCreationRequestSchema,
  response: UserSchema,
})

export const getAccountsAccountnameUsersUsernameHandler = defineHandler({
  param: v.object({ accountname: v.string(), username: v.string() }),
  response: UserSchema,
})

export const deleteAccountsAccountnameUsersUsernameHandler = defineHandler({
  param: v.object({ accountname: v.string(), username: v.string() }),
})

export const getAccountsAccountnameUsersUsernameCredentialsHandler = defineHandler({
  param: v.object({ accountname: v.string(), username: v.string() }),
  response: CredentialListSchema,
})

export const postAccountsAccountnameUsersUsernameCredentialsHandler = defineHandler({
  param: v.object({ accountname: v.string(), username: v.string() }),
  json: AccessCredentialSchema,
  response: UserSchema,
})

export const deleteAccountsAccountnameUsersUsernameCredentialsHandler = defineHandler({
  param: v.object({ accountname: v.string(), username: v.string() }),
  query: v.object({ credential_type: v.literal('password') }),
})

export const getArchivesHandler = defineHandler({ response: ArchiveSummarySchema })

export const getArchivesImagesHandler = defineHandler({ response: ArchivedAnalysesSchema })

export const postArchivesImagesHandler = defineHandler({
  json: ImageAnalysisReferencesSchema,
  response: AddAnalysisArchiveResultSchema,
})

export const getArchivesImagesImageDigestHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  response: ArchivedAnalysisSchema,
})

export const deleteArchivesImagesImageDigestHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  query: v.partial(
    v.object({
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getArchivesRulesHandler = defineHandler({
  query: v.partial(
    v.object({
      system_global: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: AnalysisArchiveRulesSchema,
})

export const postArchivesRulesHandler = defineHandler({
  json: AnalysisArchiveTransitionRuleSchema,
  response: AnalysisArchiveTransitionRuleSchema,
})

export const getArchivesRulesRuleIdHandler = defineHandler({
  param: v.object({ ruleId: v.string() }),
  response: AnalysisArchiveTransitionRuleSchema,
})

export const deleteArchivesRulesRuleIdHandler = defineHandler({
  param: v.object({ ruleId: v.string() }),
})

export const getEventTypesHandler = defineHandler({ response: EventTypesListSchema })

export const getEventsHandler = defineHandler({
  query: v.object({
    source_servicename: v.optional(v.string()),
    source_hostid: v.optional(v.string()),
    event_type: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-_.*]+$/))),
    resource_type: v.optional(v.string()),
    resource_id: v.optional(v.string()),
    level: v.optional(v.string()),
    since: v.optional(v.string()),
    before: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: EventsListSchema,
})

export const deleteEventsHandler = defineHandler({
  query: v.partial(v.object({ before: v.string(), since: v.string(), level: v.string() })),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: v.array(v.string()),
})

export const getEventsEventIdHandler = defineHandler({
  param: v.object({ eventId: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: EventResponseSchema,
})

export const deleteEventsEventIdHandler = defineHandler({
  param: v.object({ eventId: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
})

export const getHealthHandler = defineHandler({})

export const getImagesHandler = defineHandler({
  query: v.object({
    history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    fulltag: v.optional(v.string()),
    image_status: v.optional(v.picklist(['all', 'active', 'deleting']), 'active'),
    analysis_status: v.optional(
      v.picklist(['not_analyzed', 'analyzed', 'analyzing', 'analysis_failed']),
    ),
  }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: AnchoreImageListSchema,
})

export const postImagesHandler = defineHandler({
  query: v.partial(
    v.object({
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      autosubscribe: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  json: ImageAnalysisRequestSchema,
  response: AnchoreImageListSchema,
})

export const deleteImagesHandler = defineHandler({
  query: v.object({
    imageDigests: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: DeleteImageResponseListSchema,
})

export const getImagesByIdImageIdHandler = defineHandler({
  param: v.object({ imageId: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: AnchoreImageListSchema,
})

export const deleteImagesByIdImageIdHandler = defineHandler({
  param: v.object({ imageId: v.string() }),
  query: v.partial(
    v.object({
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: DeleteImageResponseSchema,
})

export const getImagesByIdImageIdCheckHandler = defineHandler({
  param: v.object({ imageId: v.string() }),
  query: v.object({
    policyId: v.optional(v.string()),
    tag: v.string(),
    detail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: PolicyEvaluationListSchema,
})

export const getImagesByIdImageIdContentHandler = defineHandler({
  param: v.object({ imageId: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: v.array(v.string()),
})

export const getImagesByIdImageIdContentFilesHandler = defineHandler({
  param: v.object({ imageId: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: ContentFilesResponseSchema,
})

export const getImagesByIdImageIdContentJavaHandler = defineHandler({
  param: v.object({ imageId: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: ContentJAVAPackageResponseSchema,
})

export const getImagesByIdImageIdContentCtypeHandler = defineHandler({
  param: v.object({ imageId: v.string(), ctype: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: ContentPackageResponseSchema,
})

export const getImagesByIdImageIdVulnHandler = defineHandler({
  param: v.object({ imageId: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: v.array(v.picklist(['all', 'os', 'non-os'])),
})

export const getImagesByIdImageIdVulnVtypeHandler = defineHandler({
  param: v.object({ imageId: v.string(), vtype: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: VulnerabilityResponseSchema,
})

export const getImagesImageDigestHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: AnchoreImageListSchema,
})

export const deleteImagesImageDigestHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  query: v.partial(
    v.object({
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: DeleteImageResponseSchema,
})

export const getImagesImageDigestArtifactsFileContentSearchHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  response: FileContentSearchListSchema,
})

export const getImagesImageDigestArtifactsRetrievedFilesHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  response: RetrievedFileListSchema,
})

export const getImagesImageDigestArtifactsSecretSearchHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  response: SecretSearchListSchema,
})

export const getImagesImageDigestCheckHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  query: v.object({
    policyId: v.optional(v.string()),
    tag: v.string(),
    detail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    interactive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: PolicyEvaluationListSchema,
})

export const getImagesImageDigestContentHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: v.array(v.string()),
})

export const getImagesImageDigestContentFilesHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: ContentFilesResponseSchema,
})

export const getImagesImageDigestContentJavaHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: ContentJAVAPackageResponseSchema,
})

export const getImagesImageDigestContentMalwareHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: ContentMalwareResponseSchema,
})

export const getImagesImageDigestContentCtypeHandler = defineHandler({
  param: v.object({ imageDigest: v.string(), ctype: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: ContentPackageResponseSchema,
})

export const getImagesImageDigestMetadataHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: v.array(v.string()),
})

export const getImagesImageDigestMetadataMtypeHandler = defineHandler({
  param: v.object({ imageDigest: v.string(), mtype: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: MetadataResponseSchema,
})

export const getImagesImageDigestSbomsNativeHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
})

export const getImagesImageDigestVulnHandler = defineHandler({
  param: v.object({ imageDigest: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: v.array(v.picklist(['all', 'os', 'non-os'])),
})

export const getImagesImageDigestVulnVtypeHandler = defineHandler({
  param: v.object({ imageDigest: v.string(), vtype: v.string() }),
  query: v.partial(
    v.object({
      force_refresh: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      vendor_only: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: VulnerabilityResponseSchema,
})

export const postImportImagesHandler = defineHandler({
  form: v.object({ archive_file: v.pipe(v.file(), v.description('anchore image tar archive.')) }),
  response: AnchoreImageListSchema,
})

export const getImportsImagesHandler = defineHandler({ response: ImageImportsSchema })

export const postImportsImagesHandler = defineHandler({ response: ImageImportOperationSchema })

export const getImportsImagesOperationIdHandler = defineHandler({
  param: v.object({ operation_id: v.string() }),
  response: ImageImportOperationSchema,
})

export const deleteImportsImagesOperationIdHandler = defineHandler({
  param: v.object({ operation_id: v.string() }),
  response: ImageImportOperationSchema,
})

export const getImportsImagesOperationIdDockerfileHandler = defineHandler({
  param: v.object({ operation_id: v.string() }),
  response: ImportContentDigestListSchema,
})

export const postImportsImagesOperationIdDockerfileHandler = defineHandler({
  param: v.object({ operation_id: v.string() }),
  response: ImageImportContentResponseSchema,
})

export const getImportsImagesOperationIdImageConfigHandler = defineHandler({
  param: v.object({ operation_id: v.string() }),
  response: ImportContentDigestListSchema,
})

export const postImportsImagesOperationIdImageConfigHandler = defineHandler({
  param: v.object({ operation_id: v.string() }),
  json: v.object({}),
  response: ImageImportContentResponseSchema,
})

export const getImportsImagesOperationIdManifestHandler = defineHandler({
  param: v.object({ operation_id: v.string() }),
  response: ImportContentDigestListSchema,
})

export const postImportsImagesOperationIdManifestHandler = defineHandler({
  param: v.object({ operation_id: v.string() }),
  json: v.object({}),
  response: ImageImportContentResponseSchema,
})

export const getImportsImagesOperationIdPackagesHandler = defineHandler({
  param: v.object({ operation_id: v.string() }),
  response: ImportContentDigestListSchema,
})

export const postImportsImagesOperationIdPackagesHandler = defineHandler({
  param: v.object({ operation_id: v.string() }),
  json: ImagePackageManifestSchema,
  response: ImageImportContentResponseSchema,
})

export const getImportsImagesOperationIdParentManifestHandler = defineHandler({
  param: v.object({ operation_id: v.string() }),
  response: ImportContentDigestListSchema,
})

export const postImportsImagesOperationIdParentManifestHandler = defineHandler({
  param: v.object({ operation_id: v.string() }),
  json: v.object({}),
  response: ImageImportContentResponseSchema,
})

export const postOauthTokenHandler = defineHandler({
  form: v.object({
    client_id: v.pipe(
      v.optional(v.string(), 'anonymous'),
      v.description('The type of client used for the OAuth token'),
    ),
    grant_type: v.pipe(
      v.optional(v.string(), 'password'),
      v.description('OAuth Grant type for token'),
    ),
    password: v.optional(v.pipe(v.string(), v.description('Password for corresponding user'))),
    username: v.optional(v.pipe(v.string(), v.description('User to assign OAuth token to'))),
  }),
  response: TokenResponseSchema,
})

export const getPoliciesHandler = defineHandler({
  query: v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: PolicyBundleListSchema,
})

export const postPoliciesHandler = defineHandler({
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  json: PolicyBundleSchema,
  response: PolicyBundleRecordSchema,
})

export const getPoliciesPolicyIdHandler = defineHandler({
  param: v.object({ policyId: v.string() }),
  query: v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: PolicyBundleListSchema,
})

export const putPoliciesPolicyIdHandler = defineHandler({
  param: v.object({ policyId: v.string() }),
  query: v.partial(
    v.object({
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  json: PolicyBundleRecordSchema,
  response: PolicyBundleListSchema,
})

export const deletePoliciesPolicyIdHandler = defineHandler({
  param: v.object({ policyId: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
})

export const getQueryImagesByPackageHandler = defineHandler({
  query: v.object({
    name: v.string(),
    package_type: v.optional(v.string()),
    version: v.optional(v.string()),
    page: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: PaginatedImageListSchema,
})

export const getQueryImagesByVulnerabilityHandler = defineHandler({
  query: v.object({
    vulnerability_id: v.string(),
    namespace: v.optional(v.string()),
    affected_package: v.optional(v.string()),
    severity: v.optional(
      v.picklist(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical']),
    ),
    vendor_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: PaginatedVulnerableImageListSchema,
})

export const getQueryVulnerabilitiesHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    affected_package: v.optional(v.string()),
    affected_package_version: v.optional(v.string()),
    page: v.optional(v.string(), '1'),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    namespace: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: PaginatedVulnerabilityListSchema,
})

export const getRegistriesHandler = defineHandler({
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: RegistryConfigurationListSchema,
})

export const postRegistriesHandler = defineHandler({
  query: v.partial(
    v.object({
      validate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  json: RegistryConfigurationRequestSchema,
  response: RegistryConfigurationListSchema,
})

export const getRegistriesRegistryHandler = defineHandler({
  param: v.object({ registry: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: RegistryConfigurationListSchema,
})

export const putRegistriesRegistryHandler = defineHandler({
  param: v.object({ registry: v.string() }),
  query: v.partial(
    v.object({
      validate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  json: RegistryConfigurationRequestSchema,
  response: RegistryConfigurationListSchema,
})

export const deleteRegistriesRegistryHandler = defineHandler({
  param: v.object({ registry: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
})

export const postRepositoriesHandler = defineHandler({
  query: v.object({
    repository: v.string(),
    autosubscribe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    dryrun: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: SubscriptionListSchema,
})

export const getStatusHandler = defineHandler({ response: StatusResponseSchema })

export const getSubscriptionsHandler = defineHandler({
  query: v.partial(v.object({ subscription_key: v.string(), subscription_type: v.string() })),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: SubscriptionListSchema,
})

export const postSubscriptionsHandler = defineHandler({
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  json: SubscriptionRequestSchema,
  response: SubscriptionListSchema,
})

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: SubscriptionListSchema,
})

export const putSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  json: SubscriptionUpdateSchema,
  response: SubscriptionListSchema,
})

export const deleteSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
})

export const getSummariesImagetagsHandler = defineHandler({
  query: v.object({
    image_status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'active', 'deleting'])),
      ),
      ['active'],
    ),
  }),
  header: v.partial(v.object({ 'x-anchore-account': v.string() })),
  response: AnchoreImageTagSummaryListSchema,
})

export const getSystemHandler = defineHandler({ response: SystemStatusResponseSchema })

export const getSystemErrorCodesHandler = defineHandler({
  response: v.pipe(
    v.array(AnchoreErrorCodeSchema),
    v.description('List of Error Code Descriptions'),
  ),
})

export const getSystemFeedsHandler = defineHandler({ response: v.array(FeedMetadataSchema) })

export const postSystemFeedsHandler = defineHandler({
  query: v.partial(
    v.object({
      flush: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      sync: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: FeedSyncResultsSchema,
})

export const putSystemFeedsFeedHandler = defineHandler({
  param: v.object({ feed: v.string() }),
  query: v.object({
    enabled: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: FeedMetadataSchema,
})

export const deleteSystemFeedsFeedHandler = defineHandler({ param: v.object({ feed: v.string() }) })

export const putSystemFeedsFeedGroupHandler = defineHandler({
  param: v.object({ feed: v.string(), group: v.string() }),
  query: v.object({
    enabled: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: v.array(FeedMetadataSchema),
})

export const deleteSystemFeedsFeedGroupHandler = defineHandler({
  param: v.object({ feed: v.string(), group: v.string() }),
})

export const getSystemPolicySpecHandler = defineHandler({
  response: v.pipe(v.array(GateSpecSchema), v.description('List of Gate specifications')),
})

export const getSystemServicesHandler = defineHandler({ response: ServiceListSchema })

export const getSystemServicesServicenameHandler = defineHandler({
  param: v.object({ servicename: v.string() }),
  response: ServiceListSchema,
})

export const getSystemServicesServicenameHostidHandler = defineHandler({
  param: v.object({ servicename: v.string(), hostid: v.string() }),
  response: ServiceListSchema,
})

export const deleteSystemServicesServicenameHostidHandler = defineHandler({
  param: v.object({ servicename: v.string(), hostid: v.string() }),
})

export const postSystemWebhooksWebhookTypeTestHandler = defineHandler({
  param: v.object({ webhook_type: v.string() }),
  query: v.object({
    notification_type: v.optional(
      v.picklist(['tag_update', 'analysis_update', 'vuln_update', 'policy_eval']),
      'tag_update',
    ),
  }),
})

export const getUserHandler = defineHandler({ response: UserSchema })

export const getUserCredentialsHandler = defineHandler({ response: CredentialListSchema })

export const postUserCredentialsHandler = defineHandler({
  json: AccessCredentialSchema,
  response: UserSchema,
})

export const getVersionHandler = defineHandler({ response: ServiceVersionSchema })
