import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessCredentialSchema = z
  .object({
    created_at: z
      .string()
      .meta({ description: 'The timestamp of creation of the credential' })
      .exactOptional(),
    type: z.literal('password').meta({ description: 'The type of credential' }),
    value: z.string().meta({ description: 'The credential value (e.g. the password)' }),
  })
  .meta({
    description:
      "A login credential mapped to a user identity. For password credentials, the username to present for Basic auth is the user's username from the user record",
  })

export type AccessCredential = z.infer<typeof AccessCredentialSchema>

export const AccountSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when the account was created' })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Optional email address associated with the account' })
      .exactOptional(),
    last_updated: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp of the last update to the account metadata itself (not users or creds)',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The account identifier, not updatable after creation' }),
    state: z
      .enum(['enabled', 'disabled', 'deleting'])
      .meta({
        description:
          'State of the account. Disabled accounts prevent member users from logging in, deleting accounts are disabled and pending deletion and will be removed once all owned resources are garbage collected by the system',
      })
      .exactOptional(),
    type: z
      .enum(['user', 'admin', 'service'])
      .meta({
        description:
          "The user type (admin vs user). If not specified in a POST request, 'user' is default",
      })
      .exactOptional(),
  })
  .meta({ description: 'Account information' })

export type Account = z.infer<typeof AccountSchema>

export const AccountCreationRequestSchema = z
  .object({
    email: z
      .string()
      .regex(
        /[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/,
      )
      .meta({ description: 'An optional email to associate with the account for contact purposes' })
      .exactOptional(),
    name: z
      .string()
      .regex(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)
      .meta({
        description:
          'The account name to use. This will identify the account and must be globally unique in the system.',
      }),
  })
  .meta({
    description: 'An account to create/add to the system. If already exists will return 400.',
  })

export type AccountCreationRequest = z.infer<typeof AccountCreationRequestSchema>

export const AccountListSchema = z.array(AccountSchema)

export type AccountList = z.infer<typeof AccountListSchema>

export const AccountStatusSchema = z
  .object({
    state: z
      .enum(['enabled', 'disabled'])
      .meta({ description: 'The status of the account' })
      .exactOptional(),
  })
  .meta({ description: 'A summary of account status' })

export type AccountStatus = z.infer<typeof AccountStatusSchema>

export const AnalysisArchiveAddResultSchema = z
  .object({
    detail: z
      .string()
      .meta({ description: 'Details on the status, e.g. the error message' })
      .exactOptional(),
    digest: z
      .string()
      .meta({ description: 'The image digest requested to be added' })
      .exactOptional(),
    status: z
      .enum(['archived', 'archiving', 'error'])
      .meta({
        description:
          "The status of the archive add operation. Typically either 'archived' or 'error'",
      })
      .exactOptional(),
  })
  .meta({ description: 'The result of adding a single digest to the archive' })

export type AnalysisArchiveAddResult = z.infer<typeof AnalysisArchiveAddResultSchema>

export const AddAnalysisArchiveResultSchema = z
  .array(AnalysisArchiveAddResultSchema)
  .meta({ description: 'List of analysis archive add results' })

export type AddAnalysisArchiveResult = z.infer<typeof AddAnalysisArchiveResultSchema>

export const ImageSelectorSchema = z
  .object({
    registry: z
      .string()
      .meta({
        description:
          'The registry section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "docker.io"',
      })
      .exactOptional(),
    repository: z
      .string()
      .meta({
        description:
          'The repository section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "anchore/anchore-engine"',
      })
      .exactOptional(),
    tag: z
      .string()
      .meta({
        description:
          'The tag-only section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "latest"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A set of selection criteria to match an image by a tagged pullstring based on its components, with regex support in each field',
  })

export type ImageSelector = z.infer<typeof ImageSelectorSchema>

export const AnalysisArchiveTransitionRuleExcludeSchema = z
  .object({
    expiration_days: z
      .int()
      .default(-1)
      .meta({
        description: 'How long the image selected will be excluded from the archive transition',
      })
      .exactOptional(),
    selector: ImageSelectorSchema.exactOptional(),
  })
  .meta({ description: 'Which Images to exclude from auto-archiving logic' })

export type AnalysisArchiveTransitionRuleExclude = z.infer<
  typeof AnalysisArchiveTransitionRuleExcludeSchema
>

export const AnalysisArchiveTransitionRuleSchema = z
  .object({
    analysis_age_days: z
      .int()
      .meta({ description: 'Matches if the analysis is strictly older than this number of days' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    exclude: AnalysisArchiveTransitionRuleExcludeSchema.exactOptional(),
    last_updated: z.iso.datetime({ offset: true }).exactOptional(),
    max_images_per_account: z
      .int()
      .meta({
        description:
          'This is the maximum number of image analyses an account can have. Can only be set on system_global rules',
      })
      .exactOptional(),
    rule_id: z.string().meta({ description: 'Unique identifier for archive rule' }).exactOptional(),
    selector: ImageSelectorSchema.exactOptional(),
    system_global: z
      .boolean()
      .meta({
        description:
          'True if the rule applies to all accounts in the system. This is only available to admin users to update/modify, but all users with permission to list rules can see them',
      })
      .exactOptional(),
    tag_versions_newer: z
      .int()
      .meta({ description: 'Number of images mapped to the tag that are newer' })
      .exactOptional(),
    transition: z
      .enum(['archive', 'delete'])
      .meta({
        description:
          'The type of transition to make. If "archive", then archive an image from the working set and remove it from the working set. If "delete", then match against archived images and delete from the archive if match.',
      }),
  })
  .meta({ description: 'A rule for auto-archiving image analysis by time and/or tag-history' })

export type AnalysisArchiveTransitionRule = z.infer<typeof AnalysisArchiveTransitionRuleSchema>

export const AnalysisArchiveRulesSchema = z
  .array(AnalysisArchiveTransitionRuleSchema)
  .meta({
    description:
      'Rule set for automatic archiving of system objects and flushing of archived objects (permament delete).',
  })

export type AnalysisArchiveRules = z.infer<typeof AnalysisArchiveRulesSchema>

export const AnalysisArchiveRulesSummarySchema = z
  .object({
    count: z.int().meta({ description: 'The number of rules for this account' }).exactOptional(),
    last_updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The newest last_updated timestamp from the set of rules' })
      .exactOptional(),
  })
  .meta({ description: 'Summary of the transition rule set' })

export type AnalysisArchiveRulesSummary = z.infer<typeof AnalysisArchiveRulesSummarySchema>

export const AnalysisArchiveSourceSchema = z
  .object({
    digest: z
      .string()
      .regex(/^sha256:[a-fA-F0-9]{64}$/)
      .meta({
        description:
          'The image digest identify the analysis. Archived analyses are based on digest, tag records are restored as analysis is restored.',
      }),
  })
  .nullable()
  .meta({
    description:
      'An image reference in the analysis archive for the purposes of loading analysis from the archive into th working set',
  })

export type AnalysisArchiveSource = z.infer<typeof AnalysisArchiveSourceSchema>

export const AnalysisArchiveSummarySchema = z
  .object({
    last_updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of the most recent archived image' })
      .exactOptional(),
    total_data_bytes: z
      .int()
      .meta({
        description:
          'The total sum of all the bytes stored to the backing storage. Accounts for anchore-applied compression, but not compression by the underlying storage system.',
      })
      .exactOptional(),
    total_image_count: z
      .int()
      .meta({ description: 'The number of unique images (digests) in the archive' })
      .exactOptional(),
    total_tag_count: z
      .int()
      .meta({
        description:
          'The number of tag records (registry/repo:tag pull strings) in the archive. This may include repeated tags but will always have a unique tag->digest mapping per record.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A summarization of the analysis archive, including size, counts, etc. This archive stores image analysis only, never the actual image content or layers.',
  })

export type AnalysisArchiveSummary = z.infer<typeof AnalysisArchiveSummarySchema>

export const AnalysisArchiveTransitionHistorySchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    imageDigest: z.string().exactOptional(),
    last_updated: z.iso.datetime({ offset: true }).exactOptional(),
    rule_id: z.string().exactOptional(),
    transition: z.enum(['archive', 'delete']).exactOptional(),
    transition_task_id: z
      .string()
      .meta({ description: 'The task that created & updated this entry' })
      .exactOptional(),
  })
  .meta({ description: 'A rule for auto-archiving image analysis by time and/or tag-history' })

export type AnalysisArchiveTransitionHistory = z.infer<
  typeof AnalysisArchiveTransitionHistorySchema
>

export const AnalysisUpdateEvalSchema = z
  .object({
    analysis_status: z.string().exactOptional(),
    annotations: z.object({}).exactOptional(),
    image_digest: z.string().exactOptional(),
  })
  .meta({ description: 'Evaluation Results for an entity (current or last)' })

export type AnalysisUpdateEval = z.infer<typeof AnalysisUpdateEvalSchema>

export const NotificationBaseSchema = z
  .object({
    created_at: z.int().exactOptional(),
    dataId: z.string().exactOptional(),
    last_updated: z.int().exactOptional(),
    max_tries: z.int().exactOptional(),
    queueId: z.string().exactOptional(),
    record_state_key: z.string().default('active').exactOptional(),
    record_state_val: z.string().nullable().exactOptional(),
    tries: z.int().exactOptional(),
    userId: z.string().exactOptional(),
  })
  .meta({
    description: 'base object for Notifications (every notification has this basic structure)',
  })

export type NotificationBase = z.infer<typeof NotificationBaseSchema>

export const BaseNotificationDataSchema = z
  .object({
    notification_type: z.string().exactOptional(),
    notification_user: z.string().exactOptional(),
    notification_user_email: z.string().exactOptional(),
  })
  .meta({ description: 'Every notification has a payload, which follows this basic structure' })

export type BaseNotificationData = z.infer<typeof BaseNotificationDataSchema>

export const GenericNotificationPayloadSchema = z
  .object({
    notificationId: z.string().exactOptional(),
    subscription_key: z.string().exactOptional(),
    subscription_type: z.string().exactOptional(),
    userId: z.string().exactOptional(),
  })
  .meta({ description: 'Parent class for Notification Payloads' })

export type GenericNotificationPayload = z.infer<typeof GenericNotificationPayloadSchema>

export const AnalysisUpdateNotificationPayloadSchema = z.intersection(
  GenericNotificationPayloadSchema,
  z.object({
    annotations: z
      .object({})
      .nullable()
      .meta({ description: 'List of Corresponding Image Annotations' })
      .exactOptional(),
    curr_eval: AnalysisUpdateEvalSchema.exactOptional(),
    last_eval: AnalysisUpdateEvalSchema.exactOptional(),
  }),
)

export type AnalysisUpdateNotificationPayload = z.infer<
  typeof AnalysisUpdateNotificationPayloadSchema
>

export const AnalysisUpdateNotificationDataSchema = z.intersection(
  BaseNotificationDataSchema,
  z.object({ notification_payload: AnalysisUpdateNotificationPayloadSchema.exactOptional() }),
)

export type AnalysisUpdateNotificationData = z.infer<typeof AnalysisUpdateNotificationDataSchema>

export const AnalysisUpdateNotificationSchema = z.intersection(
  NotificationBaseSchema,
  z
    .object({ data: AnalysisUpdateNotificationDataSchema.exactOptional() })
    .meta({ description: 'The Notification Object definition for Tag Update Notifications' }),
)

export type AnalysisUpdateNotification = z.infer<typeof AnalysisUpdateNotificationSchema>

export const AnchoreErrorCodeSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the error code' }).exactOptional(),
    name: z.string().meta({ description: 'Error code name' }).exactOptional(),
  })
  .meta({ description: 'A description of an anchore error code (name, description)' })

export type AnchoreErrorCode = z.infer<typeof AnchoreErrorCodeSchema>

export const ImageContentSchema = z
  .object({})
  .meta({
    description:
      'A metadata content record for a specific image, containing different content type entries',
  })

export type ImageContent = z.infer<typeof ImageContentSchema>

export const ImageDetailSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    dockerfile: z.string().nullable().exactOptional(),
    fulldigest: z
      .string()
      .meta({
        description:
          'Full docker-pullable digest string including the registry url and repository necessary get the image',
      })
      .exactOptional(),
    fulltag: z
      .string()
      .meta({ description: 'Full docker-pullable tag string referencing the image' })
      .exactOptional(),
    imageDigest: z
      .string()
      .meta({ description: 'The parent Anchore Image record to which this detail maps' })
      .exactOptional(),
    imageId: z.string().exactOptional(),
    last_updated: z.iso.datetime({ offset: true }).exactOptional(),
    registry: z.string().exactOptional(),
    repo: z.string().exactOptional(),
    userId: z.string().exactOptional(),
  })
  .meta({
    description:
      'A metadata detail record for a specific image. Multiple detail records may map a single catalog image.',
  })

export type ImageDetail = z.infer<typeof ImageDetailSchema>

export const AnchoreImageSchema = z
  .object({
    analysis_status: z
      .enum(['not_analyzed', 'analyzing', 'analyzed', 'analysis_failed'])
      .meta({
        description: 'A state value for the current status of the analysis progress of the image',
      })
      .exactOptional(),
    annotations: z.object({}).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    imageDigest: z.string().exactOptional(),
    image_content: ImageContentSchema.exactOptional(),
    image_detail: z
      .array(ImageDetailSchema)
      .meta({
        description: 'Details specific to an image reference and type such as tag and image source',
      })
      .exactOptional(),
    image_status: z
      .enum(['active', 'inactive', 'disabled'])
      .meta({ description: 'State of the image' })
      .exactOptional(),
    last_updated: z.iso.datetime({ offset: true }).exactOptional(),
    record_version: z
      .string()
      .meta({
        description:
          'The version of the record, used for internal schema updates and data migrations.',
      })
      .exactOptional(),
    userId: z.string().exactOptional(),
  })
  .meta({
    description:
      'A unique image in the engine. May have multiple tags or references. Unique to an image content across registries or repositories.',
  })

export type AnchoreImage = z.infer<typeof AnchoreImageSchema>

export const AnchoreImageListSchema = z
  .array(AnchoreImageSchema)
  .meta({ description: 'A list of Anchore Images' })

export type AnchoreImageList = z.infer<typeof AnchoreImageListSchema>

export const AnchoreImageTagSummarySchema = z
  .object({
    analysis_status: z.string().exactOptional(),
    analyzed_at: z.int().exactOptional(),
    created_at: z.int().exactOptional(),
    fulltag: z.string().exactOptional(),
    imageDigest: z.string().exactOptional(),
    imageId: z.string().exactOptional(),
    image_status: z.string().exactOptional(),
    parentDigest: z.string().exactOptional(),
    tag_detected_at: z.int().exactOptional(),
  })
  .meta({ description: 'A unique image in the engine.' })

export type AnchoreImageTagSummary = z.infer<typeof AnchoreImageTagSummarySchema>

export const AnchoreImageTagSummaryListSchema = z
  .array(AnchoreImageTagSummarySchema)
  .meta({ description: 'a list of AnchoreImageTagSummary objects' })

export type AnchoreImageTagSummaryList = z.infer<typeof AnchoreImageTagSummaryListSchema>

export const AnnotationsSchema = z
  .object({})
  .meta({ description: 'Simple key/value pairs where the value may be optional' })

export type Annotations = z.infer<typeof AnnotationsSchema>

export const ApiErrorResponseSchema = z
  .object({
    code: z.int32().exactOptional(),
    detail: z
      .object({})
      .meta({
        description:
          'Details structure for additional information about the error if available. Content and structure will be error specific.',
      })
      .exactOptional(),
    error_type: z.string().exactOptional(),
    message: z.string().exactOptional(),
  })
  .meta({ description: 'Generic HTTP API error response' })

export type ApiErrorResponse = z.infer<typeof ApiErrorResponseSchema>

export const ArchiveSummarySchema = z
  .object({
    images: AnalysisArchiveSummarySchema.exactOptional(),
    rules: AnalysisArchiveRulesSummarySchema.exactOptional(),
  })
  .meta({
    description:
      "A summarization of the available archives, a place to for long-term storage of audit, analysis, or other data to remove it from the system's working set but keep it available.",
  })

export type ArchiveSummary = z.infer<typeof ArchiveSummarySchema>

export const TagEntrySchema = z
  .object({
    detected_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp at which the Anchore Engine detected this tag was mapped to the image digest. Does not necessarily indicate when the tag was actually pushed to the registry.',
      })
      .exactOptional(),
    pullstring: z
      .string()
      .meta({
        description: 'The pullable string for the tag. E.g. "docker.io/library/node:latest"',
      })
      .exactOptional(),
    registry: z
      .string()
      .meta({ description: 'The registry hostname:port section of the pull string' })
      .exactOptional(),
    repository: z
      .string()
      .meta({ description: 'The repository section of the pull string' })
      .exactOptional(),
    tag: z
      .string()
      .meta({ description: 'The tag-only section of the pull string' })
      .exactOptional(),
  })
  .meta({ description: 'A docker-pullable tag value as well as deconstructed components' })

