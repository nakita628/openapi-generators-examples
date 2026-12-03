import { t } from 'elysia'

export const AccessCredentialSchema = t.Object(
  {
    created_at: t.Optional(
      t.String({ description: 'The timestamp of creation of the credential' }),
    ),
    type: t.Literal('password', { description: 'The type of credential' }),
    value: t.String({ description: 'The credential value (e.g. the password)' }),
  },
  {
    description:
      "A login credential mapped to a user identity. For password credentials, the username to present for Basic auth is the user's username from the user record",
  },
)

export const AccountSchema = t.Object(
  {
    created_at: t.Optional(t.Date({ description: 'The timestamp when the account was created' })),
    email: t.Optional(
      t.String({ description: 'Optional email address associated with the account' }),
    ),
    last_updated: t.Optional(
      t.Date({
        description:
          'The timestamp of the last update to the account metadata itself (not users or creds)',
      }),
    ),
    name: t.String({ description: 'The account identifier, not updatable after creation' }),
    state: t.Optional(
      t.UnionEnum(['enabled', 'disabled', 'deleting'], {
        description:
          'State of the account. Disabled accounts prevent member users from logging in, deleting accounts are disabled and pending deletion and will be removed once all owned resources are garbage collected by the system',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['user', 'admin', 'service'], {
        description:
          "The user type (admin vs user). If not specified in a POST request, 'user' is default",
        default: undefined,
      }),
    ),
  },
  { description: 'Account information' },
)

export const AccountCreationRequestSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        pattern:
          "[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?",
        description: 'An optional email to associate with the account for contact purposes',
      }),
    ),
    name: t.String({
      pattern: '^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$',
      description:
        'The account name to use. This will identify the account and must be globally unique in the system.',
    }),
  },
  { description: 'An account to create/add to the system. If already exists will return 400.' },
)

export const AccountListSchema = t.Array(AccountSchema)

export const AccountStatusSchema = t.Object(
  {
    state: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description: 'The status of the account',
        default: undefined,
      }),
    ),
  },
  { description: 'A summary of account status' },
)

export const AnalysisArchiveAddResultSchema = t.Object(
  {
    detail: t.Optional(t.String({ description: 'Details on the status, e.g. the error message' })),
    digest: t.Optional(t.String({ description: 'The image digest requested to be added' })),
    status: t.Optional(
      t.UnionEnum(['archived', 'archiving', 'error'], {
        description:
          "The status of the archive add operation. Typically either 'archived' or 'error'",
        default: undefined,
      }),
    ),
  },
  { description: 'The result of adding a single digest to the archive' },
)

export const AddAnalysisArchiveResultSchema = t.Array(AnalysisArchiveAddResultSchema, {
  description: 'List of analysis archive add results',
})

export const ImageSelectorSchema = t.Object(
  {
    registry: t.Optional(
      t.String({
        description:
          'The registry section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "docker.io"',
      }),
    ),
    repository: t.Optional(
      t.String({
        description:
          'The repository section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "anchore/anchore-engine"',
      }),
    ),
    tag: t.Optional(
      t.String({
        description:
          'The tag-only section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "latest"',
      }),
    ),
  },
  {
    description:
      'A set of selection criteria to match an image by a tagged pullstring based on its components, with regex support in each field',
  },
)

export const AnalysisArchiveTransitionRuleExcludeSchema = t.Object(
  {
    expiration_days: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'How long the image selected will be excluded from the archive transition',
        default: -1,
      }),
    ),
    selector: t.Optional(ImageSelectorSchema),
  },
  { description: 'Which Images to exclude from auto-archiving logic' },
)

export const AnalysisArchiveTransitionRuleSchema = t.Object(
  {
    analysis_age_days: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Matches if the analysis is strictly older than this number of days',
      }),
    ),
    created_at: t.Optional(t.Date()),
    exclude: t.Optional(AnalysisArchiveTransitionRuleExcludeSchema),
    last_updated: t.Optional(t.Date()),
    max_images_per_account: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'This is the maximum number of image analyses an account can have. Can only be set on system_global rules',
      }),
    ),
    rule_id: t.Optional(t.String({ description: 'Unique identifier for archive rule' })),
    selector: t.Optional(ImageSelectorSchema),
    system_global: t.Optional(
      t.Boolean({
        description:
          'True if the rule applies to all accounts in the system. This is only available to admin users to update/modify, but all users with permission to list rules can see them',
      }),
    ),
    tag_versions_newer: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of images mapped to the tag that are newer',
      }),
    ),
    transition: t.UnionEnum(['archive', 'delete'], {
      description:
        'The type of transition to make. If "archive", then archive an image from the working set and remove it from the working set. If "delete", then match against archived images and delete from the archive if match.',
      default: undefined,
    }),
  },
  { description: 'A rule for auto-archiving image analysis by time and/or tag-history' },
)

export const AnalysisArchiveRulesSchema = t.Array(AnalysisArchiveTransitionRuleSchema, {
  description:
    'Rule set for automatic archiving of system objects and flushing of archived objects (permament delete).',
})

export const AnalysisArchiveRulesSummarySchema = t.Object(
  {
    count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of rules for this account' }),
    ),
    last_updated: t.Optional(
      t.Date({ description: 'The newest last_updated timestamp from the set of rules' }),
    ),
  },
  { description: 'Summary of the transition rule set' },
)

export const AnalysisArchiveSourceSchema = t.Union([
  t.Object(
    {
      digest: t.String({
        pattern: '^sha256:[a-fA-F0-9]{64}$',
        description:
          'The image digest identify the analysis. Archived analyses are based on digest, tag records are restored as analysis is restored.',
      }),
    },
    {
      description:
        'An image reference in the analysis archive for the purposes of loading analysis from the archive into th working set',
    },
  ),
  t.Null(),
])

export const AnalysisArchiveSummarySchema = t.Object(
  {
    last_updated: t.Optional(
      t.Date({ description: 'The timestamp of the most recent archived image' }),
    ),
    total_data_bytes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total sum of all the bytes stored to the backing storage. Accounts for anchore-applied compression, but not compression by the underlying storage system.',
      }),
    ),
    total_image_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of unique images (digests) in the archive',
      }),
    ),
    total_tag_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of tag records (registry/repo:tag pull strings) in the archive. This may include repeated tags but will always have a unique tag->digest mapping per record.',
      }),
    ),
  },
  {
    description:
      'A summarization of the analysis archive, including size, counts, etc. This archive stores image analysis only, never the actual image content or layers.',
  },
)

export const AnalysisArchiveTransitionHistorySchema = t.Object(
  {
    created_at: t.Optional(t.Date()),
    imageDigest: t.Optional(t.String()),
    last_updated: t.Optional(t.Date()),
    rule_id: t.Optional(t.String()),
    transition: t.Optional(t.UnionEnum(['archive', 'delete'], { default: undefined })),
    transition_task_id: t.Optional(
      t.String({ description: 'The task that created & updated this entry' }),
    ),
  },
  { description: 'A rule for auto-archiving image analysis by time and/or tag-history' },
)

export const AnalysisUpdateEvalSchema = t.Object(
  {
    analysis_status: t.Optional(t.String()),
    annotations: t.Optional(t.Object({})),
    image_digest: t.Optional(t.String()),
  },
  { description: 'Evaluation Results for an entity (current or last)' },
)

