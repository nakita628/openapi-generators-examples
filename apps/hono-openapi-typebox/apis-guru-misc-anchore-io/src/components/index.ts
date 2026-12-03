import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AccessCredentialSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({ description: 'The timestamp of creation of the credential' }),
    ),
    type: Type.Literal('password', { description: 'The type of credential' }),
    value: Type.String({ description: 'The credential value (e.g. the password)' }),
  },
  {
    ref: 'AccessCredential',
    description:
      "A login credential mapped to a user identity. For password credentials, the username to present for Basic auth is the user's username from the user record",
  },
)

export type AccessCredential = Static<typeof AccessCredentialSchema>

export const AccountSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the account was created',
      }),
    ),
    email: Type.Optional(
      Type.String({ description: 'Optional email address associated with the account' }),
    ),
    last_updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The timestamp of the last update to the account metadata itself (not users or creds)',
      }),
    ),
    name: Type.String({ description: 'The account identifier, not updatable after creation' }),
    state: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled'), Type.Literal('deleting')], {
        description:
          'State of the account. Disabled accounts prevent member users from logging in, deleting accounts are disabled and pending deletion and will be removed once all owned resources are garbage collected by the system',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('admin'), Type.Literal('service')], {
        description:
          "The user type (admin vs user). If not specified in a POST request, 'user' is default",
      }),
    ),
  },
  { ref: 'Account', description: 'Account information' },
)

export type Account = Static<typeof AccountSchema>

export const AccountCreationRequestSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        pattern:
          "[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?",
        description: 'An optional email to associate with the account for contact purposes',
      }),
    ),
    name: Type.String({
      pattern: '^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$',
      description:
        'The account name to use. This will identify the account and must be globally unique in the system.',
    }),
  },
  {
    ref: 'AccountCreationRequest',
    description: 'An account to create/add to the system. If already exists will return 400.',
  },
)

export type AccountCreationRequest = Static<typeof AccountCreationRequestSchema>

export const AccountListSchema = Type.Array(AccountSchema, { ref: 'AccountList' })

export type AccountList = Static<typeof AccountListSchema>

export const AccountStatusSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the account',
      }),
    ),
  },
  { ref: 'AccountStatus', description: 'A summary of account status' },
)

export type AccountStatus = Static<typeof AccountStatusSchema>

export const AnalysisArchiveAddResultSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({ description: 'Details on the status, e.g. the error message' }),
    ),
    digest: Type.Optional(Type.String({ description: 'The image digest requested to be added' })),
    status: Type.Optional(
      Type.Union([Type.Literal('archived'), Type.Literal('archiving'), Type.Literal('error')], {
        description:
          "The status of the archive add operation. Typically either 'archived' or 'error'",
      }),
    ),
  },
  {
    ref: 'AnalysisArchiveAddResult',
    description: 'The result of adding a single digest to the archive',
  },
)

export type AnalysisArchiveAddResult = Static<typeof AnalysisArchiveAddResultSchema>

export const AddAnalysisArchiveResultSchema = Type.Array(AnalysisArchiveAddResultSchema, {
  ref: 'AddAnalysisArchiveResult',
  description: 'List of analysis archive add results',
})

export type AddAnalysisArchiveResult = Static<typeof AddAnalysisArchiveResultSchema>

export const ImageSelectorSchema = Type.Object(
  {
    registry: Type.Optional(
      Type.String({
        description:
          'The registry section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "docker.io"',
      }),
    ),
    repository: Type.Optional(
      Type.String({
        description:
          'The repository section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "anchore/anchore-engine"',
      }),
    ),
    tag: Type.Optional(
      Type.String({
        description:
          'The tag-only section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "latest"',
      }),
    ),
  },
  {
    ref: 'ImageSelector',
    description:
      'A set of selection criteria to match an image by a tagged pullstring based on its components, with regex support in each field',
  },
)

export type ImageSelector = Static<typeof ImageSelectorSchema>

export const AnalysisArchiveTransitionRuleExcludeSchema = Type.Object(
  {
    expiration_days: Type.Optional(
      Type.Integer({
        description: 'How long the image selected will be excluded from the archive transition',
        default: -1,
      }),
    ),
    selector: Type.Optional(ImageSelectorSchema),
  },
  {
    ref: 'AnalysisArchiveTransitionRuleExclude',
    description: 'Which Images to exclude from auto-archiving logic',
  },
)

export type AnalysisArchiveTransitionRuleExclude = Static<
  typeof AnalysisArchiveTransitionRuleExcludeSchema
>

export const AnalysisArchiveTransitionRuleSchema = Type.Object(
  {
    analysis_age_days: Type.Optional(
      Type.Integer({
        description: 'Matches if the analysis is strictly older than this number of days',
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    exclude: Type.Optional(AnalysisArchiveTransitionRuleExcludeSchema),
    last_updated: Type.Optional(Type.String({ format: 'date-time' })),
    max_images_per_account: Type.Optional(
      Type.Integer({
        description:
          'This is the maximum number of image analyses an account can have. Can only be set on system_global rules',
      }),
    ),
    rule_id: Type.Optional(Type.String({ description: 'Unique identifier for archive rule' })),
    selector: Type.Optional(ImageSelectorSchema),
    system_global: Type.Optional(
      Type.Boolean({
        description:
          'True if the rule applies to all accounts in the system. This is only available to admin users to update/modify, but all users with permission to list rules can see them',
      }),
    ),
    tag_versions_newer: Type.Optional(
      Type.Integer({ description: 'Number of images mapped to the tag that are newer' }),
    ),
    transition: Type.Union([Type.Literal('archive'), Type.Literal('delete')], {
      description:
        'The type of transition to make. If "archive", then archive an image from the working set and remove it from the working set. If "delete", then match against archived images and delete from the archive if match.',
    }),
  },
  {
    ref: 'AnalysisArchiveTransitionRule',
    description: 'A rule for auto-archiving image analysis by time and/or tag-history',
  },
)

export type AnalysisArchiveTransitionRule = Static<typeof AnalysisArchiveTransitionRuleSchema>

export const AnalysisArchiveRulesSchema = Type.Array(AnalysisArchiveTransitionRuleSchema, {
  ref: 'AnalysisArchiveRules',
  description:
    'Rule set for automatic archiving of system objects and flushing of archived objects (permament delete).',
})

export type AnalysisArchiveRules = Static<typeof AnalysisArchiveRulesSchema>

export const AnalysisArchiveRulesSummarySchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'The number of rules for this account' })),
    last_updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The newest last_updated timestamp from the set of rules',
      }),
    ),
  },
  { ref: 'AnalysisArchiveRulesSummary', description: 'Summary of the transition rule set' },
)

export type AnalysisArchiveRulesSummary = Static<typeof AnalysisArchiveRulesSummarySchema>

export const AnalysisArchiveSourceSchema = Type.Union([
  Type.Object(
    {
      digest: Type.String({
        pattern: '^sha256:[a-fA-F0-9]{64}$',
        description:
          'The image digest identify the analysis. Archived analyses are based on digest, tag records are restored as analysis is restored.',
      }),
    },
    {
      ref: 'AnalysisArchiveSource',
      description:
        'An image reference in the analysis archive for the purposes of loading analysis from the archive into th working set',
    },
  ),
  Type.Null(),
])

export type AnalysisArchiveSource = Static<typeof AnalysisArchiveSourceSchema>

export const AnalysisArchiveSummarySchema = Type.Object(
  {
    last_updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of the most recent archived image',
      }),
    ),
    total_data_bytes: Type.Optional(
      Type.Integer({
        description:
          'The total sum of all the bytes stored to the backing storage. Accounts for anchore-applied compression, but not compression by the underlying storage system.',
      }),
    ),
    total_image_count: Type.Optional(
      Type.Integer({ description: 'The number of unique images (digests) in the archive' }),
    ),
    total_tag_count: Type.Optional(
      Type.Integer({
        description:
          'The number of tag records (registry/repo:tag pull strings) in the archive. This may include repeated tags but will always have a unique tag->digest mapping per record.',
      }),
    ),
  },
  {
    ref: 'AnalysisArchiveSummary',
    description:
      'A summarization of the analysis archive, including size, counts, etc. This archive stores image analysis only, never the actual image content or layers.',
  },
)

export type AnalysisArchiveSummary = Static<typeof AnalysisArchiveSummarySchema>

export const AnalysisArchiveTransitionHistorySchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    imageDigest: Type.Optional(Type.String()),
    last_updated: Type.Optional(Type.String({ format: 'date-time' })),
    rule_id: Type.Optional(Type.String()),
    transition: Type.Optional(Type.Union([Type.Literal('archive'), Type.Literal('delete')])),
    transition_task_id: Type.Optional(
      Type.String({ description: 'The task that created & updated this entry' }),
    ),
  },
  {
    ref: 'AnalysisArchiveTransitionHistory',
    description: 'A rule for auto-archiving image analysis by time and/or tag-history',
  },
)

export type AnalysisArchiveTransitionHistory = Static<typeof AnalysisArchiveTransitionHistorySchema>

export const AnalysisUpdateEvalSchema = Type.Object(
  {
    analysis_status: Type.Optional(Type.String()),
    annotations: Type.Optional(Type.Object({})),
    image_digest: Type.Optional(Type.String()),
  },
  { ref: 'AnalysisUpdateEval', description: 'Evaluation Results for an entity (current or last)' },
)