export type TagEntry = z.infer<typeof TagEntrySchema>

export const ArchivedAnalysisSchema = z.object({
  analyzed_at: z.iso.datetime({ offset: true }).exactOptional(),
  annotations: z
    .object({})
    .meta({ description: 'User provided annotations as key-value pairs' })
    .exactOptional(),
  archive_size_bytes: z
    .int()
    .meta({ description: 'The size, in bytes, of the analysis archive file' })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  imageDigest: z
    .string()
    .meta({
      description:
        'The image digest (digest of the manifest describing the image, per docker spec)',
    })
    .exactOptional(),
  image_detail: z
    .array(TagEntrySchema)
    .meta({ description: 'List of tags associated with the image digest' })
    .exactOptional(),
  last_updated: z.iso.datetime({ offset: true }).exactOptional(),
  parentDigest: z
    .string()
    .meta({ description: 'The digest of a parent manifest (for manifest-list images)' })
    .exactOptional(),
  status: z
    .enum(['archiving', 'archived', 'deleting', 'deleted'])
    .meta({ description: 'The archival status' })
    .exactOptional(),
})

export type ArchivedAnalysis = z.infer<typeof ArchivedAnalysisSchema>

export const ArchivedAnalysesSchema = z
  .array(ArchivedAnalysisSchema)
  .meta({ description: 'List of archived analyses' })

export type ArchivedAnalyses = z.infer<typeof ArchivedAnalysesSchema>

export const CVSSV2ScoresSchema = z.object({
  base_score: z.number().nullable().exactOptional(),
  exploitability_score: z.number().nullable().exactOptional(),
  impact_score: z.number().nullable().exactOptional(),
})

export type CVSSV2Scores = z.infer<typeof CVSSV2ScoresSchema>

export const CVSSV3ScoresSchema = z.object({
  base_score: z.number().nullable().exactOptional(),
  exploitability_score: z.number().nullable().exactOptional(),
  impact_score: z.number().nullable().exactOptional(),
})

export type CVSSV3Scores = z.infer<typeof CVSSV3ScoresSchema>

export const ContentFilesResponseSchema = z
  .object({
    content: z
      .array(
        z.object({
          filename: z.string().exactOptional(),
          gid: z.int().exactOptional(),
          linkdest: z.string().nullable().exactOptional(),
          mode: z.string().exactOptional(),
          sha256: z.string().nullable().exactOptional(),
          size: z.int().exactOptional(),
          type: z.string().exactOptional(),
          uid: z.int().exactOptional(),
        }),
      )
      .exactOptional(),
    content_type: z.string().exactOptional(),
    imageDigest: z.string().exactOptional(),
  })
  .meta({ description: 'File content listings from images' })

export type ContentFilesResponse = z.infer<typeof ContentFilesResponseSchema>