export const NotificationBaseSchema = t.Object(
  {
    created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    dataId: t.Optional(t.String()),
    last_updated: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    max_tries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    queueId: t.Optional(t.String()),
    record_state_key: t.Optional(t.String({ default: 'active' })),
    record_state_val: t.Optional(t.Union([t.String(), t.Null()])),
    tries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    userId: t.Optional(t.String()),
  },
  { description: 'base object for Notifications (every notification has this basic structure)' },
)

export const BaseNotificationDataSchema = t.Object(
  {
    notification_type: t.Optional(t.String()),
    notification_user: t.Optional(t.String()),
    notification_user_email: t.Optional(t.String()),
  },
  { description: 'Every notification has a payload, which follows this basic structure' },
)

export const GenericNotificationPayloadSchema = t.Object(
  {
    notificationId: t.Optional(t.String()),
    subscription_key: t.Optional(t.String()),
    subscription_type: t.Optional(t.String()),
    userId: t.Optional(t.String()),
  },
  { description: 'Parent class for Notification Payloads' },
)

export const AnalysisUpdateNotificationPayloadSchema = t.Intersect([
  GenericNotificationPayloadSchema,
  t.Object({
    annotations: t.Optional(
      t.Union([t.Object({}, { description: 'List of Corresponding Image Annotations' }), t.Null()]),
    ),
    curr_eval: t.Optional(AnalysisUpdateEvalSchema),
    last_eval: t.Optional(AnalysisUpdateEvalSchema),
  }),
])

export const AnalysisUpdateNotificationDataSchema = t.Intersect([
  BaseNotificationDataSchema,
  t.Object({ notification_payload: t.Optional(AnalysisUpdateNotificationPayloadSchema) }),
])

export const AnalysisUpdateNotificationSchema = t.Intersect([
  NotificationBaseSchema,
  t.Object(
    { data: t.Optional(AnalysisUpdateNotificationDataSchema) },
    { description: 'The Notification Object definition for Tag Update Notifications' },
  ),
])

export const AnchoreErrorCodeSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the error code' })),
    name: t.Optional(t.String({ description: 'Error code name' })),
  },
  { description: 'A description of an anchore error code (name, description)' },
)

export const ImageContentSchema = t.Object(
  {},
  {
    description:
      'A metadata content record for a specific image, containing different content type entries',
  },
)

export const ImageDetailSchema = t.Object(
  {
    created_at: t.Optional(t.Date()),
    dockerfile: t.Optional(t.Union([t.String(), t.Null()])),
    fulldigest: t.Optional(
      t.String({
        description:
          'Full docker-pullable digest string including the registry url and repository necessary get the image',
      }),
    ),
    fulltag: t.Optional(
      t.String({ description: 'Full docker-pullable tag string referencing the image' }),
    ),
    imageDigest: t.Optional(
      t.String({ description: 'The parent Anchore Image record to which this detail maps' }),
    ),
    imageId: t.Optional(t.String()),
    last_updated: t.Optional(t.Date()),
    registry: t.Optional(t.String()),
    repo: t.Optional(t.String()),
    userId: t.Optional(t.String()),
  },
  {
    description:
      'A metadata detail record for a specific image. Multiple detail records may map a single catalog image.',
  },
)

export const AnchoreImageSchema = t.Object(
  {
    analysis_status: t.Optional(
      t.UnionEnum(['not_analyzed', 'analyzing', 'analyzed', 'analysis_failed'], {
        description: 'A state value for the current status of the analysis progress of the image',
        default: undefined,
      }),
    ),
    annotations: t.Optional(t.Object({})),
    created_at: t.Optional(t.Date()),
    imageDigest: t.Optional(t.String()),
    image_content: t.Optional(ImageContentSchema),
    image_detail: t.Optional(
      t.Array(ImageDetailSchema, {
        description: 'Details specific to an image reference and type such as tag and image source',
      }),
    ),
    image_status: t.Optional(
      t.UnionEnum(['active', 'inactive', 'disabled'], {
        description: 'State of the image',
        default: undefined,
      }),
    ),
    last_updated: t.Optional(t.Date()),
    record_version: t.Optional(
      t.String({
        description:
          'The version of the record, used for internal schema updates and data migrations.',
      }),
    ),
    userId: t.Optional(t.String()),
  },
  {
    description:
      'A unique image in the engine. May have multiple tags or references. Unique to an image content across registries or repositories.',
  },
)

export const AnchoreImageListSchema = t.Array(AnchoreImageSchema, {
  description: 'A list of Anchore Images',
})

export const AnchoreImageTagSummarySchema = t.Object(
  {
    analysis_status: t.Optional(t.String()),
    analyzed_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fulltag: t.Optional(t.String()),
    imageDigest: t.Optional(t.String()),
    imageId: t.Optional(t.String()),
    image_status: t.Optional(t.String()),
    parentDigest: t.Optional(t.String()),
    tag_detected_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'A unique image in the engine.' },
)

export const AnchoreImageTagSummaryListSchema = t.Array(AnchoreImageTagSummarySchema, {
  description: 'a list of AnchoreImageTagSummary objects',
})

export const AnnotationsSchema = t.Object(
  {},
  { description: 'Simple key/value pairs where the value may be optional' },
)

export const ApiErrorResponseSchema = t.Object(
  {
    code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    detail: t.Optional(
      t.Object(
        {},
        {
          description:
            'Details structure for additional information about the error if available. Content and structure will be error specific.',
        },
      ),
    ),
    error_type: t.Optional(t.String()),
    message: t.Optional(t.String()),
  },
  { description: 'Generic HTTP API error response' },
)

export const ArchiveSummarySchema = t.Object(
  {
    images: t.Optional(AnalysisArchiveSummarySchema),
    rules: t.Optional(AnalysisArchiveRulesSummarySchema),
  },
  {
    description:
      "A summarization of the available archives, a place to for long-term storage of audit, analysis, or other data to remove it from the system's working set but keep it available.",
  },
)

export const TagEntrySchema = t.Object(
  {
    detected_at: t.Optional(
      t.Date({
        description:
          'The timestamp at which the Anchore Engine detected this tag was mapped to the image digest. Does not necessarily indicate when the tag was actually pushed to the registry.',
      }),
    ),
    pullstring: t.Optional(
      t.String({
        description: 'The pullable string for the tag. E.g. "docker.io/library/node:latest"',
      }),
    ),
    registry: t.Optional(
      t.String({ description: 'The registry hostname:port section of the pull string' }),
    ),
    repository: t.Optional(t.String({ description: 'The repository section of the pull string' })),
    tag: t.Optional(t.String({ description: 'The tag-only section of the pull string' })),
  },
  { description: 'A docker-pullable tag value as well as deconstructed components' },
)