export type AnalysisUpdateEval = Static<typeof AnalysisUpdateEvalSchema>

export const NotificationBaseSchema = Type.Object(
  {
    created_at: Type.Optional(Type.Integer()),
    dataId: Type.Optional(Type.String()),
    last_updated: Type.Optional(Type.Integer()),
    max_tries: Type.Optional(Type.Integer()),
    queueId: Type.Optional(Type.String()),
    record_state_key: Type.Optional(Type.String({ default: 'active' })),
    record_state_val: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tries: Type.Optional(Type.Integer()),
    userId: Type.Optional(Type.String()),
  },
  {
    ref: 'NotificationBase',
    description: 'base object for Notifications (every notification has this basic structure)',
  },
)

export type NotificationBase = Static<typeof NotificationBaseSchema>

export const BaseNotificationDataSchema = Type.Object(
  {
    notification_type: Type.Optional(Type.String()),
    notification_user: Type.Optional(Type.String()),
    notification_user_email: Type.Optional(Type.String()),
  },
  {
    ref: 'BaseNotificationData',
    description: 'Every notification has a payload, which follows this basic structure',
  },
)

export type BaseNotificationData = Static<typeof BaseNotificationDataSchema>

export const GenericNotificationPayloadSchema = Type.Object(
  {
    notificationId: Type.Optional(Type.String()),
    subscription_key: Type.Optional(Type.String()),
    subscription_type: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
  },
  { ref: 'GenericNotificationPayload', description: 'Parent class for Notification Payloads' },
)

export type GenericNotificationPayload = Static<typeof GenericNotificationPayloadSchema>

export const AnalysisUpdateNotificationPayloadSchema = Type.Intersect(
  [
    GenericNotificationPayloadSchema,
    Type.Object({
      annotations: Type.Optional(
        Type.Union([
          Type.Object({}, { description: 'List of Corresponding Image Annotations' }),
          Type.Null(),
        ]),
      ),
      curr_eval: Type.Optional(AnalysisUpdateEvalSchema),
      last_eval: Type.Optional(AnalysisUpdateEvalSchema),
    }),
  ],
  { ref: 'AnalysisUpdateNotificationPayload' },
)

export type AnalysisUpdateNotificationPayload = Static<
  typeof AnalysisUpdateNotificationPayloadSchema
>

export const AnalysisUpdateNotificationDataSchema = Type.Intersect(
  [
    BaseNotificationDataSchema,
    Type.Object({ notification_payload: Type.Optional(AnalysisUpdateNotificationPayloadSchema) }),
  ],
  { ref: 'AnalysisUpdateNotificationData' },
)

export type AnalysisUpdateNotificationData = Static<typeof AnalysisUpdateNotificationDataSchema>

export const AnalysisUpdateNotificationSchema = Type.Intersect(
  [
    NotificationBaseSchema,
    Type.Object(
      { data: Type.Optional(AnalysisUpdateNotificationDataSchema) },
      { description: 'The Notification Object definition for Tag Update Notifications' },
    ),
  ],
  { ref: 'AnalysisUpdateNotification' },
)

export type AnalysisUpdateNotification = Static<typeof AnalysisUpdateNotificationSchema>

export const AnchoreErrorCodeSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the error code' })),
    name: Type.Optional(Type.String({ description: 'Error code name' })),
  },
  {
    ref: 'AnchoreErrorCode',
    description: 'A description of an anchore error code (name, description)',
  },
)

export type AnchoreErrorCode = Static<typeof AnchoreErrorCodeSchema>

export const ImageContentSchema = Type.Object(
  {},
  {
    ref: 'ImageContent',
    description:
      'A metadata content record for a specific image, containing different content type entries',
  },
)

export type ImageContent = Static<typeof ImageContentSchema>

export const ImageDetailSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    dockerfile: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    fulldigest: Type.Optional(
      Type.String({
        description:
          'Full docker-pullable digest string including the registry url and repository necessary get the image',
      }),
    ),
    fulltag: Type.Optional(
      Type.String({ description: 'Full docker-pullable tag string referencing the image' }),
    ),
    imageDigest: Type.Optional(
      Type.String({ description: 'The parent Anchore Image record to which this detail maps' }),
    ),
    imageId: Type.Optional(Type.String()),
    last_updated: Type.Optional(Type.String({ format: 'date-time' })),
    registry: Type.Optional(Type.String()),
    repo: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
  },
  {
    ref: 'ImageDetail',
    description:
      'A metadata detail record for a specific image. Multiple detail records may map a single catalog image.',
  },
)

export type ImageDetail = Static<typeof ImageDetailSchema>

export const AnchoreImageSchema = Type.Object(
  {
    analysis_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_analyzed'),
          Type.Literal('analyzing'),
          Type.Literal('analyzed'),
          Type.Literal('analysis_failed'),
        ],
        {
          description: 'A state value for the current status of the analysis progress of the image',
        },
      ),
    ),
    annotations: Type.Optional(Type.Object({})),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    imageDigest: Type.Optional(Type.String()),
    image_content: Type.Optional(ImageContentSchema),
    image_detail: Type.Optional(
      Type.Array(ImageDetailSchema, {
        description: 'Details specific to an image reference and type such as tag and image source',
      }),
    ),
    image_status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('disabled')], {
        description: 'State of the image',
      }),
    ),
    last_updated: Type.Optional(Type.String({ format: 'date-time' })),
    record_version: Type.Optional(
      Type.String({
        description:
          'The version of the record, used for internal schema updates and data migrations.',
      }),
    ),
    userId: Type.Optional(Type.String()),
  },
  {
    ref: 'AnchoreImage',
    description:
      'A unique image in the engine. May have multiple tags or references. Unique to an image content across registries or repositories.',
  },
)

export type AnchoreImage = Static<typeof AnchoreImageSchema>

export const AnchoreImageListSchema = Type.Array(AnchoreImageSchema, {
  ref: 'AnchoreImageList',
  description: 'A list of Anchore Images',
})

export type AnchoreImageList = Static<typeof AnchoreImageListSchema>

export const AnchoreImageTagSummarySchema = Type.Object(
  {
    analysis_status: Type.Optional(Type.String()),
    analyzed_at: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.Integer()),
    fulltag: Type.Optional(Type.String()),
    imageDigest: Type.Optional(Type.String()),
    imageId: Type.Optional(Type.String()),
    image_status: Type.Optional(Type.String()),
    parentDigest: Type.Optional(Type.String()),
    tag_detected_at: Type.Optional(Type.Integer()),
  },
  { ref: 'AnchoreImageTagSummary', description: 'A unique image in the engine.' },
)

export type AnchoreImageTagSummary = Static<typeof AnchoreImageTagSummarySchema>

export const AnchoreImageTagSummaryListSchema = Type.Array(AnchoreImageTagSummarySchema, {
  ref: 'AnchoreImageTagSummaryList',
  description: 'a list of AnchoreImageTagSummary objects',
})

export type AnchoreImageTagSummaryList = Static<typeof AnchoreImageTagSummaryListSchema>

export const AnnotationsSchema = Type.Object(
  {},
  { ref: 'Annotations', description: 'Simple key/value pairs where the value may be optional' },
)

export type Annotations = Static<typeof AnnotationsSchema>

export const ApiErrorResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    detail: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Details structure for additional information about the error if available. Content and structure will be error specific.',
        },
      ),
    ),
    error_type: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
  },
  { ref: 'ApiErrorResponse', description: 'Generic HTTP API error response' },
)

export type ApiErrorResponse = Static<typeof ApiErrorResponseSchema>

export const ArchiveSummarySchema = Type.Object(
  {
    images: Type.Optional(AnalysisArchiveSummarySchema),
    rules: Type.Optional(AnalysisArchiveRulesSummarySchema),
  },
  {
    ref: 'ArchiveSummary',
    description:
      "A summarization of the available archives, a place to for long-term storage of audit, analysis, or other data to remove it from the system's working set but keep it available.",
  },
)

export type ArchiveSummary = Static<typeof ArchiveSummarySchema>

export const TagEntrySchema = Type.Object(
  {
    detected_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The timestamp at which the Anchore Engine detected this tag was mapped to the image digest. Does not necessarily indicate when the tag was actually pushed to the registry.',
      }),
    ),
    pullstring: Type.Optional(
      Type.String({
        description: 'The pullable string for the tag. E.g. "docker.io/library/node:latest"',
      }),
    ),
    registry: Type.Optional(
      Type.String({ description: 'The registry hostname:port section of the pull string' }),
    ),
    repository: Type.Optional(
      Type.String({ description: 'The repository section of the pull string' }),
    ),
    tag: Type.Optional(Type.String({ description: 'The tag-only section of the pull string' })),
  },
  {
    ref: 'TagEntry',
    description: 'A docker-pullable tag value as well as deconstructed components',
  },
)

export type TagEntry = Static<typeof TagEntrySchema>