export const ContentJAVAPackageResponseSchema = z
  .object({
    content: z
      .array(
        z.object({
          cpes: z
            .array(z.string())
            .meta({
              description:
                'A list of Common Platform Enumerations that may uniquely identify the package',
            })
            .exactOptional(),
          'implementation-version': z.string().exactOptional(),
          location: z.string().exactOptional(),
          'maven-version': z.string().exactOptional(),
          origin: z.string().exactOptional(),
          package: z.string().exactOptional(),
          'specification-version': z.string().exactOptional(),
          type: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    content_type: z.string().exactOptional(),
    imageDigest: z.string().exactOptional(),
  })
  .meta({ description: 'Java package content listings from images' })

export type ContentJAVAPackageResponse = z.infer<typeof ContentJAVAPackageResponseSchema>

export const MalwareScanSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Indicates if the scanner is enabled' })
      .exactOptional(),
    findings: z
      .array(
        z.object({
          path: z
            .string()
            .meta({ description: "A path for a file in the image's rootfs" })
            .exactOptional(),
          signature: z
            .string()
            .meta({ description: 'The malware signature found at the path' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    metadata: z
      .object({})
      .meta({ description: 'Open schema for scanner-specific metadata related to the scan result' })
      .exactOptional(),
    scanner: z
      .string()
      .meta({ description: 'The name of the scanner that produced the finding' })
      .exactOptional(),
  })
  .meta({ description: 'A single scan from a scanner' })

export type MalwareScan = z.infer<typeof MalwareScanSchema>

export const ContentMalwareResponseSchema = z
  .object({
    content: z
      .array(MalwareScanSchema)
      .meta({ description: 'List of malware scan results, one per scanner configured to run' })
      .exactOptional(),
    content_type: z.string().exactOptional(),
    imageDigest: z.string().exactOptional(),
  })
  .meta({ description: 'Malware listing response' })

export type ContentMalwareResponse = z.infer<typeof ContentMalwareResponseSchema>

export const ContentPackageResponseSchema = z
  .object({
    content: z
      .array(
        z.object({
          cpes: z
            .array(z.string())
            .meta({
              description:
                'A list of Common Platform Enumerations that may uniquely identify the package',
            })
            .exactOptional(),
          license: z
            .string()
            .meta({ description: "Deprecated in favor of the 'licenses' field\"" })
            .exactOptional(),
          licenses: z.array(z.string()).exactOptional(),
          location: z.string().exactOptional(),
          origin: z.string().exactOptional(),
          package: z.string().exactOptional(),
          size: z.string().exactOptional(),
          type: z.string().exactOptional(),
          version: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    content_type: z.string().exactOptional(),
    imageDigest: z.string().exactOptional(),
  })
  .meta({ description: 'Package content listings from images' })

export type ContentPackageResponse = z.infer<typeof ContentPackageResponseSchema>

export const ContentResponseSchema = z
  .object({
    content: z.array(z.object({})).exactOptional(),
    content_type: z.string().exactOptional(),
    imageDigest: z.string().exactOptional(),
  })
  .meta({ description: 'Generic wrapper for content listings from images' })

export type ContentResponse = z.infer<typeof ContentResponseSchema>

export const CredentialListSchema = z.array(AccessCredentialSchema)

export type CredentialList = z.infer<typeof CredentialListSchema>

export const DeleteImageResponseSchema = z
  .object({
    detail: z.string().exactOptional(),
    digest: z.string(),
    status: z
      .enum(['not_found', 'deleting', 'delete_failed'])
      .meta({ description: 'Current status of the image deletion' }),
  })
  .meta({ description: 'Image deletion response containing status and details' })

export type DeleteImageResponse = z.infer<typeof DeleteImageResponseSchema>

export const DeleteImageResponseListSchema = z
  .array(DeleteImageResponseSchema)
  .meta({ description: 'A list of delete image responses' })

export type DeleteImageResponseList = z.infer<typeof DeleteImageResponseListSchema>

export const EventDescriptionSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'The message associated with the event type' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The event type. The last component of the fully-qualified event_type (category.subcategory.event)',
      })
      .exactOptional(),
    resource_type: z
      .string()
      .meta({ description: 'The type of resource this event is generated from' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The fully qualified event type as would be seen in the event payload' })
      .exactOptional(),
  })
  .meta({ description: 'A description of an event type' })

export type EventDescription = z.infer<typeof EventDescriptionSchema>

export const EventSubcategorySchema = z
  .object({
    description: z.string().exactOptional(),
    events: z.array(EventDescriptionSchema).exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ description: 'A collection of events related to each other' })

export type EventSubcategory = z.infer<typeof EventSubcategorySchema>

export const EventCategorySchema = z
  .object({
    category: z.string().exactOptional(),
    description: z.string().exactOptional(),
    subcategories: z.array(EventSubcategorySchema).exactOptional(),
  })
  .meta({ description: 'A collection of event subcategories' })

export type EventCategory = z.infer<typeof EventCategorySchema>

export const EventResponseSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    event: z
      .object({
        category: z.string().exactOptional(),
        details: z.object({}).exactOptional(),
        level: z.string().exactOptional(),
        message: z.string().exactOptional(),
        resource: z
          .object({
            id: z.string().exactOptional(),
            type: z.string().exactOptional(),
            user_id: z.string().exactOptional(),
          })
          .exactOptional(),
        source: z
          .object({
            base_url: z.string().exactOptional(),
            hostid: z.string().exactOptional(),
            request_id: z.string().exactOptional(),
            servicename: z.string().exactOptional(),
          })
          .exactOptional(),
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        type: z.string().exactOptional(),
      })
      .exactOptional(),
    generated_uuid: z.string().exactOptional(),
  })
  .meta({
    description:
      'A record of occurance of an asynchronous event triggered either by system or by user activity',
  })

export type EventResponse = z.infer<typeof EventResponseSchema>

export const EventTypesListSchema = z
  .array(EventCategorySchema)
  .meta({ description: 'Array of EventCategory objects' })

export type EventTypesList = z.infer<typeof EventTypesListSchema>

export const EventsListSchema = z
  .object({
    item_count: z.int().meta({ description: 'Number of events in this page' }).exactOptional(),
    next_page: z
      .boolean()
      .meta({
        description: 'Boolean flag, True indicates there are more events and False otherwise',
      })
      .exactOptional(),
    page: z.int().meta({ description: 'Page number of this result set' }).exactOptional(),
    results: z.array(EventResponseSchema).meta({ description: 'List of events' }).exactOptional(),
  })
  .meta({ description: 'Response envelope for paginated listing of events' })

export type EventsList = z.infer<typeof EventsListSchema>

export const FeedGroupMetadataSchema = z.object({
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  last_sync: z.iso.datetime({ offset: true }).exactOptional(),
  name: z.string().exactOptional(),
  record_count: z.int().exactOptional(),
})

export type FeedGroupMetadata = z.infer<typeof FeedGroupMetadataSchema>

export const FeedMetadataSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Date the metadata record was created in engine (first seen on source)',
      })
      .exactOptional(),
    groups: z.array(FeedGroupMetadataSchema).exactOptional(),
    last_full_sync: z.iso.datetime({ offset: true }).exactOptional(),
    name: z.string().meta({ description: 'name of the feed' }).exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the metadata was last updated' })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata on a single feed based on what the engine finds from querying the endpoints',
  })

export type FeedMetadata = z.infer<typeof FeedMetadataSchema>

export const GroupSyncResultSchema = z.object({
  group: z.string().meta({ description: 'The name of the group' }).exactOptional(),
  status: z.enum(['success', 'failure']).exactOptional(),
  total_time_seconds: z
    .number()
    .meta({ description: 'The duration of the group sync in seconds' })
    .exactOptional(),
  updated_image_count: z
    .int()
    .meta({
      description:
        "The number of images updated by the this group sync, across all accounts. This is typically only non-zero for vulnerability feeds which update images' vulnerability results during the sync.",
    })
    .exactOptional(),
  updated_record_count: z
    .int()
    .meta({
      description: 'The number of feed data records synced down as either updates or new records',
    })
    .exactOptional(),
})

export type GroupSyncResult = z.infer<typeof GroupSyncResultSchema>

export const FeedSyncResultSchema = z
  .object({
    feed: z.string().meta({ description: 'The name of the feed synced' }).exactOptional(),
    groups: z
      .array(GroupSyncResultSchema)
      .meta({ description: 'Array of group sync results' })
      .exactOptional(),
    status: z
      .enum(['success', 'failure'])
      .meta({ description: 'The result of the sync operations, either co' })
      .exactOptional(),
    total_time_seconds: z
      .number()
      .meta({
        description:
          'The duratin, in seconds, of the sync of the feed, the sum of all the group syncs',
      })
      .exactOptional(),
  })
  .meta({ description: 'The result of a sync of a single feed' })

export type FeedSyncResult = z.infer<typeof FeedSyncResultSchema>

export const FeedSyncResultsSchema = z
  .array(FeedSyncResultSchema)
  .meta({
    description:
      'An array of feed sync summaries representing the result of an explicit feed sync operation',
  })

export type FeedSyncResults = z.infer<typeof FeedSyncResultsSchema>

export const RegexContentMatchSchema = z
  .object({
    lines: z
      .array(z.int())
      .meta({ description: 'A list of line numbers in the file that matched the regex' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name associated with the regular expression' })
      .exactOptional(),
    regex: z
      .string()
      .meta({ description: 'The regular expression used for the match' })
      .exactOptional(),
  })
  .meta({ description: 'Match of a named regex on a file' })

export type RegexContentMatch = z.infer<typeof RegexContentMatchSchema>

export const FileContentSearchResultSchema = z
  .object({
    matches: z.array(RegexContentMatchSchema).exactOptional(),
    path: z.string().exactOptional(),
  })
  .meta({ description: 'The retrieved file entry including content (b64 encoded)' })

export type FileContentSearchResult = z.infer<typeof FileContentSearchResultSchema>

export const FileContentSearchListSchema = z
  .array(FileContentSearchResultSchema)
  .meta({ description: 'Simple array of RetrievedFileMetadata objects' })

export type FileContentSearchList = z.infer<typeof FileContentSearchListSchema>

export const TriggerParamSpecSchema = z.object({
  description: z.string().exactOptional(),
  example: z
    .string()
    .nullable()
    .meta({
      description:
        'An example value for the parameter (encoded as a string if the parameter is an object or list type)',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Parameter name as it appears in policy document' })
    .exactOptional(),
  required: z
    .boolean()
    .meta({ description: 'Is this a required parameter or optional' })
    .exactOptional(),
  state: z
    .enum(['active', 'deprecated', 'eol'])
    .meta({ description: 'State of the trigger parameter' })
    .exactOptional(),
  superceded_by: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of another trigger that supercedes this on functionally if this is deprecated',
    })
    .exactOptional(),
  validator: z
    .object({})
    .meta({
      description:
        'If present, a definition for validation of input. Typically a jsonschema object that can be used to validate an input against.',
    })
    .exactOptional(),
})

export type TriggerParamSpec = z.infer<typeof TriggerParamSpecSchema>

export const TriggerSpecSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Trigger description for what it tests and when it will fire during evaluation',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the trigger as it would appear in a policy document' })
      .exactOptional(),
    parameters: z
      .array(TriggerParamSpecSchema)
      .meta({ description: 'The list of parameters that are valid for this trigger' })
      .exactOptional(),
    state: z
      .enum(['active', 'deprecated', 'eol'])
      .meta({ description: 'State of the trigger' })
      .exactOptional(),
    superceded_by: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of another trigger that supercedes this on functionally if this is deprecated',
      })
      .exactOptional(),
  })
  .meta({ description: 'Definition of a trigger and its parameters' })

export type TriggerSpec = z.infer<typeof TriggerSpecSchema>

export const GateSpecSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the gate' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Gate name, as it would appear in a policy document' })
      .exactOptional(),
    state: z
      .enum(['active', 'deprecated', 'eol'])
      .meta({
        description: "State of the gate and transitively all triggers it contains if not 'active'",
      })
      .exactOptional(),
    superceded_by: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of another trigger that supercedes this on functionally if this is deprecated',
      })
      .exactOptional(),
    triggers: z
      .array(TriggerSpecSchema)
      .meta({ description: 'List of the triggers that can fire for this Gate' })
      .exactOptional(),
  })
  .meta({
    description:
      'A description of the set of gates available in this engine and the triggers and parameters supported',
  })

export type GateSpec = z.infer<typeof GateSpecSchema>

export const ImageAnalysisReferencesSchema = z
  .array(z.string().meta({ description: 'Image digest' }))
  .meta({ description: 'List of image digests to archive' })

export type ImageAnalysisReferences = z.infer<typeof ImageAnalysisReferencesSchema>

export const ImageAnalysisReportSchema = z
  .object({})
  .meta({ description: 'Analysis report json to be imported' })

export type ImageAnalysisReport = z.infer<typeof ImageAnalysisReportSchema>