export const ArchivedAnalysisSchema = t.Object({
  analyzed_at: t.Optional(t.Date()),
  annotations: t.Optional(
    t.Object({}, { description: 'User provided annotations as key-value pairs' }),
  ),
  archive_size_bytes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The size, in bytes, of the analysis archive file',
    }),
  ),
  created_at: t.Optional(t.Date()),
  imageDigest: t.Optional(
    t.String({
      description:
        'The image digest (digest of the manifest describing the image, per docker spec)',
    }),
  ),
  image_detail: t.Optional(
    t.Array(TagEntrySchema, { description: 'List of tags associated with the image digest' }),
  ),
  last_updated: t.Optional(t.Date()),
  parentDigest: t.Optional(
    t.String({ description: 'The digest of a parent manifest (for manifest-list images)' }),
  ),
  status: t.Optional(
    t.UnionEnum(['archiving', 'archived', 'deleting', 'deleted'], {
      description: 'The archival status',
      default: undefined,
    }),
  ),
})

export const ArchivedAnalysesSchema = t.Array(ArchivedAnalysisSchema, {
  description: 'List of archived analyses',
})

export const CVSSV2ScoresSchema = t.Object({
  base_score: t.Optional(t.Union([t.Number(), t.Null()])),
  exploitability_score: t.Optional(t.Union([t.Number(), t.Null()])),
  impact_score: t.Optional(t.Union([t.Number(), t.Null()])),
})

export const CVSSV3ScoresSchema = t.Object({
  base_score: t.Optional(t.Union([t.Number(), t.Null()])),
  exploitability_score: t.Optional(t.Union([t.Number(), t.Null()])),
  impact_score: t.Optional(t.Union([t.Number(), t.Null()])),
})

export const ContentFilesResponseSchema = t.Object(
  {
    content: t.Optional(
      t.Array(
        t.Object({
          filename: t.Optional(t.String()),
          gid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          linkdest: t.Optional(t.Union([t.String(), t.Null()])),
          mode: t.Optional(t.String()),
          sha256: t.Optional(t.Union([t.String(), t.Null()])),
          size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.String()),
          uid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    content_type: t.Optional(t.String()),
    imageDigest: t.Optional(t.String()),
  },
  { description: 'File content listings from images' },
)

export const ContentJAVAPackageResponseSchema = t.Object(
  {
    content: t.Optional(
      t.Array(
        t.Object({
          cpes: t.Optional(
            t.Array(t.String(), {
              description:
                'A list of Common Platform Enumerations that may uniquely identify the package',
            }),
          ),
          'implementation-version': t.Optional(t.String()),
          location: t.Optional(t.String()),
          'maven-version': t.Optional(t.String()),
          origin: t.Optional(t.String()),
          package: t.Optional(t.String()),
          'specification-version': t.Optional(t.String()),
          type: t.Optional(t.String()),
        }),
      ),
    ),
    content_type: t.Optional(t.String()),
    imageDigest: t.Optional(t.String()),
  },
  { description: 'Java package content listings from images' },
)

export const MalwareScanSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ description: 'Indicates if the scanner is enabled' })),
    findings: t.Optional(
      t.Array(
        t.Object({
          path: t.Optional(t.String({ description: "A path for a file in the image's rootfs" })),
          signature: t.Optional(
            t.String({ description: 'The malware signature found at the path' }),
          ),
        }),
      ),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        { description: 'Open schema for scanner-specific metadata related to the scan result' },
      ),
    ),
    scanner: t.Optional(
      t.String({ description: 'The name of the scanner that produced the finding' }),
    ),
  },
  { description: 'A single scan from a scanner' },
)

export const ContentMalwareResponseSchema = t.Object(
  {
    content: t.Optional(
      t.Array(MalwareScanSchema, {
        description: 'List of malware scan results, one per scanner configured to run',
      }),
    ),
    content_type: t.Optional(t.String()),
    imageDigest: t.Optional(t.String()),
  },
  { description: 'Malware listing response' },
)

export const ContentPackageResponseSchema = t.Object(
  {
    content: t.Optional(
      t.Array(
        t.Object({
          cpes: t.Optional(
            t.Array(t.String(), {
              description:
                'A list of Common Platform Enumerations that may uniquely identify the package',
            }),
          ),
          license: t.Optional(
            t.String({ description: "Deprecated in favor of the 'licenses' field\"" }),
          ),
          licenses: t.Optional(t.Array(t.String())),
          location: t.Optional(t.String()),
          origin: t.Optional(t.String()),
          package: t.Optional(t.String()),
          size: t.Optional(t.String()),
          type: t.Optional(t.String()),
          version: t.Optional(t.String()),
        }),
      ),
    ),
    content_type: t.Optional(t.String()),
    imageDigest: t.Optional(t.String()),
  },
  { description: 'Package content listings from images' },
)

export const ContentResponseSchema = t.Object(
  {
    content: t.Optional(t.Array(t.Object({}))),
    content_type: t.Optional(t.String()),
    imageDigest: t.Optional(t.String()),
  },
  { description: 'Generic wrapper for content listings from images' },
)

export const CredentialListSchema = t.Array(AccessCredentialSchema)

export const DeleteImageResponseSchema = t.Object(
  {
    detail: t.Optional(t.String()),
    digest: t.String(),
    status: t.UnionEnum(['not_found', 'deleting', 'delete_failed'], {
      description: 'Current status of the image deletion',
      default: undefined,
    }),
  },
  { description: 'Image deletion response containing status and details' },
)

export const DeleteImageResponseListSchema = t.Array(DeleteImageResponseSchema, {
  description: 'A list of delete image responses',
})

export const EventDescriptionSchema = t.Object(
  {
    message: t.Optional(t.String({ description: 'The message associated with the event type' })),
    name: t.Optional(
      t.String({
        description:
          'The event type. The last component of the fully-qualified event_type (category.subcategory.event)',
      }),
    ),
    resource_type: t.Optional(
      t.String({ description: 'The type of resource this event is generated from' }),
    ),
    type: t.Optional(
      t.String({
        description: 'The fully qualified event type as would be seen in the event payload',
      }),
    ),
  },
  { description: 'A description of an event type' },
)

export const EventSubcategorySchema = t.Object(
  {
    description: t.Optional(t.String()),
    events: t.Optional(t.Array(EventDescriptionSchema)),
    name: t.Optional(t.String()),
  },
  { description: 'A collection of events related to each other' },
)

export const EventCategorySchema = t.Object(
  {
    category: t.Optional(t.String()),
    description: t.Optional(t.String()),
    subcategories: t.Optional(t.Array(EventSubcategorySchema)),
  },
  { description: 'A collection of event subcategories' },
)

export const EventResponseSchema = t.Object(
  {
    created_at: t.Optional(t.Date()),
    event: t.Optional(
      t.Object({
        category: t.Optional(t.String()),
        details: t.Optional(t.Object({})),
        level: t.Optional(t.String()),
        message: t.Optional(t.String()),
        resource: t.Optional(
          t.Object({
            id: t.Optional(t.String()),
            type: t.Optional(t.String()),
            user_id: t.Optional(t.String()),
          }),
        ),
        source: t.Optional(
          t.Object({
            base_url: t.Optional(t.String()),
            hostid: t.Optional(t.String()),
            request_id: t.Optional(t.String()),
            servicename: t.Optional(t.String()),
          }),
        ),
        timestamp: t.Optional(t.Date()),
        type: t.Optional(t.String()),
      }),
    ),
    generated_uuid: t.Optional(t.String()),
  },
  {
    description:
      'A record of occurance of an asynchronous event triggered either by system or by user activity',
  },
)