export const ArchivedAnalysisSchema = Type.Object(
  {
    analyzed_at: Type.Optional(Type.String({ format: 'date-time' })),
    annotations: Type.Optional(
      Type.Object({}, { description: 'User provided annotations as key-value pairs' }),
    ),
    archive_size_bytes: Type.Optional(
      Type.Integer({ description: 'The size, in bytes, of the analysis archive file' }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    imageDigest: Type.Optional(
      Type.String({
        description:
          'The image digest (digest of the manifest describing the image, per docker spec)',
      }),
    ),
    image_detail: Type.Optional(
      Type.Array(TagEntrySchema, { description: 'List of tags associated with the image digest' }),
    ),
    last_updated: Type.Optional(Type.String({ format: 'date-time' })),
    parentDigest: Type.Optional(
      Type.String({ description: 'The digest of a parent manifest (for manifest-list images)' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('archiving'),
          Type.Literal('archived'),
          Type.Literal('deleting'),
          Type.Literal('deleted'),
        ],
        { description: 'The archival status' },
      ),
    ),
  },
  { ref: 'ArchivedAnalysis' },
)

export type ArchivedAnalysis = Static<typeof ArchivedAnalysisSchema>

export const ArchivedAnalysesSchema = Type.Array(ArchivedAnalysisSchema, {
  ref: 'ArchivedAnalyses',
  description: 'List of archived analyses',
})

export type ArchivedAnalyses = Static<typeof ArchivedAnalysesSchema>

export const CVSSV2ScoresSchema = Type.Object(
  {
    base_score: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    exploitability_score: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    impact_score: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'CVSSV2Scores' },
)

export type CVSSV2Scores = Static<typeof CVSSV2ScoresSchema>

export const CVSSV3ScoresSchema = Type.Object(
  {
    base_score: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    exploitability_score: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    impact_score: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'CVSSV3Scores' },
)

export type CVSSV3Scores = Static<typeof CVSSV3ScoresSchema>

export const ContentFilesResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Array(
        Type.Object({
          filename: Type.Optional(Type.String()),
          gid: Type.Optional(Type.Integer()),
          linkdest: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          mode: Type.Optional(Type.String()),
          sha256: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          size: Type.Optional(Type.Integer()),
          type: Type.Optional(Type.String()),
          uid: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    content_type: Type.Optional(Type.String()),
    imageDigest: Type.Optional(Type.String()),
  },
  { ref: 'ContentFilesResponse', description: 'File content listings from images' },
)

export type ContentFilesResponse = Static<typeof ContentFilesResponseSchema>

export const ContentJAVAPackageResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Array(
        Type.Object({
          cpes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'A list of Common Platform Enumerations that may uniquely identify the package',
            }),
          ),
          'implementation-version': Type.Optional(Type.String()),
          location: Type.Optional(Type.String()),
          'maven-version': Type.Optional(Type.String()),
          origin: Type.Optional(Type.String()),
          package: Type.Optional(Type.String()),
          'specification-version': Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    content_type: Type.Optional(Type.String()),
    imageDigest: Type.Optional(Type.String()),
  },
  { ref: 'ContentJAVAPackageResponse', description: 'Java package content listings from images' },
)

export type ContentJAVAPackageResponse = Static<typeof ContentJAVAPackageResponseSchema>

export const MalwareScanSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean({ description: 'Indicates if the scanner is enabled' })),
    findings: Type.Optional(
      Type.Array(
        Type.Object({
          path: Type.Optional(
            Type.String({ description: "A path for a file in the image's rootfs" }),
          ),
          signature: Type.Optional(
            Type.String({ description: 'The malware signature found at the path' }),
          ),
        }),
      ),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        { description: 'Open schema for scanner-specific metadata related to the scan result' },
      ),
    ),
    scanner: Type.Optional(
      Type.String({ description: 'The name of the scanner that produced the finding' }),
    ),
  },
  { ref: 'MalwareScan', description: 'A single scan from a scanner' },
)

export type MalwareScan = Static<typeof MalwareScanSchema>

export const ContentMalwareResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Array(MalwareScanSchema, {
        description: 'List of malware scan results, one per scanner configured to run',
      }),
    ),
    content_type: Type.Optional(Type.String()),
    imageDigest: Type.Optional(Type.String()),
  },
  { ref: 'ContentMalwareResponse', description: 'Malware listing response' },
)

export type ContentMalwareResponse = Static<typeof ContentMalwareResponseSchema>

export const ContentPackageResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Array(
        Type.Object({
          cpes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'A list of Common Platform Enumerations that may uniquely identify the package',
            }),
          ),
          license: Type.Optional(
            Type.String({ description: "Deprecated in favor of the 'licenses' field\"" }),
          ),
          licenses: Type.Optional(Type.Array(Type.String())),
          location: Type.Optional(Type.String()),
          origin: Type.Optional(Type.String()),
          package: Type.Optional(Type.String()),
          size: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          version: Type.Optional(Type.String()),
        }),
      ),
    ),
    content_type: Type.Optional(Type.String()),
    imageDigest: Type.Optional(Type.String()),
  },
  { ref: 'ContentPackageResponse', description: 'Package content listings from images' },
)

export type ContentPackageResponse = Static<typeof ContentPackageResponseSchema>

export const ContentResponseSchema = Type.Object(
  {
    content: Type.Optional(Type.Array(Type.Object({}))),
    content_type: Type.Optional(Type.String()),
    imageDigest: Type.Optional(Type.String()),
  },
  { ref: 'ContentResponse', description: 'Generic wrapper for content listings from images' },
)

export type ContentResponse = Static<typeof ContentResponseSchema>

export const CredentialListSchema = Type.Array(AccessCredentialSchema, { ref: 'CredentialList' })

export type CredentialList = Static<typeof CredentialListSchema>

export const DeleteImageResponseSchema = Type.Object(
  {
    detail: Type.Optional(Type.String()),
    digest: Type.String(),
    status: Type.Union(
      [Type.Literal('not_found'), Type.Literal('deleting'), Type.Literal('delete_failed')],
      { description: 'Current status of the image deletion' },
    ),
  },
  {
    ref: 'DeleteImageResponse',
    description: 'Image deletion response containing status and details',
  },
)

export type DeleteImageResponse = Static<typeof DeleteImageResponseSchema>

export const DeleteImageResponseListSchema = Type.Array(DeleteImageResponseSchema, {
  ref: 'DeleteImageResponseList',
  description: 'A list of delete image responses',
})

export type DeleteImageResponseList = Static<typeof DeleteImageResponseListSchema>

export const EventDescriptionSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'The message associated with the event type' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The event type. The last component of the fully-qualified event_type (category.subcategory.event)',
      }),
    ),
    resource_type: Type.Optional(
      Type.String({ description: 'The type of resource this event is generated from' }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The fully qualified event type as would be seen in the event payload',
      }),
    ),
  },
  { ref: 'EventDescription', description: 'A description of an event type' },
)

export type EventDescription = Static<typeof EventDescriptionSchema>

export const EventSubcategorySchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    events: Type.Optional(Type.Array(EventDescriptionSchema)),
    name: Type.Optional(Type.String()),
  },
  { ref: 'EventSubcategory', description: 'A collection of events related to each other' },
)

export type EventSubcategory = Static<typeof EventSubcategorySchema>

export const EventCategorySchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    subcategories: Type.Optional(Type.Array(EventSubcategorySchema)),
  },
  { ref: 'EventCategory', description: 'A collection of event subcategories' },
)

export type EventCategory = Static<typeof EventCategorySchema>

export const EventResponseSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    event: Type.Optional(
      Type.Object({
        category: Type.Optional(Type.String()),
        details: Type.Optional(Type.Object({})),
        level: Type.Optional(Type.String()),
        message: Type.Optional(Type.String()),
        resource: Type.Optional(
          Type.Object({
            id: Type.Optional(Type.String()),
            type: Type.Optional(Type.String()),
            user_id: Type.Optional(Type.String()),
          }),
        ),
        source: Type.Optional(
          Type.Object({
            base_url: Type.Optional(Type.String()),
            hostid: Type.Optional(Type.String()),
            request_id: Type.Optional(Type.String()),
            servicename: Type.Optional(Type.String()),
          }),
        ),
        timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        type: Type.Optional(Type.String()),
      }),
    ),
    generated_uuid: Type.Optional(Type.String()),
  },
  {
    ref: 'EventResponse',
    description:
      'A record of occurance of an asynchronous event triggered either by system or by user activity',
  },
)

export type EventResponse = Static<typeof EventResponseSchema>

export const EventTypesListSchema = Type.Array(EventCategorySchema, {
  ref: 'EventTypesList',
  description: 'Array of EventCategory objects',
})

export type EventTypesList = Static<typeof EventTypesListSchema>

export const EventsListSchema = Type.Object(
  {
    item_count: Type.Optional(Type.Integer({ description: 'Number of events in this page' })),
    next_page: Type.Optional(
      Type.Boolean({
        description: 'Boolean flag, True indicates there are more events and False otherwise',
      }),
    ),
    page: Type.Optional(Type.Integer({ description: 'Page number of this result set' })),
    results: Type.Optional(Type.Array(EventResponseSchema, { description: 'List of events' })),
  },
  { ref: 'EventsList', description: 'Response envelope for paginated listing of events' },
)

export type EventsList = Static<typeof EventsListSchema>

export const FeedGroupMetadataSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_sync: Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.Optional(Type.String()),
    record_count: Type.Optional(Type.Integer()),
  },
  { ref: 'FeedGroupMetadata' },
)

export type FeedGroupMetadata = Static<typeof FeedGroupMetadataSchema>