export const RegistryDigestSourceSchema = z
  .object({
    creation_timestamp_override: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Optional override of the image creation time to support proper tag history construction in cases of out-of-order analysis compared to registry history for the tag',
      })
      .exactOptional(),
    dockerfile: z
      .string()
      .regex(/^[a-zA-Z0-9+\/=]+$/)
      .meta({
        description:
          'Base64 encoded content of the dockerfile used to build the image, if available.',
      })
      .exactOptional(),
    pullstring: z
      .string()
      .meta({ description: 'A digest-based pullstring (e.g. docker.io/nginx@sha256:123abc)' }),
    tag: z
      .string()
      .meta({
        description:
          'A valid docker tag reference (e.g. docker.io/nginx:latest) that will be associated with the image but not used to pull the image.',
      }),
  })
  .nullable()
  .meta({
    description:
      'An image reference using a digest in a registry, includes some extra tag and timestamp info in addition to the pull string to allow proper tag history reconstruction.',
  })

export type RegistryDigestSource = z.infer<typeof RegistryDigestSourceSchema>

export const ImportContentDigestsSchema = z
  .object({
    dockerfile: z
      .string()
      .meta({ description: 'Digest for reference content for dockerfile' })
      .exactOptional(),
    image_config: z.string().meta({ description: 'Digest for reference content for image config' }),
    manifest: z
      .string()
      .meta({ description: 'Digest to reference content for the image manifest' }),
    packages: z.string().meta({ description: 'Digest to use for the packages content' }),
    parent_manifest: z
      .string()
      .meta({ description: 'Digest for reference content for parent manifest' })
      .exactOptional(),
  })
  .meta({ description: 'Digest of content to use in the final import' })

export type ImportContentDigests = z.infer<typeof ImportContentDigestsSchema>

export const ImageImportManifestSchema = z
  .object({
    contents: ImportContentDigestsSchema,
    digest: z.string(),
    local_image_id: z
      .string()
      .meta({ description: 'An "imageId" as used by Docker if available' })
      .exactOptional(),
    operation_uuid: z.string(),
    parent_digest: z
      .string()
      .meta({
        description:
          "The digest of the images's manifest-list parent if it was accessed from a multi-arch tag where the tag pointed to a manifest-list. This allows preservation of that relationship in the data",
      })
      .exactOptional(),
    tags: z.array(
      z
        .string()
        .meta({
          description: 'Full docker reference tags',
          examples: ['docker.io/library/nginx:latest'],
        }),
    ),
  })
  .nullable()

export type ImageImportManifest = z.infer<typeof ImageImportManifestSchema>

export const RegistryTagSourceSchema = z
  .object({
    dockerfile: z
      .string()
      .regex(/^[a-zA-Z0-9+\/=]+$/)
      .meta({
        description:
          'Base64 encoded content of the dockerfile used to build the image, if available.',
      })
      .exactOptional(),
    pullstring: z
      .string()
      .meta({
        description:
          'A docker pull string (e.g. docker.io/nginx:latest, or docker.io/nginx@sha256:abd) to retrieve the image',
      }),
  })
  .nullable()
  .meta({
    description:
      'An image reference using a tag in a registry, this is the most common source type.',
  })

export type RegistryTagSource = z.infer<typeof RegistryTagSourceSchema>

export const ImageSourceSchema = z
  .object({
    archive: AnalysisArchiveSourceSchema.exactOptional(),
    digest: RegistryDigestSourceSchema.exactOptional(),
    import: ImageImportManifestSchema.exactOptional(),
    tag: RegistryTagSourceSchema.exactOptional(),
  })
  .meta({
    description: 'A set of analysis source types. Only one may be set in any given request.',
  })

export type ImageSource = z.infer<typeof ImageSourceSchema>

export const ImageAnalysisRequestSchema = z
  .object({
    annotations: z
      .object({})
      .meta({ description: 'Annotations to be associated with the added image in key/value form' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
      })
      .exactOptional(),
    digest: z
      .string()
      .meta({
        description:
          "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
      })
      .exactOptional(),
    dockerfile: z
      .string()
      .regex(/^[a-zA-Z0-9+\/=]+$/)
      .meta({
        description:
          "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
      })
      .exactOptional(),
    image_type: z
      .string()
      .meta({
        description:
          'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
      })
      .exactOptional(),
    source: ImageSourceSchema.exactOptional(),
    tag: z
      .string()
      .meta({
        description:
          "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A request to add an image to be watched and analyzed by the engine. Optionally include the dockerfile content. Either source, digest or tag must be present.',
  })

export type ImageAnalysisRequest = z.infer<typeof ImageAnalysisRequestSchema>

export const ImageContentDeleteResponseSchema = z.object({})

export type ImageContentDeleteResponse = z.infer<typeof ImageContentDeleteResponseSchema>

export const ImageFilterSchema = z
  .object({ digest: z.string().exactOptional(), tag: z.string().exactOptional() })
  .meta({ description: 'Filter for an image list by id, tag, or digest, but not both' })

export type ImageFilter = z.infer<typeof ImageFilterSchema>

export const ImageImportContentResponseSchema = z.object({
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  digest: z.string().exactOptional(),
})

export type ImageImportContentResponse = z.infer<typeof ImageImportContentResponseSchema>

export const ImageImportOperationSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    status: z
      .enum(['pending', 'queued', 'processing', 'complete', 'failed', 'expired'])
      .exactOptional(),
    uuid: z.string().exactOptional(),
  })
  .meta({
    description:
      'An import record, creating a unique identifier for referencing the operation as well as its state',
  })

export type ImageImportOperation = z.infer<typeof ImageImportOperationSchema>

export const ImageImportsSchema = z.array(ImageImportOperationSchema)

export type ImageImports = z.infer<typeof ImageImportsSchema>

export const ImportPackageRelationshipSchema = z.looseObject({
  child: z.string(),
  metadata: z.any().exactOptional(),
  parent: z.string(),
  type: z.string(),
})

export type ImportPackageRelationship = z.infer<typeof ImportPackageRelationshipSchema>

export const ImportPackageLocationSchema = z.looseObject({
  layerID: z.string().exactOptional(),
  path: z.string(),
})

export type ImportPackageLocation = z.infer<typeof ImportPackageLocationSchema>

export const ImportPackageSchema = z.looseObject({
  cpes: z.array(z.string()),
  foundBy: z.string().exactOptional(),
  id: z.string().exactOptional(),
  language: z.string(),
  licenses: z.array(z.string()),
  locations: z.array(ImportPackageLocationSchema),
  metadata: z.object({}).exactOptional(),
  metadataType: z.string(),
  name: z.string(),
  purl: z.string().exactOptional(),
  type: z.string(),
  version: z.string(),
})

export type ImportPackage = z.infer<typeof ImportPackageSchema>

export const ImportDescriptorSchema = z.looseObject({ name: z.string(), version: z.string() })

export type ImportDescriptor = z.infer<typeof ImportDescriptorSchema>

export const ImportDistributionSchema = z.looseObject({
  idLike: z.string(),
  name: z.string(),
  version: z.string(),
})

export type ImportDistribution = z.infer<typeof ImportDistributionSchema>

export const ImportSchemaSchema = z.looseObject({ url: z.string(), version: z.string() })

export type ImportSchema = z.infer<typeof ImportSchemaSchema>

export const ImportSourceSchema = z.looseObject({ target: z.any(), type: z.string() })

export type ImportSource = z.infer<typeof ImportSourceSchema>

export const ImagePackageManifestSchema = z.looseObject({
  artifactRelationships: z.array(ImportPackageRelationshipSchema).exactOptional(),
  artifacts: z.array(ImportPackageSchema),
  descriptor: ImportDescriptorSchema.exactOptional(),
  distro: ImportDistributionSchema,
  schema: ImportSchemaSchema.exactOptional(),
  source: ImportSourceSchema,
})

export type ImagePackageManifest = z.infer<typeof ImagePackageManifestSchema>

export const ImageRefSchema = z
  .object({ type: z.enum(['tag', 'digest', 'id']), value: z.string() })
  .meta({ description: 'A reference to an image' })

export type ImageRef = z.infer<typeof ImageRefSchema>

export const ImageReferenceSchema = z
  .object({
    analyzed_at: z
      .string()
      .meta({
        description:
          "Timestamp, in rfc3339 format, indicating when the image state became 'analyzed' in Anchore Engine.",
      })
      .exactOptional(),
    digest: z.string().meta({ description: 'The image digest' }).exactOptional(),
    id: z.string().meta({ description: 'The image id if available' }).exactOptional(),
    tag_history: z.array(TagEntrySchema).exactOptional(),
  })
  .meta({
    description:
      'A summary of an image identity, including digest, id (if available), and any tags known to have ever been mapped to the digest',
  })

export type ImageReference = z.infer<typeof ImageReferenceSchema>

export const ImageSelectionRuleSchema = z.object({
  id: z.string().exactOptional(),
  image: ImageRefSchema,
  name: z.string(),
  registry: z.string(),
  repository: z.string(),
})

export type ImageSelectionRule = z.infer<typeof ImageSelectionRuleSchema>