export const EventTypesListSchema = t.Array(EventCategorySchema, {
  description: 'Array of EventCategory objects',
})

export const EventsListSchema = t.Object(
  {
    item_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of events in this page' }),
    ),
    next_page: t.Optional(
      t.Boolean({
        description: 'Boolean flag, True indicates there are more events and False otherwise',
      }),
    ),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Page number of this result set' }),
    ),
    results: t.Optional(t.Array(EventResponseSchema, { description: 'List of events' })),
  },
  { description: 'Response envelope for paginated listing of events' },
)

export const FeedGroupMetadataSchema = t.Object({
  created_at: t.Optional(t.Date()),
  last_sync: t.Optional(t.Date()),
  name: t.Optional(t.String()),
  record_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const FeedMetadataSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        description: 'Date the metadata record was created in engine (first seen on source)',
      }),
    ),
    groups: t.Optional(t.Array(FeedGroupMetadataSchema)),
    last_full_sync: t.Optional(t.Date()),
    name: t.Optional(t.String({ description: 'name of the feed' })),
    updated_at: t.Optional(t.Date({ description: 'Date the metadata was last updated' })),
  },
  {
    description:
      'Metadata on a single feed based on what the engine finds from querying the endpoints',
  },
)

export const GroupSyncResultSchema = t.Object({
  group: t.Optional(t.String({ description: 'The name of the group' })),
  status: t.Optional(t.UnionEnum(['success', 'failure'], { default: undefined })),
  total_time_seconds: t.Optional(
    t.Number({ description: 'The duration of the group sync in seconds' }),
  ),
  updated_image_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The number of images updated by the this group sync, across all accounts. This is typically only non-zero for vulnerability feeds which update images' vulnerability results during the sync.",
    }),
  ),
  updated_record_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of feed data records synced down as either updates or new records',
    }),
  ),
})

export const FeedSyncResultSchema = t.Object(
  {
    feed: t.Optional(t.String({ description: 'The name of the feed synced' })),
    groups: t.Optional(
      t.Array(GroupSyncResultSchema, { description: 'Array of group sync results' }),
    ),
    status: t.Optional(
      t.UnionEnum(['success', 'failure'], {
        description: 'The result of the sync operations, either co',
        default: undefined,
      }),
    ),
    total_time_seconds: t.Optional(
      t.Number({
        description:
          'The duratin, in seconds, of the sync of the feed, the sum of all the group syncs',
      }),
    ),
  },
  { description: 'The result of a sync of a single feed' },
)

export const FeedSyncResultsSchema = t.Array(FeedSyncResultSchema, {
  description:
    'An array of feed sync summaries representing the result of an explicit feed sync operation',
})

export const RegexContentMatchSchema = t.Object(
  {
    lines: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'A list of line numbers in the file that matched the regex',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name associated with the regular expression' })),
    regex: t.Optional(t.String({ description: 'The regular expression used for the match' })),
  },
  { description: 'Match of a named regex on a file' },
)

export const FileContentSearchResultSchema = t.Object(
  { matches: t.Optional(t.Array(RegexContentMatchSchema)), path: t.Optional(t.String()) },
  { description: 'The retrieved file entry including content (b64 encoded)' },
)

export const FileContentSearchListSchema = t.Array(FileContentSearchResultSchema, {
  description: 'Simple array of RetrievedFileMetadata objects',
})

export const TriggerParamSpecSchema = t.Object({
  description: t.Optional(t.String()),
  example: t.Optional(
    t.Union([
      t.String({
        description:
          'An example value for the parameter (encoded as a string if the parameter is an object or list type)',
      }),
      t.Null(),
    ]),
  ),
  name: t.Optional(t.String({ description: 'Parameter name as it appears in policy document' })),
  required: t.Optional(t.Boolean({ description: 'Is this a required parameter or optional' })),
  state: t.Optional(
    t.UnionEnum(['active', 'deprecated', 'eol'], {
      description: 'State of the trigger parameter',
      default: undefined,
    }),
  ),
  superceded_by: t.Optional(
    t.Union([
      t.String({
        description:
          'The name of another trigger that supercedes this on functionally if this is deprecated',
      }),
      t.Null(),
    ]),
  ),
  validator: t.Optional(
    t.Object(
      {},
      {
        description:
          'If present, a definition for validation of input. Typically a jsonschema object that can be used to validate an input against.',
      },
    ),
  ),
})

export const TriggerSpecSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Trigger description for what it tests and when it will fire during evaluation',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'Name of the trigger as it would appear in a policy document' }),
    ),
    parameters: t.Optional(
      t.Array(TriggerParamSpecSchema, {
        description: 'The list of parameters that are valid for this trigger',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['active', 'deprecated', 'eol'], {
        description: 'State of the trigger',
        default: undefined,
      }),
    ),
    superceded_by: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of another trigger that supercedes this on functionally if this is deprecated',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Definition of a trigger and its parameters' },
)

export const GateSpecSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the gate' })),
    name: t.Optional(
      t.String({ description: 'Gate name, as it would appear in a policy document' }),
    ),
    state: t.Optional(
      t.UnionEnum(['active', 'deprecated', 'eol'], {
        description: "State of the gate and transitively all triggers it contains if not 'active'",
        default: undefined,
      }),
    ),
    superceded_by: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of another trigger that supercedes this on functionally if this is deprecated',
        }),
        t.Null(),
      ]),
    ),
    triggers: t.Optional(
      t.Array(TriggerSpecSchema, {
        description: 'List of the triggers that can fire for this Gate',
      }),
    ),
  },
  {
    description:
      'A description of the set of gates available in this engine and the triggers and parameters supported',
  },
)

export const ImageAnalysisReferencesSchema = t.Array(t.String({ description: 'Image digest' }), {
  description: 'List of image digests to archive',
})

export const ImageAnalysisReportSchema = t.Object(
  {},
  { description: 'Analysis report json to be imported' },
)

export const RegistryDigestSourceSchema = t.Union([
  t.Object(
    {
      creation_timestamp_override: t.Optional(
        t.Date({
          description:
            'Optional override of the image creation time to support proper tag history construction in cases of out-of-order analysis compared to registry history for the tag',
        }),
      ),
      dockerfile: t.Optional(
        t.String({
          pattern: '^[a-zA-Z0-9+/=]+$',
          description:
            'Base64 encoded content of the dockerfile used to build the image, if available.',
        }),
      ),
      pullstring: t.String({
        description: 'A digest-based pullstring (e.g. docker.io/nginx@sha256:123abc)',
      }),
      tag: t.String({
        description:
          'A valid docker tag reference (e.g. docker.io/nginx:latest) that will be associated with the image but not used to pull the image.',
      }),
    },
    {
      description:
        'An image reference using a digest in a registry, includes some extra tag and timestamp info in addition to the pull string to allow proper tag history reconstruction.',
    },
  ),
  t.Null(),
])

export const ImportContentDigestsSchema = t.Object(
  {
    dockerfile: t.Optional(
      t.String({ description: 'Digest for reference content for dockerfile' }),
    ),
    image_config: t.String({ description: 'Digest for reference content for image config' }),
    manifest: t.String({ description: 'Digest to reference content for the image manifest' }),
    packages: t.String({ description: 'Digest to use for the packages content' }),
    parent_manifest: t.Optional(
      t.String({ description: 'Digest for reference content for parent manifest' }),
    ),
  },
  { description: 'Digest of content to use in the final import' },
)