export const FeedMetadataSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the metadata record was created in engine (first seen on source)',
      }),
    ),
    groups: Type.Optional(Type.Array(FeedGroupMetadataSchema)),
    last_full_sync: Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.Optional(Type.String({ description: 'name of the feed' })),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date the metadata was last updated' }),
    ),
  },
  {
    ref: 'FeedMetadata',
    description:
      'Metadata on a single feed based on what the engine finds from querying the endpoints',
  },
)

export type FeedMetadata = Static<typeof FeedMetadataSchema>

export const GroupSyncResultSchema = Type.Object(
  {
    group: Type.Optional(Type.String({ description: 'The name of the group' })),
    status: Type.Optional(Type.Union([Type.Literal('success'), Type.Literal('failure')])),
    total_time_seconds: Type.Optional(
      Type.Number({ description: 'The duration of the group sync in seconds' }),
    ),
    updated_image_count: Type.Optional(
      Type.Integer({
        description:
          "The number of images updated by the this group sync, across all accounts. This is typically only non-zero for vulnerability feeds which update images' vulnerability results during the sync.",
      }),
    ),
    updated_record_count: Type.Optional(
      Type.Integer({
        description: 'The number of feed data records synced down as either updates or new records',
      }),
    ),
  },
  { ref: 'GroupSyncResult' },
)

export type GroupSyncResult = Static<typeof GroupSyncResultSchema>

export const FeedSyncResultSchema = Type.Object(
  {
    feed: Type.Optional(Type.String({ description: 'The name of the feed synced' })),
    groups: Type.Optional(
      Type.Array(GroupSyncResultSchema, { description: 'Array of group sync results' }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('success'), Type.Literal('failure')], {
        description: 'The result of the sync operations, either co',
      }),
    ),
    total_time_seconds: Type.Optional(
      Type.Number({
        description:
          'The duratin, in seconds, of the sync of the feed, the sum of all the group syncs',
      }),
    ),
  },
  { ref: 'FeedSyncResult', description: 'The result of a sync of a single feed' },
)

export type FeedSyncResult = Static<typeof FeedSyncResultSchema>

export const FeedSyncResultsSchema = Type.Array(FeedSyncResultSchema, {
  ref: 'FeedSyncResults',
  description:
    'An array of feed sync summaries representing the result of an explicit feed sync operation',
})

export type FeedSyncResults = Static<typeof FeedSyncResultsSchema>

export const RegexContentMatchSchema = Type.Object(
  {
    lines: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'A list of line numbers in the file that matched the regex',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name associated with the regular expression' }),
    ),
    regex: Type.Optional(Type.String({ description: 'The regular expression used for the match' })),
  },
  { ref: 'RegexContentMatch', description: 'Match of a named regex on a file' },
)

export type RegexContentMatch = Static<typeof RegexContentMatchSchema>

export const FileContentSearchResultSchema = Type.Object(
  {
    matches: Type.Optional(Type.Array(RegexContentMatchSchema)),
    path: Type.Optional(Type.String()),
  },
  {
    ref: 'FileContentSearchResult',
    description: 'The retrieved file entry including content (b64 encoded)',
  },
)

export type FileContentSearchResult = Static<typeof FileContentSearchResultSchema>

export const FileContentSearchListSchema = Type.Array(FileContentSearchResultSchema, {
  ref: 'FileContentSearchList',
  description: 'Simple array of RetrievedFileMetadata objects',
})

export type FileContentSearchList = Static<typeof FileContentSearchListSchema>

export const TriggerParamSpecSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    example: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An example value for the parameter (encoded as a string if the parameter is an object or list type)',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({ description: 'Parameter name as it appears in policy document' }),
    ),
    required: Type.Optional(
      Type.Boolean({ description: 'Is this a required parameter or optional' }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('deprecated'), Type.Literal('eol')], {
        description: 'State of the trigger parameter',
      }),
    ),
    superceded_by: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of another trigger that supercedes this on functionally if this is deprecated',
        }),
        Type.Null(),
      ]),
    ),
    validator: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'If present, a definition for validation of input. Typically a jsonschema object that can be used to validate an input against.',
        },
      ),
    ),
  },
  { ref: 'TriggerParamSpec' },
)

export type TriggerParamSpec = Static<typeof TriggerParamSpecSchema>

export const TriggerSpecSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Trigger description for what it tests and when it will fire during evaluation',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the trigger as it would appear in a policy document' }),
    ),
    parameters: Type.Optional(
      Type.Array(TriggerParamSpecSchema, {
        description: 'The list of parameters that are valid for this trigger',
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('deprecated'), Type.Literal('eol')], {
        description: 'State of the trigger',
      }),
    ),
    superceded_by: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of another trigger that supercedes this on functionally if this is deprecated',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TriggerSpec', description: 'Definition of a trigger and its parameters' },
)

export type TriggerSpec = Static<typeof TriggerSpecSchema>

export const GateSpecSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the gate' })),
    name: Type.Optional(
      Type.String({ description: 'Gate name, as it would appear in a policy document' }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('deprecated'), Type.Literal('eol')], {
        description: "State of the gate and transitively all triggers it contains if not 'active'",
      }),
    ),
    superceded_by: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of another trigger that supercedes this on functionally if this is deprecated',
        }),
        Type.Null(),
      ]),
    ),
    triggers: Type.Optional(
      Type.Array(TriggerSpecSchema, {
        description: 'List of the triggers that can fire for this Gate',
      }),
    ),
  },
  {
    ref: 'GateSpec',
    description:
      'A description of the set of gates available in this engine and the triggers and parameters supported',
  },
)

export type GateSpec = Static<typeof GateSpecSchema>

export const ImageAnalysisReferencesSchema = Type.Array(
  Type.String({ description: 'Image digest' }),
  { ref: 'ImageAnalysisReferences', description: 'List of image digests to archive' },
)

export type ImageAnalysisReferences = Static<typeof ImageAnalysisReferencesSchema>

export const ImageAnalysisReportSchema = Type.Object(
  {},
  { ref: 'ImageAnalysisReport', description: 'Analysis report json to be imported' },
)

export type ImageAnalysisReport = Static<typeof ImageAnalysisReportSchema>

export const RegistryDigestSourceSchema = Type.Union([
  Type.Object(
    {
      creation_timestamp_override: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Optional override of the image creation time to support proper tag history construction in cases of out-of-order analysis compared to registry history for the tag',
        }),
      ),
      dockerfile: Type.Optional(
        Type.String({
          pattern: '^[a-zA-Z0-9+/=]+$',
          description:
            'Base64 encoded content of the dockerfile used to build the image, if available.',
        }),
      ),
      pullstring: Type.String({
        description: 'A digest-based pullstring (e.g. docker.io/nginx@sha256:123abc)',
      }),
      tag: Type.String({
        description:
          'A valid docker tag reference (e.g. docker.io/nginx:latest) that will be associated with the image but not used to pull the image.',
      }),
    },
    {
      ref: 'RegistryDigestSource',
      description:
        'An image reference using a digest in a registry, includes some extra tag and timestamp info in addition to the pull string to allow proper tag history reconstruction.',
    },
  ),
  Type.Null(),
])

export type RegistryDigestSource = Static<typeof RegistryDigestSourceSchema>

export const ImportContentDigestsSchema = Type.Object(
  {
    dockerfile: Type.Optional(
      Type.String({ description: 'Digest for reference content for dockerfile' }),
    ),
    image_config: Type.String({ description: 'Digest for reference content for image config' }),
    manifest: Type.String({ description: 'Digest to reference content for the image manifest' }),
    packages: Type.String({ description: 'Digest to use for the packages content' }),
    parent_manifest: Type.Optional(
      Type.String({ description: 'Digest for reference content for parent manifest' }),
    ),
  },
  { ref: 'ImportContentDigests', description: 'Digest of content to use in the final import' },
)

export type ImportContentDigests = Static<typeof ImportContentDigestsSchema>

export const ImageImportManifestSchema = Type.Union([
  Type.Object(
    {
      contents: ImportContentDigestsSchema,
      digest: Type.String(),
      local_image_id: Type.Optional(
        Type.String({ description: 'An "imageId" as used by Docker if available' }),
      ),
      operation_uuid: Type.String(),
      parent_digest: Type.Optional(
        Type.String({
          description:
            "The digest of the images's manifest-list parent if it was accessed from a multi-arch tag where the tag pointed to a manifest-list. This allows preservation of that relationship in the data",
        }),
      ),
      tags: Type.Array(
        Type.String({
          description: 'Full docker reference tags',
          examples: ['docker.io/library/nginx:latest'],
        }),
      ),
    },
    { ref: 'ImageImportManifest' },
  ),
  Type.Null(),
])

export type ImageImportManifest = Static<typeof ImageImportManifestSchema>

export const RegistryTagSourceSchema = Type.Union([
  Type.Object(
    {
      dockerfile: Type.Optional(
        Type.String({
          pattern: '^[a-zA-Z0-9+/=]+$',
          description:
            'Base64 encoded content of the dockerfile used to build the image, if available.',
        }),
      ),
      pullstring: Type.String({
        description:
          'A docker pull string (e.g. docker.io/nginx:latest, or docker.io/nginx@sha256:abd) to retrieve the image',
      }),
    },
    {
      ref: 'RegistryTagSource',
      description:
        'An image reference using a tag in a registry, this is the most common source type.',
    },
  ),
  Type.Null(),
])