export const PackageReferenceSchema = z
  .object({
    name: z.string().meta({ description: 'Package name' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)' })
      .exactOptional(),
    version: z
      .string()
      .nullable()
      .meta({ description: 'A version for the package. If null, then references all versions' })
      .exactOptional(),
    will_not_fix: z
      .boolean()
      .meta({ description: 'Whether a vendor will or will not fix a vulnerabitlity' })
      .exactOptional(),
  })
  .meta({
    description:
      'A record of a software item which is vulnerable or carries a fix for a vulnerability',
  })

export type PackageReference = z.infer<typeof PackageReferenceSchema>

export const ImageWithPackagesSchema = z
  .object({
    image: ImageReferenceSchema.exactOptional(),
    packages: z.array(PackageReferenceSchema).exactOptional(),
  })
  .meta({ description: 'An image record that contains packages' })

export type ImageWithPackages = z.infer<typeof ImageWithPackagesSchema>

export const ImportContentDigestListSchema = z.array(
  z.string().meta({ description: 'String digest of an uploaded content' }),
)

export type ImportContentDigestList = z.infer<typeof ImportContentDigestListSchema>

export const LocalAnalysisSourceSchema = z.object({ digest: z.string().exactOptional() })

export type LocalAnalysisSource = z.infer<typeof LocalAnalysisSourceSchema>

export const MappingRuleSchema = z.object({
  id: z.string().exactOptional(),
  image: ImageRefSchema,
  name: z.string(),
  policy_id: z
    .string()
    .meta({
      description:
        'Optional single policy to evalute, if set will override any value in policy_ids, for backwards compatibility. Generally, policy_ids should be used even with a array of length 1.',
    })
    .exactOptional(),
  policy_ids: z
    .array(z.string().meta({ description: 'PolicyId to evaluate' }))
    .meta({ description: 'List of policyIds to evaluate in order, to completion' })
    .exactOptional(),
  registry: z.string(),
  repository: z.string(),
  whitelist_ids: z.array(z.string()).exactOptional(),
})

export type MappingRule = z.infer<typeof MappingRuleSchema>

export const MetadataResponseSchema = z
  .object({
    imageDigest: z.string().exactOptional(),
    metadata: z.any().exactOptional(),
    metadata_type: z.string().exactOptional(),
  })
  .meta({ description: 'Generic wrapper for metadata listings from images' })

export type MetadataResponse = z.infer<typeof MetadataResponseSchema>

export const NativeSbomSchema = z.object({})

export type NativeSbom = z.infer<typeof NativeSbomSchema>

export const NvdDataObjectSchema = z.object({
  cvss_v2: CVSSV2ScoresSchema.exactOptional(),
  cvss_v3: CVSSV3ScoresSchema.exactOptional(),
  id: z.string().meta({ description: 'NVD Vulnerability ID' }).exactOptional(),
})

export type NvdDataObject = z.infer<typeof NvdDataObjectSchema>

export const NvdDataListSchema = z
  .array(NvdDataObjectSchema)
  .meta({ description: 'List of Nvd Data objects' })

export type NvdDataList = z.infer<typeof NvdDataListSchema>

export const PaginationPropertiesSchema = z
  .object({
    next_page: z
      .string()
      .meta({
        description: 'True if additional pages exist (page + 1) or False if this is the last page',
      })
      .exactOptional(),
    page: z
      .string()
      .meta({
        description:
          'The page number returned (should match the requested page query string param)',
      })
      .exactOptional(),
    returned_count: z
      .int()
      .meta({ description: 'The number of items sent in this response' })
      .exactOptional(),
  })
  .meta({
    description:
      'Properties for common pagination handling to be included in any wrapping object that needs pagination elements',
  })

export type PaginationProperties = z.infer<typeof PaginationPropertiesSchema>

export const PaginatedImageListSchema = z
  .intersection(
    PaginationPropertiesSchema,
    z.object({ images: z.array(ImageWithPackagesSchema).exactOptional() }),
  )
  .meta({ description: 'Pagination wrapped list of images that match some filter' })

export type PaginatedImageList = z.infer<typeof PaginatedImageListSchema>

export const VulnerabilityReferenceSchema = z
  .object({
    source: z.string().meta({ description: 'The reference source' }).exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    url: z.string().meta({ description: 'The reference url' }).exactOptional(),
  })
  .meta({ description: 'An external link/reference' })

export type VulnerabilityReference = z.infer<typeof VulnerabilityReferenceSchema>

export const VendorDataObjectSchema = z.object({
  cvss_v2: CVSSV2ScoresSchema.exactOptional(),
  cvss_v3: CVSSV3ScoresSchema.exactOptional(),
  id: z.string().meta({ description: 'Vendor Vulnerability ID' }).exactOptional(),
})

export type VendorDataObject = z.infer<typeof VendorDataObjectSchema>

export const VendorDataListSchema = z
  .array(VendorDataObjectSchema)
  .meta({ description: 'List of Vendor Data objects' })

export type VendorDataList = z.infer<typeof VendorDataListSchema>

export const StandaloneVulnerabilitySchema = z
  .object({
    affected_packages: z
      .array(PackageReferenceSchema)
      .meta({
        description:
          'The array of packages (typically packages) that are vulnerable-to or provide fixes-for this vulnerability',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the vulnerability if available' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Vulnerability identifier. May be CVE-X, RHSA-X, etc. Not necessarily unique across namespaces',
      })
      .exactOptional(),
    link: z
      .string()
      .meta({
        description:
          'URL for the upstream CVE record in the reporting source (e.g. ubuntu security tracker)',
      })
      .exactOptional(),
    namespace: z
      .string()
      .meta({
        description:
          'The namespace for the vulnerability record to avoid conflicts for the same id in different distros or sources (e.g. deb vs ubuntu for same CVE)',
      })
      .exactOptional(),
    nvd_data: NvdDataListSchema.exactOptional(),
    references: z
      .array(VulnerabilityReferenceSchema)
      .meta({ description: 'List of references including' })
      .exactOptional(),
    severity: z
      .enum(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical'])
      .meta({ description: 'Severity label specific to the namepsace' })
      .exactOptional(),
    vendor_data: VendorDataListSchema.exactOptional(),
  })
  .meta({
    description:
      'A single vulnerability record in a single namespace, the unique key is the combination of the id and namespace',
  })

export type StandaloneVulnerability = z.infer<typeof StandaloneVulnerabilitySchema>

export const PaginatedVulnerabilityListSchema = z
  .intersection(
    PaginationPropertiesSchema,
    z.object({
      vulnerabilities: z
        .array(StandaloneVulnerabilitySchema)
        .meta({
          description:
            'The listing of matching vulnerabilities for the query subject to pagination',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'A paginated listing of vulnerability records sorted by ID in descending order',
  })

export type PaginatedVulnerabilityList = z.infer<typeof PaginatedVulnerabilityListSchema>

export const VulnerablePackageReferenceSchema = z
  .object({
    name: z.string().meta({ description: 'Package name' }).exactOptional(),
    namespace: z
      .string()
      .meta({ description: 'Vulnerability namespace of affected package' })
      .exactOptional(),
    severity: z
      .string()
      .meta({ description: 'Severity of vulnerability affecting package' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)' })
      .exactOptional(),
    version: z
      .string()
      .nullable()
      .meta({ description: 'A version for the package. If null, then references all versions' })
      .exactOptional(),
  })
  .meta({
    description:
      'A record of a software item which is vulnerable or carries a fix for a vulnerability',
  })

export type VulnerablePackageReference = z.infer<typeof VulnerablePackageReferenceSchema>

export const VulnerableImageSchema = z
  .object({
    affected_packages: z.array(VulnerablePackageReferenceSchema).exactOptional(),
    image: ImageReferenceSchema.exactOptional(),
  })
  .meta({
    description:
      'A record of an image vulnerable to some known vulnerability. Includes vulnerable package information',
  })

export type VulnerableImage = z.infer<typeof VulnerableImageSchema>

export const PaginatedVulnerableImageListSchema = z
  .intersection(
    PaginationPropertiesSchema,
    z.object({ images: z.array(VulnerableImageSchema).exactOptional() }),
  )
  .meta({
    description: 'Pagination wrapped list of images with vulnerabilties that match some filter',
  })

export type PaginatedVulnerableImageList = z.infer<typeof PaginatedVulnerableImageListSchema>

export const PolicyRuleSchema = z
  .object({
    action: z.enum(['GO', 'STOP', 'WARN']),
    gate: z.string(),
    id: z.string().exactOptional(),
    params: z.array(z.object({ name: z.string(), value: z.string() })).exactOptional(),
    trigger: z.string(),
  })
  .meta({
    description:
      'A rule that defines and decision value if the match is found true for a given image.',
  })

export type PolicyRule = z.infer<typeof PolicyRuleSchema>

export const PolicySchema = z.object({
  comment: z.string().exactOptional(),
  id: z.string(),
  name: z.string().exactOptional(),
  rules: z.array(PolicyRuleSchema).exactOptional(),
  version: z.string(),
})

export type Policy = z.infer<typeof PolicySchema>

export const WhitelistItemSchema = z
  .object({
    expires_on: z.iso
      .datetime({ offset: true })
      .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:\:\d+)?[A-Z]?$/)
      .exactOptional(),
    gate: z.string(),
    id: z.string().exactOptional(),
    trigger_id: z.string(),
  })
  .meta({
    description:
      'Identifies a specific gate and trigger match from a policy against an image and indicates it should be ignored in final policy decisions',
  })

export type WhitelistItem = z.infer<typeof WhitelistItemSchema>

export const WhitelistSchema = z
  .object({
    comment: z.string().exactOptional(),
    id: z.string(),
    items: z.array(WhitelistItemSchema).exactOptional(),
    name: z.string().exactOptional(),
    version: z.string(),
  })
  .meta({ description: 'A collection of whitelist items to match a policy evaluation against.' })

export type Whitelist = z.infer<typeof WhitelistSchema>

export const PolicyBundleSchema = z
  .object({
    blacklisted_images: z
      .array(ImageSelectionRuleSchema)
      .meta({
        description:
          'List of mapping rules that define which images should always result in a STOP/FAIL policy result regardless of policy content or presence in whitelisted_images',
      })
      .exactOptional(),
    comment: z
      .string()
      .meta({ description: 'Description of the bundle, human readable' })
      .exactOptional(),
    id: z.string().meta({ description: 'Id of the bundle' }),
    mappings: z
      .array(MappingRuleSchema)
      .meta({
        description:
          'Mapping rules for defining which policy and whitelist(s) to apply to an image based on a match of the image tag or id. Evaluated in order.',
      }),
    name: z.string().meta({ description: 'Human readable name for the bundle' }).exactOptional(),
    policies: z
      .array(PolicySchema)
      .meta({
        description:
          'Policies which define the go/stop/warn status of an image using rule matches on image properties',
      }),
    version: z.string().meta({ description: 'Version id for this bundle format' }),
    whitelisted_images: z
      .array(ImageSelectionRuleSchema)
      .meta({
        description:
          'List of mapping rules that define which images should always be passed (unless also on the blacklist), regardless of policy result.',
      })
      .exactOptional(),
    whitelists: z
      .array(WhitelistSchema)
      .meta({
        description:
          'Whitelists which define which policy matches to disregard explicitly in the final policy decision',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A bundle containing a set of policies, whitelists, and rules for mapping them to specific images',
  })

export type PolicyBundle = z.infer<typeof PolicyBundleSchema>

export const PolicyBundleRecordSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'True if the bundle is currently defined to be used automatically' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    last_updated: z.iso.datetime({ offset: true }).exactOptional(),
    policyId: z.string().meta({ description: "The bundle's identifier" }).exactOptional(),
    policy_source: z
      .string()
      .meta({ description: 'Source location of where the policy bundle originated' })
      .exactOptional(),
    policybundle: PolicyBundleSchema.exactOptional(),
    userId: z
      .string()
      .meta({ description: 'UserId of the user that owns the bundle' })
      .exactOptional(),
  })
  .meta({ description: 'A policy bundle plus some metadata' })

export type PolicyBundleRecord = z.infer<typeof PolicyBundleRecordSchema>

export const PolicyBundleListSchema = z
  .array(PolicyBundleRecordSchema)
  .meta({ description: 'List of PolicyBundleRecord objects' })

export type PolicyBundleList = z.infer<typeof PolicyBundleListSchema>

export const PolicyEvalNotificationPayloadSchema = z.intersection(
  GenericNotificationPayloadSchema,
  z.object({
    annotations: z
      .object({})
      .nullable()
      .meta({ description: 'List of Corresponding Image Annotations' })
      .exactOptional(),
    curr_eval: z
      .object({})
      .meta({ description: 'The Current Policy Evaluation result' })
      .exactOptional(),
    last_eval: z
      .object({})
      .meta({ description: 'The Previous Policy Evaluation result' })
      .exactOptional(),
  }),
)

export type PolicyEvalNotificationPayload = z.infer<typeof PolicyEvalNotificationPayloadSchema>

export const PolicyEvalNotificationDataSchema = z.intersection(
  BaseNotificationDataSchema,
  z.object({ notification_payload: PolicyEvalNotificationPayloadSchema.exactOptional() }),
)

export type PolicyEvalNotificationData = z.infer<typeof PolicyEvalNotificationDataSchema>

export const PolicyEvalNotificationSchema = z.intersection(
  NotificationBaseSchema,
  z
    .object({ data: PolicyEvalNotificationDataSchema.exactOptional() })
    .meta({ description: 'The Notification Object definition for Policy Eval Notifications' }),
)

export type PolicyEvalNotification = z.infer<typeof PolicyEvalNotificationSchema>

export const PolicyEvaluationSchema = z
  .object({})
  .meta({ description: 'Evaluation response object' })

export type PolicyEvaluation = z.infer<typeof PolicyEvaluationSchema>

export const PolicyEvaluationListSchema = z
  .array(PolicyEvaluationSchema)
  .meta({ description: 'Evaluation response object' })

export type PolicyEvaluationList = z.infer<typeof PolicyEvaluationListSchema>

export const RegistryConfigurationSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    last_upated: z.iso.datetime({ offset: true }).exactOptional(),
    registry: z
      .string()
      .meta({
        description:
          'hostname:port string for accessing the registry, as would be used in a docker pull operation',
      })
      .exactOptional(),
    registry_name: z
      .string()
      .meta({ description: 'human readable name associated with registry record' })
      .exactOptional(),
    registry_type: z.string().meta({ description: 'Type of registry' }).exactOptional(),
    registry_user: z
      .string()
      .meta({ description: 'Username portion of credential to use for this registry' })
      .exactOptional(),
    registry_verify: z
      .boolean()
      .meta({ description: 'Use TLS/SSL verification for the registry URL' })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'Engine user that owns this registry entry' })
      .exactOptional(),
  })
  .meta({
    description:
      'A registry entry describing the endpoint and credentials for a registry to pull images from',
  })