export const ImageImportManifestSchema = t.Union([
  t.Object({
    contents: ImportContentDigestsSchema,
    digest: t.String(),
    local_image_id: t.Optional(
      t.String({ description: 'An "imageId" as used by Docker if available' }),
    ),
    operation_uuid: t.String(),
    parent_digest: t.Optional(
      t.String({
        description:
          "The digest of the images's manifest-list parent if it was accessed from a multi-arch tag where the tag pointed to a manifest-list. This allows preservation of that relationship in the data",
      }),
    ),
    tags: t.Array(
      t.String({
        example: 'docker.io/library/nginx:latest',
        description: 'Full docker reference tags',
      }),
    ),
  }),
  t.Null(),
])

export const RegistryTagSourceSchema = t.Union([
  t.Object(
    {
      dockerfile: t.Optional(
        t.String({
          pattern: '^[a-zA-Z0-9+/=]+$',
          description:
            'Base64 encoded content of the dockerfile used to build the image, if available.',
        }),
      ),
      pullstring: t.String({
        description:
          'A docker pull string (e.g. docker.io/nginx:latest, or docker.io/nginx@sha256:abd) to retrieve the image',
      }),
    },
    {
      description:
        'An image reference using a tag in a registry, this is the most common source type.',
    },
  ),
  t.Null(),
])

export const ImageSourceSchema = t.Object(
  {
    archive: t.Optional(AnalysisArchiveSourceSchema),
    digest: t.Optional(RegistryDigestSourceSchema),
    import: t.Optional(ImageImportManifestSchema),
    tag: t.Optional(RegistryTagSourceSchema),
  },
  { description: 'A set of analysis source types. Only one may be set in any given request.' },
)

export const ImageAnalysisRequestSchema = t.Object(
  {
    annotations: t.Optional(
      t.Object(
        {},
        { description: 'Annotations to be associated with the added image in key/value form' },
      ),
    ),
    created_at: t.Optional(
      t.Date({
        description:
          "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
      }),
    ),
    digest: t.Optional(
      t.String({
        description:
          "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
      }),
    ),
    dockerfile: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9+/=]+$',
        description:
          "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
      }),
    ),
    image_type: t.Optional(
      t.String({
        description:
          'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
      }),
    ),
    source: t.Optional(ImageSourceSchema),
    tag: t.Optional(
      t.String({
        description:
          "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
      }),
    ),
  },
  {
    description:
      'A request to add an image to be watched and analyzed by the engine. Optionally include the dockerfile content. Either source, digest or tag must be present.',
  },
)

export const ImageContentDeleteResponseSchema = t.Object({})

export const ImageFilterSchema = t.Object(
  { digest: t.Optional(t.String()), tag: t.Optional(t.String()) },
  { description: 'Filter for an image list by id, tag, or digest, but not both' },
)

export const ImageImportContentResponseSchema = t.Object({
  created_at: t.Optional(t.Date()),
  digest: t.Optional(t.String()),
})

export const ImageImportOperationSchema = t.Object(
  {
    created_at: t.Optional(t.Date()),
    expires_at: t.Optional(t.Date()),
    status: t.Optional(
      t.UnionEnum(['pending', 'queued', 'processing', 'complete', 'failed', 'expired'], {
        default: undefined,
      }),
    ),
    uuid: t.Optional(t.String()),
  },
  {
    description:
      'An import record, creating a unique identifier for referencing the operation as well as its state',
  },
)

export const ImageImportsSchema = t.Array(ImageImportOperationSchema)

export const ImportPackageRelationshipSchema = t.Object({
  child: t.String(),
  metadata: t.Optional(t.Object({})),
  parent: t.String(),
  type: t.String(),
})

export const ImportPackageLocationSchema = t.Object({
  layerID: t.Optional(t.String()),
  path: t.String(),
})

export const ImportPackageSchema = t.Object({
  cpes: t.Array(t.String()),
  foundBy: t.Optional(t.String()),
  id: t.Optional(t.String()),
  language: t.String(),
  licenses: t.Array(t.String()),
  locations: t.Array(ImportPackageLocationSchema),
  metadata: t.Optional(t.Object({})),
  metadataType: t.String(),
  name: t.String(),
  purl: t.Optional(t.String()),
  type: t.String(),
  version: t.String(),
})

export const ImportDescriptorSchema = t.Object({ name: t.String(), version: t.String() })

export const ImportDistributionSchema = t.Object({
  idLike: t.String(),
  name: t.String(),
  version: t.String(),
})

export const ImportSchemaSchema = t.Object({ url: t.String(), version: t.String() })

export const ImportSourceSchema = t.Object({ target: t.Object({}), type: t.String() })

export const ImagePackageManifestSchema = t.Object({
  artifactRelationships: t.Optional(t.Array(ImportPackageRelationshipSchema)),
  artifacts: t.Array(ImportPackageSchema),
  descriptor: t.Optional(ImportDescriptorSchema),
  distro: ImportDistributionSchema,
  schema: t.Optional(ImportSchemaSchema),
  source: ImportSourceSchema,
})

export const ImageRefSchema = t.Object(
  { type: t.UnionEnum(['tag', 'digest', 'id'], { default: undefined }), value: t.String() },
  { description: 'A reference to an image' },
)

export const ImageReferenceSchema = t.Object(
  {
    analyzed_at: t.Optional(
      t.String({
        description:
          "Timestamp, in rfc3339 format, indicating when the image state became 'analyzed' in Anchore Engine.",
      }),
    ),
    digest: t.Optional(t.String({ description: 'The image digest' })),
    id: t.Optional(t.String({ description: 'The image id if available' })),
    tag_history: t.Optional(t.Array(TagEntrySchema)),
  },
  {
    description:
      'A summary of an image identity, including digest, id (if available), and any tags known to have ever been mapped to the digest',
  },
)

export const ImageSelectionRuleSchema = t.Object({
  id: t.Optional(t.String()),
  image: ImageRefSchema,
  name: t.String(),
  registry: t.String(),
  repository: t.String(),
})

export const PackageReferenceSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Package name' })),
    type: t.Optional(
      t.String({ description: 'Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)' }),
    ),
    version: t.Optional(
      t.Union([
        t.String({
          description: 'A version for the package. If null, then references all versions',
        }),
        t.Null(),
      ]),
    ),
    will_not_fix: t.Optional(
      t.Boolean({ description: 'Whether a vendor will or will not fix a vulnerabitlity' }),
    ),
  },
  {
    description:
      'A record of a software item which is vulnerable or carries a fix for a vulnerability',
  },
)

export const ImageWithPackagesSchema = t.Object(
  {
    image: t.Optional(ImageReferenceSchema),
    packages: t.Optional(t.Array(PackageReferenceSchema)),
  },
  { description: 'An image record that contains packages' },
)

export const ImportContentDigestListSchema = t.Array(
  t.String({ description: 'String digest of an uploaded content' }),
)

export const LocalAnalysisSourceSchema = t.Object({ digest: t.Optional(t.String()) })