export type RegistryTagSource = Static<typeof RegistryTagSourceSchema>

export const ImageSourceSchema = Type.Object(
  {
    archive: Type.Optional(AnalysisArchiveSourceSchema),
    digest: Type.Optional(RegistryDigestSourceSchema),
    import: Type.Optional(ImageImportManifestSchema),
    tag: Type.Optional(RegistryTagSourceSchema),
  },
  {
    ref: 'ImageSource',
    description: 'A set of analysis source types. Only one may be set in any given request.',
  },
)

export type ImageSource = Static<typeof ImageSourceSchema>

export const ImageAnalysisRequestSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Object(
        {},
        { description: 'Annotations to be associated with the added image in key/value form' },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
      }),
    ),
    digest: Type.Optional(
      Type.String({
        description:
          "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
      }),
    ),
    dockerfile: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9+/=]+$',
        description:
          "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
      }),
    ),
    image_type: Type.Optional(
      Type.String({
        description:
          'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
      }),
    ),
    source: Type.Optional(ImageSourceSchema),
    tag: Type.Optional(
      Type.String({
        description:
          "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
      }),
    ),
  },
  {
    ref: 'ImageAnalysisRequest',
    description:
      'A request to add an image to be watched and analyzed by the engine. Optionally include the dockerfile content. Either source, digest or tag must be present.',
  },
)

export type ImageAnalysisRequest = Static<typeof ImageAnalysisRequestSchema>

export const ImageContentDeleteResponseSchema = Type.Object(
  {},
  { ref: 'ImageContentDeleteResponse' },
)

export type ImageContentDeleteResponse = Static<typeof ImageContentDeleteResponseSchema>

export const ImageFilterSchema = Type.Object(
  { digest: Type.Optional(Type.String()), tag: Type.Optional(Type.String()) },
  {
    ref: 'ImageFilter',
    description: 'Filter for an image list by id, tag, or digest, but not both',
  },
)

export type ImageFilter = Static<typeof ImageFilterSchema>

export const ImageImportContentResponseSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    digest: Type.Optional(Type.String()),
  },
  { ref: 'ImageImportContentResponse' },
)

export type ImageImportContentResponse = Static<typeof ImageImportContentResponseSchema>

export const ImageImportOperationSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('pending'),
        Type.Literal('queued'),
        Type.Literal('processing'),
        Type.Literal('complete'),
        Type.Literal('failed'),
        Type.Literal('expired'),
      ]),
    ),
    uuid: Type.Optional(Type.String()),
  },
  {
    ref: 'ImageImportOperation',
    description:
      'An import record, creating a unique identifier for referencing the operation as well as its state',
  },
)

export type ImageImportOperation = Static<typeof ImageImportOperationSchema>

export const ImageImportsSchema = Type.Array(ImageImportOperationSchema, { ref: 'ImageImports' })

export type ImageImports = Static<typeof ImageImportsSchema>

export const ImportPackageRelationshipSchema = Type.Object(
  {
    child: Type.String(),
    metadata: Type.Optional(Type.Any()),
    parent: Type.String(),
    type: Type.String(),
  },
  { ref: 'ImportPackageRelationship' },
)

export type ImportPackageRelationship = Static<typeof ImportPackageRelationshipSchema>

export const ImportPackageLocationSchema = Type.Object(
  { layerID: Type.Optional(Type.String()), path: Type.String() },
  { ref: 'ImportPackageLocation' },
)

export type ImportPackageLocation = Static<typeof ImportPackageLocationSchema>

export const ImportPackageSchema = Type.Object(
  {
    cpes: Type.Array(Type.String()),
    foundBy: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    language: Type.String(),
    licenses: Type.Array(Type.String()),
    locations: Type.Array(ImportPackageLocationSchema),
    metadata: Type.Optional(Type.Object({})),
    metadataType: Type.String(),
    name: Type.String(),
    purl: Type.Optional(Type.String()),
    type: Type.String(),
    version: Type.String(),
  },
  { ref: 'ImportPackage' },
)

export type ImportPackage = Static<typeof ImportPackageSchema>

export const ImportDescriptorSchema = Type.Object(
  { name: Type.String(), version: Type.String() },
  { ref: 'ImportDescriptor' },
)

export type ImportDescriptor = Static<typeof ImportDescriptorSchema>

export const ImportDistributionSchema = Type.Object(
  { idLike: Type.String(), name: Type.String(), version: Type.String() },
  { ref: 'ImportDistribution' },
)

export type ImportDistribution = Static<typeof ImportDistributionSchema>

export const ImportSchemaSchema = Type.Object(
  { url: Type.String(), version: Type.String() },
  { ref: 'ImportSchema' },
)

export type ImportSchema = Static<typeof ImportSchemaSchema>

export const ImportSourceSchema = Type.Object(
  { target: Type.Any(), type: Type.String() },
  { ref: 'ImportSource' },
)

export type ImportSource = Static<typeof ImportSourceSchema>

export const ImagePackageManifestSchema = Type.Object(
  {
    artifactRelationships: Type.Optional(Type.Array(ImportPackageRelationshipSchema)),
    artifacts: Type.Array(ImportPackageSchema),
    descriptor: Type.Optional(ImportDescriptorSchema),
    distro: ImportDistributionSchema,
    schema: Type.Optional(ImportSchemaSchema),
    source: ImportSourceSchema,
  },
  { ref: 'ImagePackageManifest' },
)

export type ImagePackageManifest = Static<typeof ImagePackageManifestSchema>

export const ImageRefSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('tag'), Type.Literal('digest'), Type.Literal('id')]),
    value: Type.String(),
  },
  { ref: 'ImageRef', description: 'A reference to an image' },
)

export type ImageRef = Static<typeof ImageRefSchema>

export const ImageReferenceSchema = Type.Object(
  {
    analyzed_at: Type.Optional(
      Type.String({
        description:
          "Timestamp, in rfc3339 format, indicating when the image state became 'analyzed' in Anchore Engine.",
      }),
    ),
    digest: Type.Optional(Type.String({ description: 'The image digest' })),
    id: Type.Optional(Type.String({ description: 'The image id if available' })),
    tag_history: Type.Optional(Type.Array(TagEntrySchema)),
  },
  {
    ref: 'ImageReference',
    description:
      'A summary of an image identity, including digest, id (if available), and any tags known to have ever been mapped to the digest',
  },
)

export type ImageReference = Static<typeof ImageReferenceSchema>

export const ImageSelectionRuleSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    image: ImageRefSchema,
    name: Type.String(),
    registry: Type.String(),
    repository: Type.String(),
  },
  { ref: 'ImageSelectionRule' },
)

export type ImageSelectionRule = Static<typeof ImageSelectionRuleSchema>

export const PackageReferenceSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Package name' })),
    type: Type.Optional(
      Type.String({
        description: 'Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)',
      }),
    ),
    version: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A version for the package. If null, then references all versions',
        }),
        Type.Null(),
      ]),
    ),
    will_not_fix: Type.Optional(
      Type.Boolean({ description: 'Whether a vendor will or will not fix a vulnerabitlity' }),
    ),
  },
  {
    ref: 'PackageReference',
    description:
      'A record of a software item which is vulnerable or carries a fix for a vulnerability',
  },
)

export type PackageReference = Static<typeof PackageReferenceSchema>

export const ImageWithPackagesSchema = Type.Object(
  {
    image: Type.Optional(ImageReferenceSchema),
    packages: Type.Optional(Type.Array(PackageReferenceSchema)),
  },
  { ref: 'ImageWithPackages', description: 'An image record that contains packages' },
)

export type ImageWithPackages = Static<typeof ImageWithPackagesSchema>

export const ImportContentDigestListSchema = Type.Array(
  Type.String({ description: 'String digest of an uploaded content' }),
  { ref: 'ImportContentDigestList' },
)

export type ImportContentDigestList = Static<typeof ImportContentDigestListSchema>

export const LocalAnalysisSourceSchema = Type.Object(
  { digest: Type.Optional(Type.String()) },
  { ref: 'LocalAnalysisSource' },
)

export type LocalAnalysisSource = Static<typeof LocalAnalysisSourceSchema>

export const MappingRuleSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    image: ImageRefSchema,
    name: Type.String(),
    policy_id: Type.Optional(
      Type.String({
        description:
          'Optional single policy to evalute, if set will override any value in policy_ids, for backwards compatibility. Generally, policy_ids should be used even with a array of length 1.',
      }),
    ),
    policy_ids: Type.Optional(
      Type.Array(Type.String({ description: 'PolicyId to evaluate' }), {
        description: 'List of policyIds to evaluate in order, to completion',
      }),
    ),
    registry: Type.String(),
    repository: Type.String(),
    whitelist_ids: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'MappingRule' },
)

export type MappingRule = Static<typeof MappingRuleSchema>

export const MetadataResponseSchema = Type.Object(
  {
    imageDigest: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Any()),
    metadata_type: Type.Optional(Type.String()),
  },
  { ref: 'MetadataResponse', description: 'Generic wrapper for metadata listings from images' },
)

export type MetadataResponse = Static<typeof MetadataResponseSchema>

export const NativeSbomSchema = Type.Object({}, { ref: 'NativeSbom' })

export type NativeSbom = Static<typeof NativeSbomSchema>