export type RegistryConfiguration = z.infer<typeof RegistryConfigurationSchema>

export const RegistryConfigurationListSchema = z
  .array(RegistryConfigurationSchema)
  .meta({ description: 'List of registry configurations' })

export type RegistryConfigurationList = z.infer<typeof RegistryConfigurationListSchema>

export const RegistryConfigurationRequestSchema = z
  .object({
    registry: z
      .string()
      .meta({
        description:
          'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
      })
      .exactOptional(),
    registry_name: z
      .string()
      .meta({ description: 'human readable name associated with registry record' })
      .exactOptional(),
    registry_pass: z
      .string()
      .meta({ description: 'Password portion of credential to use for this registry' })
      .exactOptional(),
    registry_type: z.string().meta({ description: 'Type of registry' }).exactOptional(),
    registry_user: z
      .string()
      .meta({ description: 'Username portion of credential to use for this registry' })
      .exactOptional(),
    registry_verify: z
      .boolean()
      .meta({ description: 'Use TLS/SSL verification for the registry URL' })
      .exactOptional(),
  })
  .meta({ description: 'A registry record describing the endpoint and credentials for a registry' })

export type RegistryConfigurationRequest = z.infer<typeof RegistryConfigurationRequestSchema>

export const RepositoryTagListSchema = z
  .array(z.string())
  .meta({ description: 'List of discovered tags in a repository' })

export type RepositoryTagList = z.infer<typeof RepositoryTagListSchema>

export const RetrievedFileSchema = z
  .object({ b64_content: z.string().exactOptional(), path: z.string().exactOptional() })
  .meta({ description: 'The retrieved file entry including content (b64 encoded)' })

export type RetrievedFile = z.infer<typeof RetrievedFileSchema>

export const RetrievedFileListSchema = z
  .array(RetrievedFileSchema)
  .meta({ description: 'Simple array of RetrievedFileMetadata objects' })

export type RetrievedFileList = z.infer<typeof RetrievedFileListSchema>

export const SecretSearchResultSchema = z
  .object({
    matches: z.array(RegexContentMatchSchema).exactOptional(),
    path: z.string().exactOptional(),
  })
  .meta({ description: 'The retrieved file entry including content (b64 encoded)' })

export type SecretSearchResult = z.infer<typeof SecretSearchResultSchema>

export const SecretSearchListSchema = z
  .array(SecretSearchResultSchema)
  .meta({ description: 'Simple array of RetrievedFileMetadata objects' })

export type SecretSearchList = z.infer<typeof SecretSearchListSchema>

export const StatusResponseSchema = z
  .object({
    available: z.boolean().exactOptional(),
    busy: z.boolean().exactOptional(),
    db_version: z.string().exactOptional(),
    detail: z.object({}).exactOptional(),
    message: z.string().exactOptional(),
    up: z.boolean().exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ description: 'System status response' })

export type StatusResponse = z.infer<typeof StatusResponseSchema>

export const ServiceSchema = z
  .object({
    base_url: z
      .string()
      .meta({ description: 'The url to reach the service, including port as needed' })
      .exactOptional(),
    hostid: z
      .string()
      .meta({ description: 'The unique id of the host on which the service is executing' })
      .exactOptional(),
    service_detail: StatusResponseSchema.exactOptional(),
    servicename: z.string().meta({ description: 'Registered service name' }).exactOptional(),
    status: z.boolean().exactOptional(),
    status_message: z
      .string()
      .meta({
        description:
          "A state indicating the condition of the service. Normal operation is 'registered'",
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The version of the service as reported by the service implementation on registration',
      })
      .exactOptional(),
  })
  .meta({ description: 'A service status record' })

export type Service = z.infer<typeof ServiceSchema>

export const ServiceListSchema = z
  .array(ServiceSchema)
  .meta({ description: 'A list of service objects' })

export type ServiceList = z.infer<typeof ServiceListSchema>

export const ServiceVersionSchema = z
  .object({
    api: z
      .object({
        version: z.string().meta({ description: 'Semantic version of the api' }).exactOptional(),
      })
      .meta({ description: 'Api Version string' })
      .exactOptional(),
    db: z
      .object({
        schema_version: z
          .string()
          .meta({ description: 'Semantic version of the db schema' })
          .exactOptional(),
      })
      .exactOptional(),
    service: z
      .object({
        version: z
          .string()
          .meta({ description: 'Semantic Version string of the service implementation' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Version information for a service' })

export type ServiceVersion = z.infer<typeof ServiceVersionSchema>

export const SubscriptionSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'Is the subscription currently active' })
      .exactOptional(),
    subscription_id: z
      .string()
      .meta({ description: 'the unique id for this subscription record' })
      .exactOptional(),
    subscription_key: z
      .string()
      .meta({
        description:
          'The key value that the subscription references. E.g. a tag value or a repo name.',
      })
      .exactOptional(),
    subscription_type: z
      .string()
      .meta({ description: 'The type of the subscription' })
      .exactOptional(),
    subscription_value: z
      .string()
      .nullable()
      .meta({ description: 'The value of the subscription target' })
      .exactOptional(),
    userId: z.string().meta({ description: 'The userId of the subscribed user' }).exactOptional(),
  })
  .meta({ description: 'Subscription entry' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionListSchema = z
  .array(SubscriptionSchema)
  .meta({ description: 'List of subscriptions' })

export type SubscriptionList = z.infer<typeof SubscriptionListSchema>

export const SubscriptionRequestSchema = z
  .object({
    subscription_key: z.string().exactOptional(),
    subscription_type: z.string().exactOptional(),
    subscription_value: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'A subscription entry to add to the system' })

export type SubscriptionRequest = z.infer<typeof SubscriptionRequestSchema>

export const SubscriptionUpdateSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'Toggle the subscription processing on or off' })
      .exactOptional(),
    subscription_value: z
      .string()
      .nullable()
      .meta({ description: 'The new subscription value, e.g. the new tag to be subscribed to' })
      .exactOptional(),
  })
  .meta({ description: 'A modification to a subscription entry to change its status or value' })

export type SubscriptionUpdate = z.infer<typeof SubscriptionUpdateSchema>

export const SystemStatusResponseSchema = z
  .object({ service_states: ServiceListSchema.exactOptional() })
  .meta({ description: 'System status response' })

export type SystemStatusResponse = z.infer<typeof SystemStatusResponseSchema>

export const TagUpdateNotificationPayloadSchema = z.intersection(
  GenericNotificationPayloadSchema,
  z.object({
    annotations: z
      .object({})
      .nullable()
      .meta({ description: 'List of Corresponding Image Annotations' })
      .exactOptional(),
    curr_eval: z
      .array(z.any())
      .meta({ description: 'A list containing the current image digest' })
      .exactOptional(),
    last_eval: z
      .array(z.any())
      .meta({ description: 'A list containing the previous image digests' })
      .exactOptional(),
  }),
)

export type TagUpdateNotificationPayload = z.infer<typeof TagUpdateNotificationPayloadSchema>

export const TagUpdateNotificationDataSchema = z.intersection(
  BaseNotificationDataSchema,
  z.object({ notification_payload: TagUpdateNotificationPayloadSchema.exactOptional() }),
)

export type TagUpdateNotificationData = z.infer<typeof TagUpdateNotificationDataSchema>

export const TagUpdateNotificationSchema = z.intersection(
  NotificationBaseSchema,
  z
    .object({ data: TagUpdateNotificationDataSchema.exactOptional() })
    .meta({ description: 'The Notification Object definition for Tag Update Notifications' }),
)

export type TagUpdateNotification = z.infer<typeof TagUpdateNotificationSchema>

export const TokenResponseSchema = z.object({
  token: z.string().meta({ description: 'The token content' }),
})

export type TokenResponse = z.infer<typeof TokenResponseSchema>

export const UserSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestampt the user record was created' })
      .exactOptional(),
    last_updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of the last update to this record' })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'If the user is external, this is the source that the user was initialized from. All other user types have this set to null',
      })
      .exactOptional(),
    type: z
      .enum(['native', 'internal', 'external'])
      .meta({ description: "The user's type" })
      .exactOptional(),
    username: z.string().meta({ description: 'The username to authenticate with' }),
  })
  .meta({
    description:
      'A username for authenticating with one or more types of credentials. User type defines the expected credentials allowed for the user. Native users have passwords, External users have no credential internally. Internal users are service/system users for inter-service communication.',
  })

export type User = z.infer<typeof UserSchema>

export const UserCreationRequestSchema = z
  .object({
    password: z
      .string()
      .regex(/.{6,128}$/)
      .meta({
        description: 'The initial password for the user, must be at least 6 characters, up to 128',
      }),
    username: z
      .string()
      .regex(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)
      .meta({ description: 'The username to create' }),
  })
  .meta({
    description:
      'A payload for creating a new user, includes the username and password in a single request',
  })

export type UserCreationRequest = z.infer<typeof UserCreationRequestSchema>

export const UserListSchema = z.array(UserSchema)

export type UserList = z.infer<typeof UserListSchema>