export const MappingRuleSchema = t.Object({
  id: t.Optional(t.String()),
  image: ImageRefSchema,
  name: t.String(),
  policy_id: t.Optional(
    t.String({
      description:
        'Optional single policy to evalute, if set will override any value in policy_ids, for backwards compatibility. Generally, policy_ids should be used even with a array of length 1.',
    }),
  ),
  policy_ids: t.Optional(
    t.Array(t.String({ description: 'PolicyId to evaluate' }), {
      description: 'List of policyIds to evaluate in order, to completion',
    }),
  ),
  registry: t.String(),
  repository: t.String(),
  whitelist_ids: t.Optional(t.Array(t.String())),
})

export const MetadataResponseSchema = t.Object(
  {
    imageDigest: t.Optional(t.String()),
    metadata: t.Optional(t.Unknown()),
    metadata_type: t.Optional(t.String()),
  },
  { description: 'Generic wrapper for metadata listings from images' },
)

export const NativeSbomSchema = t.Object({})

export const NvdDataObjectSchema = t.Object({
  cvss_v2: t.Optional(CVSSV2ScoresSchema),
  cvss_v3: t.Optional(CVSSV3ScoresSchema),
  id: t.Optional(t.String({ description: 'NVD Vulnerability ID' })),
})

export const NvdDataListSchema = t.Array(NvdDataObjectSchema, {
  description: 'List of Nvd Data objects',
})

export const PaginationPropertiesSchema = t.Object(
  {
    next_page: t.Optional(
      t.String({
        description: 'True if additional pages exist (page + 1) or False if this is the last page',
      }),
    ),
    page: t.Optional(
      t.String({
        description:
          'The page number returned (should match the requested page query string param)',
      }),
    ),
    returned_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of items sent in this response',
      }),
    ),
  },
  {
    description:
      'Properties for common pagination handling to be included in any wrapping object that needs pagination elements',
  },
)

export const PaginatedImageListSchema = t.Intersect(
  [PaginationPropertiesSchema, t.Object({ images: t.Optional(t.Array(ImageWithPackagesSchema)) })],
  { description: 'Pagination wrapped list of images that match some filter' },
)

export const VulnerabilityReferenceSchema = t.Object(
  {
    source: t.Optional(t.String({ description: 'The reference source' })),
    tags: t.Optional(t.Array(t.String())),
    url: t.Optional(t.String({ description: 'The reference url' })),
  },
  { description: 'An external link/reference' },
)

export const VendorDataObjectSchema = t.Object({
  cvss_v2: t.Optional(CVSSV2ScoresSchema),
  cvss_v3: t.Optional(CVSSV3ScoresSchema),
  id: t.Optional(t.String({ description: 'Vendor Vulnerability ID' })),
})

export const VendorDataListSchema = t.Array(VendorDataObjectSchema, {
  description: 'List of Vendor Data objects',
})

export const StandaloneVulnerabilitySchema = t.Object(
  {
    affected_packages: t.Optional(
      t.Array(PackageReferenceSchema, {
        description:
          'The array of packages (typically packages) that are vulnerable-to or provide fixes-for this vulnerability',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Description of the vulnerability if available' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Vulnerability identifier. May be CVE-X, RHSA-X, etc. Not necessarily unique across namespaces',
      }),
    ),
    link: t.Optional(
      t.String({
        description:
          'URL for the upstream CVE record in the reporting source (e.g. ubuntu security tracker)',
      }),
    ),
    namespace: t.Optional(
      t.String({
        description:
          'The namespace for the vulnerability record to avoid conflicts for the same id in different distros or sources (e.g. deb vs ubuntu for same CVE)',
      }),
    ),
    nvd_data: t.Optional(NvdDataListSchema),
    references: t.Optional(
      t.Array(VulnerabilityReferenceSchema, { description: 'List of references including' }),
    ),
    severity: t.Optional(
      t.UnionEnum(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical'], {
        description: 'Severity label specific to the namepsace',
        default: undefined,
      }),
    ),
    vendor_data: t.Optional(VendorDataListSchema),
  },
  {
    description:
      'A single vulnerability record in a single namespace, the unique key is the combination of the id and namespace',
  },
)

export const PaginatedVulnerabilityListSchema = t.Intersect(
  [
    PaginationPropertiesSchema,
    t.Object({
      vulnerabilities: t.Optional(
        t.Array(StandaloneVulnerabilitySchema, {
          description:
            'The listing of matching vulnerabilities for the query subject to pagination',
        }),
      ),
    }),
  ],
  { description: 'A paginated listing of vulnerability records sorted by ID in descending order' },
)

export const VulnerablePackageReferenceSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Package name' })),
    namespace: t.Optional(t.String({ description: 'Vulnerability namespace of affected package' })),
    severity: t.Optional(t.String({ description: 'Severity of vulnerability affecting package' })),
    type: t.Optional(
      t.String({ description: 'Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)' }),
    ),
    version: t.Optional(
      t.Union([
        t.String({
          description: 'A version for the package. If null, then references all versions',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'A record of a software item which is vulnerable or carries a fix for a vulnerability',
  },
)

export const VulnerableImageSchema = t.Object(
  {
    affected_packages: t.Optional(t.Array(VulnerablePackageReferenceSchema)),
    image: t.Optional(ImageReferenceSchema),
  },
  {
    description:
      'A record of an image vulnerable to some known vulnerability. Includes vulnerable package information',
  },
)

export const PaginatedVulnerableImageListSchema = t.Intersect(
  [PaginationPropertiesSchema, t.Object({ images: t.Optional(t.Array(VulnerableImageSchema)) })],
  { description: 'Pagination wrapped list of images with vulnerabilties that match some filter' },
)

export const PolicyRuleSchema = t.Object(
  {
    action: t.UnionEnum(['GO', 'STOP', 'WARN'], { default: undefined }),
    gate: t.String(),
    id: t.Optional(t.String()),
    params: t.Optional(t.Array(t.Object({ name: t.String(), value: t.String() }))),
    trigger: t.String(),
  },
  {
    description:
      'A rule that defines and decision value if the match is found true for a given image.',
  },
)

export const PolicySchema = t.Object({
  comment: t.Optional(t.String()),
  id: t.String(),
  name: t.Optional(t.String()),
  rules: t.Optional(t.Array(PolicyRuleSchema)),
  version: t.String(),
})

export const WhitelistItemSchema = t.Object(
  {
    expires_on: t.Optional(t.Date()),
    gate: t.String(),
    id: t.Optional(t.String()),
    trigger_id: t.String(),
  },
  {
    description:
      'Identifies a specific gate and trigger match from a policy against an image and indicates it should be ignored in final policy decisions',
  },
)

export const WhitelistSchema = t.Object(
  {
    comment: t.Optional(t.String()),
    id: t.String(),
    items: t.Optional(t.Array(WhitelistItemSchema)),
    name: t.Optional(t.String()),
    version: t.String(),
  },
  { description: 'A collection of whitelist items to match a policy evaluation against.' },
)

export const PolicyBundleSchema = t.Object(
  {
    blacklisted_images: t.Optional(
      t.Array(ImageSelectionRuleSchema, {
        description:
          'List of mapping rules that define which images should always result in a STOP/FAIL policy result regardless of policy content or presence in whitelisted_images',
      }),
    ),
    comment: t.Optional(t.String({ description: 'Description of the bundle, human readable' })),
    id: t.String({ description: 'Id of the bundle' }),
    mappings: t.Array(MappingRuleSchema, {
      description:
        'Mapping rules for defining which policy and whitelist(s) to apply to an image based on a match of the image tag or id. Evaluated in order.',
    }),
    name: t.Optional(t.String({ description: 'Human readable name for the bundle' })),
    policies: t.Array(PolicySchema, {
      description:
        'Policies which define the go/stop/warn status of an image using rule matches on image properties',
    }),
    version: t.String({ description: 'Version id for this bundle format' }),
    whitelisted_images: t.Optional(
      t.Array(ImageSelectionRuleSchema, {
        description:
          'List of mapping rules that define which images should always be passed (unless also on the blacklist), regardless of policy result.',
      }),
    ),
    whitelists: t.Optional(
      t.Array(WhitelistSchema, {
        description:
          'Whitelists which define which policy matches to disregard explicitly in the final policy decision',
      }),
    ),
  },
  {
    description:
      'A bundle containing a set of policies, whitelists, and rules for mapping them to specific images',
  },
)

export const PolicyBundleRecordSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({
        description: 'True if the bundle is currently defined to be used automatically',
      }),
    ),
    created_at: t.Optional(t.Date()),
    last_updated: t.Optional(t.Date()),
    policyId: t.Optional(t.String({ description: "The bundle's identifier" })),
    policy_source: t.Optional(
      t.String({ description: 'Source location of where the policy bundle originated' }),
    ),
    policybundle: t.Optional(PolicyBundleSchema),
    userId: t.Optional(t.String({ description: 'UserId of the user that owns the bundle' })),
  },
  { description: 'A policy bundle plus some metadata' },
)