export const NvdDataObjectSchema = Type.Object(
  {
    cvss_v2: Type.Optional(CVSSV2ScoresSchema),
    cvss_v3: Type.Optional(CVSSV3ScoresSchema),
    id: Type.Optional(Type.String({ description: 'NVD Vulnerability ID' })),
  },
  { ref: 'NvdDataObject' },
)

export type NvdDataObject = Static<typeof NvdDataObjectSchema>

export const NvdDataListSchema = Type.Array(NvdDataObjectSchema, {
  ref: 'NvdDataList',
  description: 'List of Nvd Data objects',
})

export type NvdDataList = Static<typeof NvdDataListSchema>

export const PaginationPropertiesSchema = Type.Object(
  {
    next_page: Type.Optional(
      Type.String({
        description: 'True if additional pages exist (page + 1) or False if this is the last page',
      }),
    ),
    page: Type.Optional(
      Type.String({
        description:
          'The page number returned (should match the requested page query string param)',
      }),
    ),
    returned_count: Type.Optional(
      Type.Integer({ description: 'The number of items sent in this response' }),
    ),
  },
  {
    ref: 'PaginationProperties',
    description:
      'Properties for common pagination handling to be included in any wrapping object that needs pagination elements',
  },
)

export type PaginationProperties = Static<typeof PaginationPropertiesSchema>

export const PaginatedImageListSchema = Type.Intersect(
  [
    PaginationPropertiesSchema,
    Type.Object({ images: Type.Optional(Type.Array(ImageWithPackagesSchema)) }),
  ],
  {
    ref: 'PaginatedImageList',
    description: 'Pagination wrapped list of images that match some filter',
  },
)

export type PaginatedImageList = Static<typeof PaginatedImageListSchema>

export const VulnerabilityReferenceSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ description: 'The reference source' })),
    tags: Type.Optional(Type.Array(Type.String())),
    url: Type.Optional(Type.String({ description: 'The reference url' })),
  },
  { ref: 'VulnerabilityReference', description: 'An external link/reference' },
)

export type VulnerabilityReference = Static<typeof VulnerabilityReferenceSchema>

export const VendorDataObjectSchema = Type.Object(
  {
    cvss_v2: Type.Optional(CVSSV2ScoresSchema),
    cvss_v3: Type.Optional(CVSSV3ScoresSchema),
    id: Type.Optional(Type.String({ description: 'Vendor Vulnerability ID' })),
  },
  { ref: 'VendorDataObject' },
)

export type VendorDataObject = Static<typeof VendorDataObjectSchema>

export const VendorDataListSchema = Type.Array(VendorDataObjectSchema, {
  ref: 'VendorDataList',
  description: 'List of Vendor Data objects',
})

export type VendorDataList = Static<typeof VendorDataListSchema>

export const StandaloneVulnerabilitySchema = Type.Object(
  {
    affected_packages: Type.Optional(
      Type.Array(PackageReferenceSchema, {
        description:
          'The array of packages (typically packages) that are vulnerable-to or provide fixes-for this vulnerability',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description of the vulnerability if available' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Vulnerability identifier. May be CVE-X, RHSA-X, etc. Not necessarily unique across namespaces',
      }),
    ),
    link: Type.Optional(
      Type.String({
        description:
          'URL for the upstream CVE record in the reporting source (e.g. ubuntu security tracker)',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'The namespace for the vulnerability record to avoid conflicts for the same id in different distros or sources (e.g. deb vs ubuntu for same CVE)',
      }),
    ),
    nvd_data: Type.Optional(NvdDataListSchema),
    references: Type.Optional(
      Type.Array(VulnerabilityReferenceSchema, { description: 'List of references including' }),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('Unknown'),
          Type.Literal('Negligible'),
          Type.Literal('Low'),
          Type.Literal('Medium'),
          Type.Literal('High'),
          Type.Literal('Critical'),
        ],
        { description: 'Severity label specific to the namepsace' },
      ),
    ),
    vendor_data: Type.Optional(VendorDataListSchema),
  },
  {
    ref: 'StandaloneVulnerability',
    description:
      'A single vulnerability record in a single namespace, the unique key is the combination of the id and namespace',
  },
)

export type StandaloneVulnerability = Static<typeof StandaloneVulnerabilitySchema>

export const PaginatedVulnerabilityListSchema = Type.Intersect(
  [
    PaginationPropertiesSchema,
    Type.Object({
      vulnerabilities: Type.Optional(
        Type.Array(StandaloneVulnerabilitySchema, {
          description:
            'The listing of matching vulnerabilities for the query subject to pagination',
        }),
      ),
    }),
  ],
  {
    ref: 'PaginatedVulnerabilityList',
    description: 'A paginated listing of vulnerability records sorted by ID in descending order',
  },
)

export type PaginatedVulnerabilityList = Static<typeof PaginatedVulnerabilityListSchema>

export const VulnerablePackageReferenceSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Package name' })),
    namespace: Type.Optional(
      Type.String({ description: 'Vulnerability namespace of affected package' }),
    ),
    severity: Type.Optional(
      Type.String({ description: 'Severity of vulnerability affecting package' }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)',
      }),
    ),
    version: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A version for the package. If null, then references all versions',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'VulnerablePackageReference',
    description:
      'A record of a software item which is vulnerable or carries a fix for a vulnerability',
  },
)

export type VulnerablePackageReference = Static<typeof VulnerablePackageReferenceSchema>

export const VulnerableImageSchema = Type.Object(
  {
    affected_packages: Type.Optional(Type.Array(VulnerablePackageReferenceSchema)),
    image: Type.Optional(ImageReferenceSchema),
  },
  {
    ref: 'VulnerableImage',
    description:
      'A record of an image vulnerable to some known vulnerability. Includes vulnerable package information',
  },
)

export type VulnerableImage = Static<typeof VulnerableImageSchema>

export const PaginatedVulnerableImageListSchema = Type.Intersect(
  [
    PaginationPropertiesSchema,
    Type.Object({ images: Type.Optional(Type.Array(VulnerableImageSchema)) }),
  ],
  {
    ref: 'PaginatedVulnerableImageList',
    description: 'Pagination wrapped list of images with vulnerabilties that match some filter',
  },
)

export type PaginatedVulnerableImageList = Static<typeof PaginatedVulnerableImageListSchema>

export const PolicyRuleSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('GO'), Type.Literal('STOP'), Type.Literal('WARN')]),
    gate: Type.String(),
    id: Type.Optional(Type.String()),
    params: Type.Optional(Type.Array(Type.Object({ name: Type.String(), value: Type.String() }))),
    trigger: Type.String(),
  },
  {
    ref: 'PolicyRule',
    description:
      'A rule that defines and decision value if the match is found true for a given image.',
  },
)

export type PolicyRule = Static<typeof PolicyRuleSchema>

export const PolicySchema = Type.Object(
  {
    comment: Type.Optional(Type.String()),
    id: Type.String(),
    name: Type.Optional(Type.String()),
    rules: Type.Optional(Type.Array(PolicyRuleSchema)),
    version: Type.String(),
  },
  { ref: 'Policy' },
)

export type Policy = Static<typeof PolicySchema>

export const WhitelistItemSchema = Type.Object(
  {
    expires_on: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern: '^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?(?:\\:\\d+)?[A-Z]?$',
      }),
    ),
    gate: Type.String(),
    id: Type.Optional(Type.String()),
    trigger_id: Type.String(),
  },
  {
    ref: 'WhitelistItem',
    description:
      'Identifies a specific gate and trigger match from a policy against an image and indicates it should be ignored in final policy decisions',
  },
)

export type WhitelistItem = Static<typeof WhitelistItemSchema>

export const WhitelistSchema = Type.Object(
  {
    comment: Type.Optional(Type.String()),
    id: Type.String(),
    items: Type.Optional(Type.Array(WhitelistItemSchema)),
    name: Type.Optional(Type.String()),
    version: Type.String(),
  },
  {
    ref: 'Whitelist',
    description: 'A collection of whitelist items to match a policy evaluation against.',
  },
)

export type Whitelist = Static<typeof WhitelistSchema>

export const PolicyBundleSchema = Type.Object(
  {
    blacklisted_images: Type.Optional(
      Type.Array(ImageSelectionRuleSchema, {
        description:
          'List of mapping rules that define which images should always result in a STOP/FAIL policy result regardless of policy content or presence in whitelisted_images',
      }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'Description of the bundle, human readable' }),
    ),
    id: Type.String({ description: 'Id of the bundle' }),
    mappings: Type.Array(MappingRuleSchema, {
      description:
        'Mapping rules for defining which policy and whitelist(s) to apply to an image based on a match of the image tag or id. Evaluated in order.',
    }),
    name: Type.Optional(Type.String({ description: 'Human readable name for the bundle' })),
    policies: Type.Array(PolicySchema, {
      description:
        'Policies which define the go/stop/warn status of an image using rule matches on image properties',
    }),
    version: Type.String({ description: 'Version id for this bundle format' }),
    whitelisted_images: Type.Optional(
      Type.Array(ImageSelectionRuleSchema, {
        description:
          'List of mapping rules that define which images should always be passed (unless also on the blacklist), regardless of policy result.',
      }),
    ),
    whitelists: Type.Optional(
      Type.Array(WhitelistSchema, {
        description:
          'Whitelists which define which policy matches to disregard explicitly in the final policy decision',
      }),
    ),
  },
  {
    ref: 'PolicyBundle',
    description:
      'A bundle containing a set of policies, whitelists, and rules for mapping them to specific images',
  },
)