export const VulnDiffResultSchema = z
  .object({
    added: z.array(z.any()).exactOptional(),
    removed: z.array(z.any()).exactOptional(),
    updated: z.array(z.any()).exactOptional(),
  })
  .meta({ description: 'The results of the comparing two vulnerability records during an update' })

export type VulnDiffResult = z.infer<typeof VulnDiffResultSchema>

export const VulnUpdateNotificationPayloadSchema = z.intersection(
  GenericNotificationPayloadSchema,
  z.object({
    annotations: z
      .object({})
      .nullable()
      .meta({ description: 'List of Corresponding Image Annotations' })
      .exactOptional(),
    diff_vulnerability_result: VulnDiffResultSchema.exactOptional(),
    imageDigest: z.string().exactOptional(),
  }),
)

export type VulnUpdateNotificationPayload = z.infer<typeof VulnUpdateNotificationPayloadSchema>

export const VulnUpdateNotificationDataSchema = z.intersection(
  BaseNotificationDataSchema,
  z.object({ notification_payload: VulnUpdateNotificationPayloadSchema.exactOptional() }),
)

export type VulnUpdateNotificationData = z.infer<typeof VulnUpdateNotificationDataSchema>

export const VulnUpdateNotificationSchema = z.intersection(
  NotificationBaseSchema,
  z
    .object({ data: VulnUpdateNotificationDataSchema.exactOptional() })
    .meta({ description: 'The Notification Object definition for Tag Update Notifications' }),
)

export type VulnUpdateNotification = z.infer<typeof VulnUpdateNotificationSchema>

export const VulnerabilitySchema = z.object({
  feed: z
    .string()
    .meta({ description: 'The name of the feed where vulnerability match was made' })
    .exactOptional(),
  feed_group: z
    .string()
    .meta({ description: 'The name of the feed group where vulnerability match was made' })
    .exactOptional(),
  fix: z
    .string()
    .meta({ description: 'The package containing a fix, if available' })
    .exactOptional(),
  nvd_data: NvdDataListSchema.exactOptional(),
  package: z
    .string()
    .meta({ description: 'The package name and version that are vulnerable in the image' })
    .exactOptional(),
  package_cpe: z
    .string()
    .meta({
      description: 'The CPE string (if applicable) describing the package to vulnerability match',
    })
    .exactOptional(),
  package_name: z
    .string()
    .meta({ description: 'The name of the vulnerable package artifact' })
    .exactOptional(),
  package_path: z
    .string()
    .meta({
      description:
        'The location (if applicable) of the vulnerable package in the container filesystem',
    })
    .exactOptional(),
  package_type: z.string().meta({ description: 'The type of vulnerable package' }).exactOptional(),
  package_version: z
    .string()
    .meta({ description: 'The version of the vulnerable package artifact' })
    .exactOptional(),
  severity: z.string().meta({ description: 'The severity of the vulnerability' }).exactOptional(),
  url: z
    .string()
    .meta({ description: 'The url for more information about the vulnerability' })
    .exactOptional(),
  vendor_data: VendorDataListSchema.exactOptional(),
  vuln: z
    .string()
    .meta({ description: 'The vulnerability identifier, such as CVE-2017-100, or RHSA-2017123' })
    .exactOptional(),
  will_not_fix: z
    .boolean()
    .meta({ description: 'Whether a vendor will fix or not fix the vulnerability' })
    .exactOptional(),
})

export type Vulnerability = z.infer<typeof VulnerabilitySchema>

export const VulnerabilityListSchema = z
  .array(VulnerabilitySchema)
  .meta({ description: 'List of Vulnerability objects' })

export type VulnerabilityList = z.infer<typeof VulnerabilityListSchema>

export const VulnerabilityResponseSchema = z
  .object({
    imageDigest: z.string().exactOptional(),
    vulnerabilities: VulnerabilityListSchema.exactOptional(),
    vulnerability_type: z.string().exactOptional(),
  })
  .meta({ description: 'envelope containing list of vulnerabilities' })

export type VulnerabilityResponse = z.infer<typeof VulnerabilityResponseSchema>

export const AsAccountParameterParamsSchema = z.string()

export const AccessCredentialRequestBody = {
  content: { 'application/json': { schema: AccessCredentialSchema } },
  required: true,
}
export const RegistryConfigurationRequestRequestBody = {
  content: { 'application/json': { schema: RegistryConfigurationRequestSchema } },
  required: true,
}

export const getHandler = defineHandler({ response: z.string() })

export const getAccountHandler = defineHandler({ response: AccountSchema })

export const getAccountsHandler = defineHandler({
  query: z.object({ state: z.enum(['enabled', 'disabled', 'deleting']).exactOptional() }),
  response: AccountListSchema,
})

export const postAccountsHandler = defineHandler({
  json: AccountCreationRequestSchema,
  response: AccountSchema,
})

export const getAccountsAccountnameHandler = defineHandler({
  param: z.object({ accountname: z.string() }),
  response: AccountSchema,
})

export const deleteAccountsAccountnameHandler = defineHandler({
  param: z.object({ accountname: z.string() }),
})

export const putAccountsAccountnameStateHandler = defineHandler({
  param: z.object({ accountname: z.string() }),
  json: AccountStatusSchema,
  response: AccountStatusSchema,
})

export const getAccountsAccountnameUsersHandler = defineHandler({
  param: z.object({ accountname: z.string() }),
  response: z.array(UserSchema).meta({ description: 'List of user credential records' }),
})

export const postAccountsAccountnameUsersHandler = defineHandler({
  param: z.object({ accountname: z.string() }),
  json: UserCreationRequestSchema,
  response: UserSchema,
})

export const getAccountsAccountnameUsersUsernameHandler = defineHandler({
  param: z.object({ accountname: z.string(), username: z.string() }),
  response: UserSchema,
})

export const deleteAccountsAccountnameUsersUsernameHandler = defineHandler({
  param: z.object({ accountname: z.string(), username: z.string() }),
})

export const getAccountsAccountnameUsersUsernameCredentialsHandler = defineHandler({
  param: z.object({ accountname: z.string(), username: z.string() }),
  response: CredentialListSchema,
})

export const postAccountsAccountnameUsersUsernameCredentialsHandler = defineHandler({
  param: z.object({ accountname: z.string(), username: z.string() }),
  json: AccessCredentialSchema,
  response: UserSchema,
})

export const deleteAccountsAccountnameUsersUsernameCredentialsHandler = defineHandler({
  param: z.object({ accountname: z.string(), username: z.string() }),
  query: z.object({ credential_type: z.literal('password') }),
})

export const getArchivesHandler = defineHandler({ response: ArchiveSummarySchema })

export const getArchivesImagesHandler = defineHandler({ response: ArchivedAnalysesSchema })

export const postArchivesImagesHandler = defineHandler({
  json: ImageAnalysisReferencesSchema,
  response: AddAnalysisArchiveResultSchema,
})

export const getArchivesImagesImageDigestHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  response: ArchivedAnalysisSchema,
})

export const deleteArchivesImagesImageDigestHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
})

export const getArchivesRulesHandler = defineHandler({
  query: z.object({ system_global: z.stringbool().exactOptional() }),
  response: AnalysisArchiveRulesSchema,
})

export const postArchivesRulesHandler = defineHandler({
  json: AnalysisArchiveTransitionRuleSchema,
  response: AnalysisArchiveTransitionRuleSchema,
})

export const getArchivesRulesRuleIdHandler = defineHandler({
  param: z.object({ ruleId: z.string() }),
  response: AnalysisArchiveTransitionRuleSchema,
})

export const deleteArchivesRulesRuleIdHandler = defineHandler({
  param: z.object({ ruleId: z.string() }),
})

export const getEventTypesHandler = defineHandler({ response: EventTypesListSchema })