export const PolicyBundleListSchema = t.Array(PolicyBundleRecordSchema, {
  description: 'List of PolicyBundleRecord objects',
})

export const PolicyEvalNotificationPayloadSchema = t.Intersect([
  GenericNotificationPayloadSchema,
  t.Object({
    annotations: t.Optional(
      t.Union([t.Object({}, { description: 'List of Corresponding Image Annotations' }), t.Null()]),
    ),
    curr_eval: t.Optional(t.Object({}, { description: 'The Current Policy Evaluation result' })),
    last_eval: t.Optional(t.Object({}, { description: 'The Previous Policy Evaluation result' })),
  }),
])

export const PolicyEvalNotificationDataSchema = t.Intersect([
  BaseNotificationDataSchema,
  t.Object({ notification_payload: t.Optional(PolicyEvalNotificationPayloadSchema) }),
])

export const PolicyEvalNotificationSchema = t.Intersect([
  NotificationBaseSchema,
  t.Object(
    { data: t.Optional(PolicyEvalNotificationDataSchema) },
    { description: 'The Notification Object definition for Policy Eval Notifications' },
  ),
])

export const PolicyEvaluationSchema = t.Object({}, { description: 'Evaluation response object' })

export const PolicyEvaluationListSchema = t.Array(PolicyEvaluationSchema, {
  description: 'Evaluation response object',
})

export const RegistryConfigurationSchema = t.Object(
  {
    created_at: t.Optional(t.Date()),
    last_upated: t.Optional(t.Date()),
    registry: t.Optional(
      t.String({
        description:
          'hostname:port string for accessing the registry, as would be used in a docker pull operation',
      }),
    ),
    registry_name: t.Optional(
      t.String({ description: 'human readable name associated with registry record' }),
    ),
    registry_type: t.Optional(t.String({ description: 'Type of registry' })),
    registry_user: t.Optional(
      t.String({ description: 'Username portion of credential to use for this registry' }),
    ),
    registry_verify: t.Optional(
      t.Boolean({ description: 'Use TLS/SSL verification for the registry URL' }),
    ),
    userId: t.Optional(t.String({ description: 'Engine user that owns this registry entry' })),
  },
  {
    description:
      'A registry entry describing the endpoint and credentials for a registry to pull images from',
  },
)

export const RegistryConfigurationListSchema = t.Array(RegistryConfigurationSchema, {
  description: 'List of registry configurations',
})

export const RegistryConfigurationRequestSchema = t.Object(
  {
    registry: t.Optional(
      t.String({
        description:
          'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
      }),
    ),
    registry_name: t.Optional(
      t.String({ description: 'human readable name associated with registry record' }),
    ),
    registry_pass: t.Optional(
      t.String({ description: 'Password portion of credential to use for this registry' }),
    ),
    registry_type: t.Optional(t.String({ description: 'Type of registry' })),
    registry_user: t.Optional(
      t.String({ description: 'Username portion of credential to use for this registry' }),
    ),
    registry_verify: t.Optional(
      t.Boolean({ description: 'Use TLS/SSL verification for the registry URL' }),
    ),
  },
  { description: 'A registry record describing the endpoint and credentials for a registry' },
)

export const RepositoryTagListSchema = t.Array(t.String(), {
  description: 'List of discovered tags in a repository',
})

export const RetrievedFileSchema = t.Object(
  { b64_content: t.Optional(t.String()), path: t.Optional(t.String()) },
  { description: 'The retrieved file entry including content (b64 encoded)' },
)

export const RetrievedFileListSchema = t.Array(RetrievedFileSchema, {
  description: 'Simple array of RetrievedFileMetadata objects',
})

export const SecretSearchResultSchema = t.Object(
  { matches: t.Optional(t.Array(RegexContentMatchSchema)), path: t.Optional(t.String()) },
  { description: 'The retrieved file entry including content (b64 encoded)' },
)

export const SecretSearchListSchema = t.Array(SecretSearchResultSchema, {
  description: 'Simple array of RetrievedFileMetadata objects',
})

export const StatusResponseSchema = t.Object(
  {
    available: t.Optional(t.Boolean()),
    busy: t.Optional(t.Boolean()),
    db_version: t.Optional(t.String()),
    detail: t.Optional(t.Object({})),
    message: t.Optional(t.String()),
    up: t.Optional(t.Boolean()),
    version: t.Optional(t.String()),
  },
  { description: 'System status response' },
)

export const ServiceSchema = t.Object(
  {
    base_url: t.Optional(
      t.String({ description: 'The url to reach the service, including port as needed' }),
    ),
    hostid: t.Optional(
      t.String({ description: 'The unique id of the host on which the service is executing' }),
    ),
    service_detail: t.Optional(StatusResponseSchema),
    servicename: t.Optional(t.String({ description: 'Registered service name' })),
    status: t.Optional(t.Boolean()),
    status_message: t.Optional(
      t.String({
        description:
          "A state indicating the condition of the service. Normal operation is 'registered'",
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'The version of the service as reported by the service implementation on registration',
      }),
    ),
  },
  { description: 'A service status record' },
)

export const ServiceListSchema = t.Array(ServiceSchema, {
  description: 'A list of service objects',
})

export const ServiceVersionSchema = t.Object(
  {
    api: t.Optional(
      t.Object(
        { version: t.Optional(t.String({ description: 'Semantic version of the api' })) },
        { description: 'Api Version string' },
      ),
    ),
    db: t.Optional(
      t.Object({
        schema_version: t.Optional(t.String({ description: 'Semantic version of the db schema' })),
      }),
    ),
    service: t.Optional(
      t.Object({
        version: t.Optional(
          t.String({ description: 'Semantic Version string of the service implementation' }),
        ),
      }),
    ),
  },
  { description: 'Version information for a service' },
)