export type PolicyBundle = Static<typeof PolicyBundleSchema>

export const PolicyBundleRecordSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description: 'True if the bundle is currently defined to be used automatically',
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_updated: Type.Optional(Type.String({ format: 'date-time' })),
    policyId: Type.Optional(Type.String({ description: "The bundle's identifier" })),
    policy_source: Type.Optional(
      Type.String({ description: 'Source location of where the policy bundle originated' }),
    ),
    policybundle: Type.Optional(PolicyBundleSchema),
    userId: Type.Optional(Type.String({ description: 'UserId of the user that owns the bundle' })),
  },
  { ref: 'PolicyBundleRecord', description: 'A policy bundle plus some metadata' },
)

export type PolicyBundleRecord = Static<typeof PolicyBundleRecordSchema>

export const PolicyBundleListSchema = Type.Array(PolicyBundleRecordSchema, {
  ref: 'PolicyBundleList',
  description: 'List of PolicyBundleRecord objects',
})

export type PolicyBundleList = Static<typeof PolicyBundleListSchema>

export const PolicyEvalNotificationPayloadSchema = Type.Intersect(
  [
    GenericNotificationPayloadSchema,
    Type.Object({
      annotations: Type.Optional(
        Type.Union([
          Type.Object({}, { description: 'List of Corresponding Image Annotations' }),
          Type.Null(),
        ]),
      ),
      curr_eval: Type.Optional(
        Type.Object({}, { description: 'The Current Policy Evaluation result' }),
      ),
      last_eval: Type.Optional(
        Type.Object({}, { description: 'The Previous Policy Evaluation result' }),
      ),
    }),
  ],
  { ref: 'PolicyEvalNotificationPayload' },
)

export type PolicyEvalNotificationPayload = Static<typeof PolicyEvalNotificationPayloadSchema>

export const PolicyEvalNotificationDataSchema = Type.Intersect(
  [
    BaseNotificationDataSchema,
    Type.Object({ notification_payload: Type.Optional(PolicyEvalNotificationPayloadSchema) }),
  ],
  { ref: 'PolicyEvalNotificationData' },
)

export type PolicyEvalNotificationData = Static<typeof PolicyEvalNotificationDataSchema>

export const PolicyEvalNotificationSchema = Type.Intersect(
  [
    NotificationBaseSchema,
    Type.Object(
      { data: Type.Optional(PolicyEvalNotificationDataSchema) },
      { description: 'The Notification Object definition for Policy Eval Notifications' },
    ),
  ],
  { ref: 'PolicyEvalNotification' },
)

export type PolicyEvalNotification = Static<typeof PolicyEvalNotificationSchema>

export const PolicyEvaluationSchema = Type.Object(
  {},
  { ref: 'PolicyEvaluation', description: 'Evaluation response object' },
)

export type PolicyEvaluation = Static<typeof PolicyEvaluationSchema>

export const PolicyEvaluationListSchema = Type.Array(PolicyEvaluationSchema, {
  ref: 'PolicyEvaluationList',
  description: 'Evaluation response object',
})

export type PolicyEvaluationList = Static<typeof PolicyEvaluationListSchema>

export const RegistryConfigurationSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    last_upated: Type.Optional(Type.String({ format: 'date-time' })),
    registry: Type.Optional(
      Type.String({
        description:
          'hostname:port string for accessing the registry, as would be used in a docker pull operation',
      }),
    ),
    registry_name: Type.Optional(
      Type.String({ description: 'human readable name associated with registry record' }),
    ),
    registry_type: Type.Optional(Type.String({ description: 'Type of registry' })),
    registry_user: Type.Optional(
      Type.String({ description: 'Username portion of credential to use for this registry' }),
    ),
    registry_verify: Type.Optional(
      Type.Boolean({ description: 'Use TLS/SSL verification for the registry URL' }),
    ),
    userId: Type.Optional(
      Type.String({ description: 'Engine user that owns this registry entry' }),
    ),
  },
  {
    ref: 'RegistryConfiguration',
    description:
      'A registry entry describing the endpoint and credentials for a registry to pull images from',
  },
)

export type RegistryConfiguration = Static<typeof RegistryConfigurationSchema>

export const RegistryConfigurationListSchema = Type.Array(RegistryConfigurationSchema, {
  ref: 'RegistryConfigurationList',
  description: 'List of registry configurations',
})

export type RegistryConfigurationList = Static<typeof RegistryConfigurationListSchema>

export const RegistryConfigurationRequestSchema = Type.Object(
  {
    registry: Type.Optional(
      Type.String({
        description:
          'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
      }),
    ),
    registry_name: Type.Optional(
      Type.String({ description: 'human readable name associated with registry record' }),
    ),
    registry_pass: Type.Optional(
      Type.String({ description: 'Password portion of credential to use for this registry' }),
    ),
    registry_type: Type.Optional(Type.String({ description: 'Type of registry' })),
    registry_user: Type.Optional(
      Type.String({ description: 'Username portion of credential to use for this registry' }),
    ),
    registry_verify: Type.Optional(
      Type.Boolean({ description: 'Use TLS/SSL verification for the registry URL' }),
    ),
  },
  {
    ref: 'RegistryConfigurationRequest',
    description: 'A registry record describing the endpoint and credentials for a registry',
  },
)

export type RegistryConfigurationRequest = Static<typeof RegistryConfigurationRequestSchema>

export const RepositoryTagListSchema = Type.Array(Type.String(), {
  ref: 'RepositoryTagList',
  description: 'List of discovered tags in a repository',
})

export type RepositoryTagList = Static<typeof RepositoryTagListSchema>

export const RetrievedFileSchema = Type.Object(
  { b64_content: Type.Optional(Type.String()), path: Type.Optional(Type.String()) },
  { ref: 'RetrievedFile', description: 'The retrieved file entry including content (b64 encoded)' },
)

export type RetrievedFile = Static<typeof RetrievedFileSchema>

export const RetrievedFileListSchema = Type.Array(RetrievedFileSchema, {
  ref: 'RetrievedFileList',
  description: 'Simple array of RetrievedFileMetadata objects',
})

export type RetrievedFileList = Static<typeof RetrievedFileListSchema>

export const SecretSearchResultSchema = Type.Object(
  {
    matches: Type.Optional(Type.Array(RegexContentMatchSchema)),
    path: Type.Optional(Type.String()),
  },
  {
    ref: 'SecretSearchResult',
    description: 'The retrieved file entry including content (b64 encoded)',
  },
)

export type SecretSearchResult = Static<typeof SecretSearchResultSchema>

export const SecretSearchListSchema = Type.Array(SecretSearchResultSchema, {
  ref: 'SecretSearchList',
  description: 'Simple array of RetrievedFileMetadata objects',
})

export type SecretSearchList = Static<typeof SecretSearchListSchema>

export const StatusResponseSchema = Type.Object(
  {
    available: Type.Optional(Type.Boolean()),
    busy: Type.Optional(Type.Boolean()),
    db_version: Type.Optional(Type.String()),
    detail: Type.Optional(Type.Object({})),
    message: Type.Optional(Type.String()),
    up: Type.Optional(Type.Boolean()),
    version: Type.Optional(Type.String()),
  },
  { ref: 'StatusResponse', description: 'System status response' },
)

export type StatusResponse = Static<typeof StatusResponseSchema>

export const ServiceSchema = Type.Object(
  {
    base_url: Type.Optional(
      Type.String({ description: 'The url to reach the service, including port as needed' }),
    ),
    hostid: Type.Optional(
      Type.String({ description: 'The unique id of the host on which the service is executing' }),
    ),
    service_detail: Type.Optional(StatusResponseSchema),
    servicename: Type.Optional(Type.String({ description: 'Registered service name' })),
    status: Type.Optional(Type.Boolean()),
    status_message: Type.Optional(
      Type.String({
        description:
          "A state indicating the condition of the service. Normal operation is 'registered'",
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'The version of the service as reported by the service implementation on registration',
      }),
    ),
  },
  { ref: 'Service', description: 'A service status record' },
)

export type Service = Static<typeof ServiceSchema>

export const ServiceListSchema = Type.Array(ServiceSchema, {
  ref: 'ServiceList',
  description: 'A list of service objects',
})

export type ServiceList = Static<typeof ServiceListSchema>

export const ServiceVersionSchema = Type.Object(
  {
    api: Type.Optional(
      Type.Object(
        { version: Type.Optional(Type.String({ description: 'Semantic version of the api' })) },
        { description: 'Api Version string' },
      ),
    ),
    db: Type.Optional(
      Type.Object({
        schema_version: Type.Optional(
          Type.String({ description: 'Semantic version of the db schema' }),
        ),
      }),
    ),
    service: Type.Optional(
      Type.Object({
        version: Type.Optional(
          Type.String({ description: 'Semantic Version string of the service implementation' }),
        ),
      }),
    ),
  },
  { ref: 'ServiceVersion', description: 'Version information for a service' },
)

export type ServiceVersion = Static<typeof ServiceVersionSchema>