export const getEventsHandler = defineHandler({
  query: z.object({
    source_servicename: z.string().exactOptional(),
    source_hostid: z.string().exactOptional(),
    event_type: z
      .string()
      .regex(/^[a-z0-9-_.*]+$/)
      .exactOptional(),
    resource_type: z.string().exactOptional(),
    resource_id: z.string().exactOptional(),
    level: z.string().exactOptional(),
    since: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: EventsListSchema,
})

export const deleteEventsHandler = defineHandler({
  query: z.object({
    before: z.string().exactOptional(),
    since: z.string().exactOptional(),
    level: z.string().exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: z.array(z.string()),
})

export const getEventsEventIdHandler = defineHandler({
  param: z.object({ eventId: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: EventResponseSchema,
})

export const deleteEventsEventIdHandler = defineHandler({
  param: z.object({ eventId: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
})

export const getHealthHandler = defineHandler({})

export const getImagesHandler = defineHandler({
  query: z.object({
    history: z.stringbool().exactOptional(),
    fulltag: z.string().exactOptional(),
    image_status: z.enum(['all', 'active', 'deleting']).default('active').exactOptional(),
    analysis_status: z
      .enum(['not_analyzed', 'analyzed', 'analyzing', 'analysis_failed'])
      .exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: AnchoreImageListSchema,
})

export const postImagesHandler = defineHandler({
  query: z.object({
    force: z.stringbool().exactOptional(),
    autosubscribe: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  json: ImageAnalysisRequestSchema,
  response: AnchoreImageListSchema,
})

export const deleteImagesHandler = defineHandler({
  query: z.object({
    imageDigests: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    force: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: DeleteImageResponseListSchema,
})

export const getImagesByIdImageIdHandler = defineHandler({
  param: z.object({ imageId: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: AnchoreImageListSchema,
})

export const deleteImagesByIdImageIdHandler = defineHandler({
  param: z.object({ imageId: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: DeleteImageResponseSchema,
})

export const getImagesByIdImageIdCheckHandler = defineHandler({
  param: z.object({ imageId: z.string() }),
  query: z.object({
    policyId: z.string().exactOptional(),
    tag: z.string(),
    detail: z.stringbool().exactOptional(),
    history: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: PolicyEvaluationListSchema,
})

export const getImagesByIdImageIdContentHandler = defineHandler({
  param: z.object({ imageId: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: z.array(z.string()),
})

export const getImagesByIdImageIdContentFilesHandler = defineHandler({
  param: z.object({ imageId: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: ContentFilesResponseSchema,
})

export const getImagesByIdImageIdContentJavaHandler = defineHandler({
  param: z.object({ imageId: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: ContentJAVAPackageResponseSchema,
})

export const getImagesByIdImageIdContentCtypeHandler = defineHandler({
  param: z.object({ imageId: z.string(), ctype: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: ContentPackageResponseSchema,
})

export const getImagesByIdImageIdVulnHandler = defineHandler({
  param: z.object({ imageId: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: z.array(z.enum(['all', 'os', 'non-os'])),
})

export const getImagesByIdImageIdVulnVtypeHandler = defineHandler({
  param: z.object({ imageId: z.string(), vtype: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: VulnerabilityResponseSchema,
})

export const getImagesImageDigestHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: AnchoreImageListSchema,
})

export const deleteImagesImageDigestHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: DeleteImageResponseSchema,
})

export const getImagesImageDigestArtifactsFileContentSearchHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  response: FileContentSearchListSchema,
})

export const getImagesImageDigestArtifactsRetrievedFilesHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  response: RetrievedFileListSchema,
})

export const getImagesImageDigestArtifactsSecretSearchHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  response: SecretSearchListSchema,
})

export const getImagesImageDigestCheckHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  query: z.object({
    policyId: z.string().exactOptional(),
    tag: z.string(),
    detail: z.stringbool().exactOptional(),
    history: z.stringbool().exactOptional(),
    interactive: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: PolicyEvaluationListSchema,
})

export const getImagesImageDigestContentHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: z.array(z.string()),
})

export const getImagesImageDigestContentFilesHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: ContentFilesResponseSchema,
})

export const getImagesImageDigestContentJavaHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: ContentJAVAPackageResponseSchema,
})

export const getImagesImageDigestContentMalwareHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: ContentMalwareResponseSchema,
})

export const getImagesImageDigestContentCtypeHandler = defineHandler({
  param: z.object({ imageDigest: z.string(), ctype: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: ContentPackageResponseSchema,
})

export const getImagesImageDigestMetadataHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: z.array(z.string()),
})

export const getImagesImageDigestMetadataMtypeHandler = defineHandler({
  param: z.object({ imageDigest: z.string(), mtype: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: MetadataResponseSchema,
})

export const getImagesImageDigestSbomsNativeHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
})

export const getImagesImageDigestVulnHandler = defineHandler({
  param: z.object({ imageDigest: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: z.array(z.enum(['all', 'os', 'non-os'])),
})

export const getImagesImageDigestVulnVtypeHandler = defineHandler({
  param: z.object({ imageDigest: z.string(), vtype: z.string() }),
  query: z.object({
    force_refresh: z.stringbool().exactOptional(),
    vendor_only: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: VulnerabilityResponseSchema,
})

export const postImportImagesHandler = defineHandler({
  form: z.object({ archive_file: z.file().meta({ description: 'anchore image tar archive.' }) }),
  response: AnchoreImageListSchema,
})

export const getImportsImagesHandler = defineHandler({ response: ImageImportsSchema })

export const postImportsImagesHandler = defineHandler({ response: ImageImportOperationSchema })

export const getImportsImagesOperationIdHandler = defineHandler({
  param: z.object({ operation_id: z.string() }),
  response: ImageImportOperationSchema,
})

export const deleteImportsImagesOperationIdHandler = defineHandler({
  param: z.object({ operation_id: z.string() }),
  response: ImageImportOperationSchema,
})

export const getImportsImagesOperationIdDockerfileHandler = defineHandler({
  param: z.object({ operation_id: z.string() }),
  response: ImportContentDigestListSchema,
})

export const postImportsImagesOperationIdDockerfileHandler = defineHandler({
  param: z.object({ operation_id: z.string() }),
  response: ImageImportContentResponseSchema,
})

export const getImportsImagesOperationIdImageConfigHandler = defineHandler({
  param: z.object({ operation_id: z.string() }),
  response: ImportContentDigestListSchema,
})

export const postImportsImagesOperationIdImageConfigHandler = defineHandler({
  param: z.object({ operation_id: z.string() }),
  json: z.object({}),
  response: ImageImportContentResponseSchema,
})

export const getImportsImagesOperationIdManifestHandler = defineHandler({
  param: z.object({ operation_id: z.string() }),
  response: ImportContentDigestListSchema,
})

export const postImportsImagesOperationIdManifestHandler = defineHandler({
  param: z.object({ operation_id: z.string() }),
  json: z.object({}),
  response: ImageImportContentResponseSchema,
})

export const getImportsImagesOperationIdPackagesHandler = defineHandler({
  param: z.object({ operation_id: z.string() }),
  response: ImportContentDigestListSchema,
})

export const postImportsImagesOperationIdPackagesHandler = defineHandler({
  param: z.object({ operation_id: z.string() }),
  json: ImagePackageManifestSchema,
  response: ImageImportContentResponseSchema,
})

export const getImportsImagesOperationIdParentManifestHandler = defineHandler({
  param: z.object({ operation_id: z.string() }),
  response: ImportContentDigestListSchema,
})

export const postImportsImagesOperationIdParentManifestHandler = defineHandler({
  param: z.object({ operation_id: z.string() }),
  json: z.object({}),
  response: ImageImportContentResponseSchema,
})

export const postOauthTokenHandler = defineHandler({
  form: z.object({
    client_id: z
      .string()
      .default('anonymous')
      .meta({ description: 'The type of client used for the OAuth token' })
      .exactOptional(),
    grant_type: z
      .string()
      .default('password')
      .meta({ description: 'OAuth Grant type for token' })
      .exactOptional(),
    password: z.string().meta({ description: 'Password for corresponding user' }).exactOptional(),
    username: z.string().meta({ description: 'User to assign OAuth token to' }).exactOptional(),
  }),
  response: TokenResponseSchema,
})

export const getPoliciesHandler = defineHandler({
  query: z.object({ detail: z.stringbool().exactOptional() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: PolicyBundleListSchema,
})

export const postPoliciesHandler = defineHandler({
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  json: PolicyBundleSchema,
  response: PolicyBundleRecordSchema,
})

export const getPoliciesPolicyIdHandler = defineHandler({
  param: z.object({ policyId: z.string() }),
  query: z.object({ detail: z.stringbool().exactOptional() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: PolicyBundleListSchema,
})

export const putPoliciesPolicyIdHandler = defineHandler({
  param: z.object({ policyId: z.string() }),
  query: z.object({ active: z.stringbool().exactOptional() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  json: PolicyBundleRecordSchema,
  response: PolicyBundleListSchema,
})

export const deletePoliciesPolicyIdHandler = defineHandler({
  param: z.object({ policyId: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
})

export const getQueryImagesByPackageHandler = defineHandler({
  query: z.object({
    name: z.string(),
    package_type: z.string().exactOptional(),
    version: z.string().exactOptional(),
    page: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: PaginatedImageListSchema,
})

export const getQueryImagesByVulnerabilityHandler = defineHandler({
  query: z.object({
    vulnerability_id: z.string(),
    namespace: z.string().exactOptional(),
    affected_package: z.string().exactOptional(),
    severity: z
      .enum(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical'])
      .exactOptional(),
    vendor_only: z.stringbool().default(true).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: PaginatedVulnerableImageListSchema,
})

export const getQueryVulnerabilitiesHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    affected_package: z.string().exactOptional(),
    affected_package_version: z.string().exactOptional(),
    page: z.string().default('1').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    namespace: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PaginatedVulnerabilityListSchema,
})

export const getRegistriesHandler = defineHandler({
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: RegistryConfigurationListSchema,
})

export const postRegistriesHandler = defineHandler({
  query: z.object({ validate: z.stringbool().exactOptional() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  json: RegistryConfigurationRequestSchema,
  response: RegistryConfigurationListSchema,
})

export const getRegistriesRegistryHandler = defineHandler({
  param: z.object({ registry: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: RegistryConfigurationListSchema,
})

export const putRegistriesRegistryHandler = defineHandler({
  param: z.object({ registry: z.string() }),
  query: z.object({ validate: z.stringbool().exactOptional() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  json: RegistryConfigurationRequestSchema,
  response: RegistryConfigurationListSchema,
})

export const deleteRegistriesRegistryHandler = defineHandler({
  param: z.object({ registry: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
})

export const postRepositoriesHandler = defineHandler({
  query: z.object({
    repository: z.string(),
    autosubscribe: z.stringbool().exactOptional(),
    dryrun: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: SubscriptionListSchema,
})

export const getStatusHandler = defineHandler({ response: StatusResponseSchema })

export const getSubscriptionsHandler = defineHandler({
  query: z.object({
    subscription_key: z.string().exactOptional(),
    subscription_type: z.string().exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: SubscriptionListSchema,
})

export const postSubscriptionsHandler = defineHandler({
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  json: SubscriptionRequestSchema,
  response: SubscriptionListSchema,
})

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: SubscriptionListSchema,
})

export const putSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  json: SubscriptionUpdateSchema,
  response: SubscriptionListSchema,
})

export const deleteSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
})

export const getSummariesImagetagsHandler = defineHandler({
  query: z.object({
    image_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'active', 'deleting'])),
      )
      .default(['active'])
      .exactOptional(),
  }),
  header: z.object({ 'x-anchore-account': z.string().exactOptional() }),
  response: AnchoreImageTagSummaryListSchema,
})

export const getSystemHandler = defineHandler({ response: SystemStatusResponseSchema })

export const getSystemErrorCodesHandler = defineHandler({
  response: z
    .array(AnchoreErrorCodeSchema)
    .meta({ description: 'List of Error Code Descriptions' }),
})

export const getSystemFeedsHandler = defineHandler({ response: z.array(FeedMetadataSchema) })

export const postSystemFeedsHandler = defineHandler({
  query: z.object({ flush: z.stringbool().exactOptional(), sync: z.stringbool().exactOptional() }),
  response: FeedSyncResultsSchema,
})

export const putSystemFeedsFeedHandler = defineHandler({
  param: z.object({ feed: z.string() }),
  query: z.object({ enabled: z.stringbool() }),
  response: FeedMetadataSchema,
})

export const deleteSystemFeedsFeedHandler = defineHandler({ param: z.object({ feed: z.string() }) })

export const putSystemFeedsFeedGroupHandler = defineHandler({
  param: z.object({ feed: z.string(), group: z.string() }),
  query: z.object({ enabled: z.stringbool() }),
  response: z.array(FeedMetadataSchema),
})

export const deleteSystemFeedsFeedGroupHandler = defineHandler({
  param: z.object({ feed: z.string(), group: z.string() }),
})

export const getSystemPolicySpecHandler = defineHandler({
  response: z.array(GateSpecSchema).meta({ description: 'List of Gate specifications' }),
})

export const getSystemServicesHandler = defineHandler({ response: ServiceListSchema })

export const getSystemServicesServicenameHandler = defineHandler({
  param: z.object({ servicename: z.string() }),
  response: ServiceListSchema,
})

export const getSystemServicesServicenameHostidHandler = defineHandler({
  param: z.object({ servicename: z.string(), hostid: z.string() }),
  response: ServiceListSchema,
})

export const deleteSystemServicesServicenameHostidHandler = defineHandler({
  param: z.object({ servicename: z.string(), hostid: z.string() }),
})

export const postSystemWebhooksWebhookTypeTestHandler = defineHandler({
  param: z.object({ webhook_type: z.string() }),
  query: z.object({
    notification_type: z
      .enum(['tag_update', 'analysis_update', 'vuln_update', 'policy_eval'])
      .default('tag_update')
      .exactOptional(),
  }),
})

export const getUserHandler = defineHandler({ response: UserSchema })

export const getUserCredentialsHandler = defineHandler({ response: CredentialListSchema })

export const postUserCredentialsHandler = defineHandler({
  json: AccessCredentialSchema,
  response: UserSchema,
})

export const getVersionHandler = defineHandler({ response: ServiceVersionSchema })