export const SubscriptionSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Is the subscription currently active' })),
    subscription_id: t.Optional(
      t.String({ description: 'the unique id for this subscription record' }),
    ),
    subscription_key: t.Optional(
      t.String({
        description:
          'The key value that the subscription references. E.g. a tag value or a repo name.',
      }),
    ),
    subscription_type: t.Optional(t.String({ description: 'The type of the subscription' })),
    subscription_value: t.Optional(
      t.Union([t.String({ description: 'The value of the subscription target' }), t.Null()]),
    ),
    userId: t.Optional(t.String({ description: 'The userId of the subscribed user' })),
  },
  { description: 'Subscription entry' },
)

export const SubscriptionListSchema = t.Array(SubscriptionSchema, {
  description: 'List of subscriptions',
})

export const SubscriptionRequestSchema = t.Object(
  {
    subscription_key: t.Optional(t.String()),
    subscription_type: t.Optional(t.String()),
    subscription_value: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'A subscription entry to add to the system' },
)

export const SubscriptionUpdateSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Toggle the subscription processing on or off' })),
    subscription_value: t.Optional(
      t.Union([
        t.String({
          description: 'The new subscription value, e.g. the new tag to be subscribed to',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'A modification to a subscription entry to change its status or value' },
)

export const SystemStatusResponseSchema = t.Object(
  { service_states: t.Optional(ServiceListSchema) },
  { description: 'System status response' },
)

export const TagUpdateNotificationPayloadSchema = t.Intersect([
  GenericNotificationPayloadSchema,
  t.Object({
    annotations: t.Optional(
      t.Union([t.Object({}, { description: 'List of Corresponding Image Annotations' }), t.Null()]),
    ),
    curr_eval: t.Optional(
      t.Array(t.Unknown(), { description: 'A list containing the current image digest' }),
    ),
    last_eval: t.Optional(
      t.Array(t.Unknown(), { description: 'A list containing the previous image digests' }),
    ),
  }),
])

export const TagUpdateNotificationDataSchema = t.Intersect([
  BaseNotificationDataSchema,
  t.Object({ notification_payload: t.Optional(TagUpdateNotificationPayloadSchema) }),
])

export const TagUpdateNotificationSchema = t.Intersect([
  NotificationBaseSchema,
  t.Object(
    { data: t.Optional(TagUpdateNotificationDataSchema) },
    { description: 'The Notification Object definition for Tag Update Notifications' },
  ),
])

export const TokenResponseSchema = t.Object({
  token: t.String({ description: 'The token content' }),
})

export const UserSchema = t.Object(
  {
    created_at: t.Optional(t.Date({ description: 'The timestampt the user record was created' })),
    last_updated: t.Optional(
      t.Date({ description: 'The timestamp of the last update to this record' }),
    ),
    source: t.Optional(
      t.String({
        description:
          'If the user is external, this is the source that the user was initialized from. All other user types have this set to null',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['native', 'internal', 'external'], {
        description: "The user's type",
        default: undefined,
      }),
    ),
    username: t.String({ description: 'The username to authenticate with' }),
  },
  {
    description:
      'A username for authenticating with one or more types of credentials. User type defines the expected credentials allowed for the user. Native users have passwords, External users have no credential internally. Internal users are service/system users for inter-service communication.',
  },
)

export const UserCreationRequestSchema = t.Object(
  {
    password: t.String({
      pattern: '.{6,128}$',
      description: 'The initial password for the user, must be at least 6 characters, up to 128',
    }),
    username: t.String({
      pattern: '^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$',
      description: 'The username to create',
    }),
  },
  {
    description:
      'A payload for creating a new user, includes the username and password in a single request',
  },
)

export const UserListSchema = t.Array(UserSchema)

export const VulnDiffResultSchema = t.Object(
  {
    added: t.Optional(t.Array(t.Unknown())),
    removed: t.Optional(t.Array(t.Unknown())),
    updated: t.Optional(t.Array(t.Unknown())),
  },
  { description: 'The results of the comparing two vulnerability records during an update' },
)

export const VulnUpdateNotificationPayloadSchema = t.Intersect([
  GenericNotificationPayloadSchema,
  t.Object({
    annotations: t.Optional(
      t.Union([t.Object({}, { description: 'List of Corresponding Image Annotations' }), t.Null()]),
    ),
    diff_vulnerability_result: t.Optional(VulnDiffResultSchema),
    imageDigest: t.Optional(t.String()),
  }),
])

export const VulnUpdateNotificationDataSchema = t.Intersect([
  BaseNotificationDataSchema,
  t.Object({ notification_payload: t.Optional(VulnUpdateNotificationPayloadSchema) }),
])

export const VulnUpdateNotificationSchema = t.Intersect([
  NotificationBaseSchema,
  t.Object(
    { data: t.Optional(VulnUpdateNotificationDataSchema) },
    { description: 'The Notification Object definition for Tag Update Notifications' },
  ),
])

export const VulnerabilitySchema = t.Object({
  feed: t.Optional(
    t.String({ description: 'The name of the feed where vulnerability match was made' }),
  ),
  feed_group: t.Optional(
    t.String({ description: 'The name of the feed group where vulnerability match was made' }),
  ),
  fix: t.Optional(t.String({ description: 'The package containing a fix, if available' })),
  nvd_data: t.Optional(NvdDataListSchema),
  package: t.Optional(
    t.String({ description: 'The package name and version that are vulnerable in the image' }),
  ),
  package_cpe: t.Optional(
    t.String({
      description: 'The CPE string (if applicable) describing the package to vulnerability match',
    }),
  ),
  package_name: t.Optional(
    t.String({ description: 'The name of the vulnerable package artifact' }),
  ),
  package_path: t.Optional(
    t.String({
      description:
        'The location (if applicable) of the vulnerable package in the container filesystem',
    }),
  ),
  package_type: t.Optional(t.String({ description: 'The type of vulnerable package' })),
  package_version: t.Optional(
    t.String({ description: 'The version of the vulnerable package artifact' }),
  ),
  severity: t.Optional(t.String({ description: 'The severity of the vulnerability' })),
  url: t.Optional(
    t.String({ description: 'The url for more information about the vulnerability' }),
  ),
  vendor_data: t.Optional(VendorDataListSchema),
  vuln: t.Optional(
    t.String({
      description: 'The vulnerability identifier, such as CVE-2017-100, or RHSA-2017123',
    }),
  ),
  will_not_fix: t.Optional(
    t.Boolean({ description: 'Whether a vendor will fix or not fix the vulnerability' }),
  ),
})

export const VulnerabilityListSchema = t.Array(VulnerabilitySchema, {
  description: 'List of Vulnerability objects',
})

export const VulnerabilityResponseSchema = t.Object(
  {
    imageDigest: t.Optional(t.String()),
    vulnerabilities: t.Optional(VulnerabilityListSchema),
    vulnerability_type: t.Optional(t.String()),
  },
  { description: 'envelope containing list of vulnerabilities' },
)