export const SubscriptionSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Is the subscription currently active' })),
    subscription_id: Type.Optional(
      Type.String({ description: 'the unique id for this subscription record' }),
    ),
    subscription_key: Type.Optional(
      Type.String({
        description:
          'The key value that the subscription references. E.g. a tag value or a repo name.',
      }),
    ),
    subscription_type: Type.Optional(Type.String({ description: 'The type of the subscription' })),
    subscription_value: Type.Optional(
      Type.Union([
        Type.String({ description: 'The value of the subscription target' }),
        Type.Null(),
      ]),
    ),
    userId: Type.Optional(Type.String({ description: 'The userId of the subscribed user' })),
  },
  { ref: 'Subscription', description: 'Subscription entry' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionListSchema = Type.Array(SubscriptionSchema, {
  ref: 'SubscriptionList',
  description: 'List of subscriptions',
})

export type SubscriptionList = Static<typeof SubscriptionListSchema>

export const SubscriptionRequestSchema = Type.Object(
  {
    subscription_key: Type.Optional(Type.String()),
    subscription_type: Type.Optional(Type.String()),
    subscription_value: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SubscriptionRequest', description: 'A subscription entry to add to the system' },
)

export type SubscriptionRequest = Static<typeof SubscriptionRequestSchema>

export const SubscriptionUpdateSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'Toggle the subscription processing on or off' }),
    ),
    subscription_value: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The new subscription value, e.g. the new tag to be subscribed to',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SubscriptionUpdate',
    description: 'A modification to a subscription entry to change its status or value',
  },
)

export type SubscriptionUpdate = Static<typeof SubscriptionUpdateSchema>

export const SystemStatusResponseSchema = Type.Object(
  { service_states: Type.Optional(ServiceListSchema) },
  { ref: 'SystemStatusResponse', description: 'System status response' },
)

export type SystemStatusResponse = Static<typeof SystemStatusResponseSchema>

export const TagUpdateNotificationPayloadSchema = Type.Intersect(
  [
    GenericNotificationPayloadSchema,
    Type.Object({
      annotations: Type.Optional(
        Type.Union([
          Type.Object({}, { description: 'List of Corresponding Image Annotations' }),
          Type.Null(),
        ]),
      ),
      curr_eval: Type.Optional(
        Type.Array(Type.Any(), { description: 'A list containing the current image digest' }),
      ),
      last_eval: Type.Optional(
        Type.Array(Type.Any(), { description: 'A list containing the previous image digests' }),
      ),
    }),
  ],
  { ref: 'TagUpdateNotificationPayload' },
)

export type TagUpdateNotificationPayload = Static<typeof TagUpdateNotificationPayloadSchema>

export const TagUpdateNotificationDataSchema = Type.Intersect(
  [
    BaseNotificationDataSchema,
    Type.Object({ notification_payload: Type.Optional(TagUpdateNotificationPayloadSchema) }),
  ],
  { ref: 'TagUpdateNotificationData' },
)

export type TagUpdateNotificationData = Static<typeof TagUpdateNotificationDataSchema>

export const TagUpdateNotificationSchema = Type.Intersect(
  [
    NotificationBaseSchema,
    Type.Object(
      { data: Type.Optional(TagUpdateNotificationDataSchema) },
      { description: 'The Notification Object definition for Tag Update Notifications' },
    ),
  ],
  { ref: 'TagUpdateNotification' },
)

export type TagUpdateNotification = Static<typeof TagUpdateNotificationSchema>

export const TokenResponseSchema = Type.Object(
  { token: Type.String({ description: 'The token content' }) },
  { ref: 'TokenResponse' },
)

export type TokenResponse = Static<typeof TokenResponseSchema>

export const UserSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestampt the user record was created',
      }),
    ),
    last_updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of the last update to this record',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'If the user is external, this is the source that the user was initialized from. All other user types have this set to null',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('native'), Type.Literal('internal'), Type.Literal('external')], {
        description: "The user's type",
      }),
    ),
    username: Type.String({ description: 'The username to authenticate with' }),
  },
  {
    ref: 'User',
    description:
      'A username for authenticating with one or more types of credentials. User type defines the expected credentials allowed for the user. Native users have passwords, External users have no credential internally. Internal users are service/system users for inter-service communication.',
  },
)

export type User = Static<typeof UserSchema>

export const UserCreationRequestSchema = Type.Object(
  {
    password: Type.String({
      pattern: '.{6,128}$',
      description: 'The initial password for the user, must be at least 6 characters, up to 128',
    }),
    username: Type.String({
      pattern: '^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$',
      description: 'The username to create',
    }),
  },
  {
    ref: 'UserCreationRequest',
    description:
      'A payload for creating a new user, includes the username and password in a single request',
  },
)

export type UserCreationRequest = Static<typeof UserCreationRequestSchema>

export const UserListSchema = Type.Array(UserSchema, { ref: 'UserList' })

export type UserList = Static<typeof UserListSchema>

export const VulnDiffResultSchema = Type.Object(
  {
    added: Type.Optional(Type.Array(Type.Any())),
    removed: Type.Optional(Type.Array(Type.Any())),
    updated: Type.Optional(Type.Array(Type.Any())),
  },
  {
    ref: 'VulnDiffResult',
    description: 'The results of the comparing two vulnerability records during an update',
  },
)

export type VulnDiffResult = Static<typeof VulnDiffResultSchema>

export const VulnUpdateNotificationPayloadSchema = Type.Intersect(
  [
    GenericNotificationPayloadSchema,
    Type.Object({
      annotations: Type.Optional(
        Type.Union([
          Type.Object({}, { description: 'List of Corresponding Image Annotations' }),
          Type.Null(),
        ]),
      ),
      diff_vulnerability_result: Type.Optional(VulnDiffResultSchema),
      imageDigest: Type.Optional(Type.String()),
    }),
  ],
  { ref: 'VulnUpdateNotificationPayload' },
)

export type VulnUpdateNotificationPayload = Static<typeof VulnUpdateNotificationPayloadSchema>

export const VulnUpdateNotificationDataSchema = Type.Intersect(
  [
    BaseNotificationDataSchema,
    Type.Object({ notification_payload: Type.Optional(VulnUpdateNotificationPayloadSchema) }),
  ],
  { ref: 'VulnUpdateNotificationData' },
)

export type VulnUpdateNotificationData = Static<typeof VulnUpdateNotificationDataSchema>

export const VulnUpdateNotificationSchema = Type.Intersect(
  [
    NotificationBaseSchema,
    Type.Object(
      { data: Type.Optional(VulnUpdateNotificationDataSchema) },
      { description: 'The Notification Object definition for Tag Update Notifications' },
    ),
  ],
  { ref: 'VulnUpdateNotification' },
)

export type VulnUpdateNotification = Static<typeof VulnUpdateNotificationSchema>

export const VulnerabilitySchema = Type.Object(
  {
    feed: Type.Optional(
      Type.String({ description: 'The name of the feed where vulnerability match was made' }),
    ),
    feed_group: Type.Optional(
      Type.String({ description: 'The name of the feed group where vulnerability match was made' }),
    ),
    fix: Type.Optional(Type.String({ description: 'The package containing a fix, if available' })),
    nvd_data: Type.Optional(NvdDataListSchema),
    package: Type.Optional(
      Type.String({ description: 'The package name and version that are vulnerable in the image' }),
    ),
    package_cpe: Type.Optional(
      Type.String({
        description: 'The CPE string (if applicable) describing the package to vulnerability match',
      }),
    ),
    package_name: Type.Optional(
      Type.String({ description: 'The name of the vulnerable package artifact' }),
    ),
    package_path: Type.Optional(
      Type.String({
        description:
          'The location (if applicable) of the vulnerable package in the container filesystem',
      }),
    ),
    package_type: Type.Optional(Type.String({ description: 'The type of vulnerable package' })),
    package_version: Type.Optional(
      Type.String({ description: 'The version of the vulnerable package artifact' }),
    ),
    severity: Type.Optional(Type.String({ description: 'The severity of the vulnerability' })),
    url: Type.Optional(
      Type.String({ description: 'The url for more information about the vulnerability' }),
    ),
    vendor_data: Type.Optional(VendorDataListSchema),
    vuln: Type.Optional(
      Type.String({
        description: 'The vulnerability identifier, such as CVE-2017-100, or RHSA-2017123',
      }),
    ),
    will_not_fix: Type.Optional(
      Type.Boolean({ description: 'Whether a vendor will fix or not fix the vulnerability' }),
    ),
  },
  { ref: 'Vulnerability' },
)

export type Vulnerability = Static<typeof VulnerabilitySchema>

export const VulnerabilityListSchema = Type.Array(VulnerabilitySchema, {
  ref: 'VulnerabilityList',
  description: 'List of Vulnerability objects',
})

export type VulnerabilityList = Static<typeof VulnerabilityListSchema>

export const VulnerabilityResponseSchema = Type.Object(
  {
    imageDigest: Type.Optional(Type.String()),
    vulnerabilities: Type.Optional(VulnerabilityListSchema),
    vulnerability_type: Type.Optional(Type.String()),
  },
  { ref: 'VulnerabilityResponse', description: 'envelope containing list of vulnerabilities' },
)

export type VulnerabilityResponse = Static<typeof VulnerabilityResponseSchema>

export const AsAccountParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const AccessCredentialRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccessCredentialSchema)) } },
  required: true,
}
export const RegistryConfigurationRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(RegistryConfigurationRequestSchema)),
    },
  },
  required: true,
}
