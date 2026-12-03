import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AboutSchema = z.object({
  name: z.string().max(128),
  description: z.string().max(2048),
  version: z.string().max(64),
  logo_url: z.string(),
  subtitle: z.string().max(1024),
})

export type About = z.infer<typeof AboutSchema>

export const AcceptInvitationReadSchema = z.object({ organization_slug: z.string() })

export type AcceptInvitationRead = z.infer<typeof AcceptInvitationReadSchema>

export const BasicUserSchema = z.object({
  url: z.url().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  username: z
    .string()
    .regex(/^[\w.@+-]+$/)
    .max(150)
    .meta({
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
  first_name: z.string().max(150).exactOptional(),
  last_name: z.string().max(150).exactOptional(),
})

export type BasicUser = z.infer<typeof BasicUserSchema>

export const AccessTokenReadSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'A free-form name for the token.', readOnly: true })
    .exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  expiry_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Once the token expires, clients cannot use it anymore.', readOnly: true })
    .exactOptional(),
  last_used_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The last use date of the token. This field is NOT updated after each\nuser request. The minimum expected resolution should be 1 day.\n',
      readOnly: true,
    })
    .exactOptional(),
  read_only: z.boolean().meta({ readOnly: true }).exactOptional(),
  owner: BasicUserSchema.exactOptional(),
  value: z
    .string()
    .meta({
      description: 'The raw value of the token. Must be saved by the user, returned only once',
    })
    .exactOptional(),
})

export type AccessTokenRead = z.infer<typeof AccessTokenReadSchema>

export const AccessTokenWriteRequestSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(50)
    .meta({ description: "A free-form name for the token. Doesn't have to be unique" }),
  expiry_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
    })
    .exactOptional(),
  read_only: z.boolean().exactOptional(),
})

export type AccessTokenWriteRequest = z.infer<typeof AccessTokenWriteRequestSchema>

export const AggregationEnumSchema = z
  .enum(['micro', 'mean', 'label'])
  .meta({ description: '* `micro` - micro\n* `mean` - mean\n* `label` - label' })

export type AggregationEnum = z.infer<typeof AggregationEnumSchema>

export const AllWebhookTypeSchema = z
  .enum(['organization', 'project', 'server', 'all'])
  .meta({
    description:
      '* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER\n* `all` - ALL',
  })

export type AllWebhookType = z.infer<typeof AllWebhookTypeSchema>

export const AnnotationConflictTypeSchema = z
  .enum([
    'missing_annotation',
    'extra_annotation',
    'mismatching_label',
    'mismatching_direction',
    'mismatching_attributes',
    'mismatching_groups',
    'covered_annotation',
  ])
  .meta({
    description:
      '* `missing_annotation` - MISSING_ANNOTATION\n* `extra_annotation` - EXTRA_ANNOTATION\n* `mismatching_label` - MISMATCHING_LABEL\n* `mismatching_direction` - MISMATCHING_DIRECTION\n* `mismatching_attributes` - MISMATCHING_ATTRIBUTES\n* `mismatching_groups` - MISMATCHING_GROUPS\n* `covered_annotation` - COVERED_ANNOTATION',
  })

export type AnnotationConflictType = z.infer<typeof AnnotationConflictTypeSchema>

export const AnnotationConflictAnnotationTypeSchema = z
  .enum(['tag', 'shape', 'track'])
  .meta({ description: '* `tag` - TAG\n* `shape` - SHAPE\n* `track` - TRACK' })

export type AnnotationConflictAnnotationType = z.infer<
  typeof AnnotationConflictAnnotationTypeSchema
>

export const ShapeTypeSchema = z
  .enum(['rectangle', 'polygon', 'polyline', 'points', 'ellipse', 'cuboid', 'mask', 'skeleton'])
  .meta({
    description:
      '* `rectangle` - RECTANGLE\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `points` - POINTS\n* `ellipse` - ELLIPSE\n* `cuboid` - CUBOID\n* `mask` - MASK\n* `skeleton` - SKELETON',
  })

export type ShapeType = z.infer<typeof ShapeTypeSchema>

export const NullEnumSchema = z.literal(null)

export type NullEnum = z.infer<typeof NullEnumSchema>

export const AnnotationIdSchema = z.object({
  obj_id: z.int().meta({ readOnly: true }).exactOptional(),
  job_id: z.int().meta({ readOnly: true }).exactOptional(),
  type: AnnotationConflictAnnotationTypeSchema.meta({ readOnly: true }).exactOptional(),
  shape_type: z
    .xor([ShapeTypeSchema, NullEnumSchema])
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
})

export type AnnotationId = z.infer<typeof AnnotationIdSchema>

export const AnnotationConflictSeveritySchema = z
  .literal('error')
  .meta({ description: '* `error` - ERROR' })

export type AnnotationConflictSeverity = z.infer<typeof AnnotationConflictSeveritySchema>

export const AnnotationConflictRequirementSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().meta({ readOnly: true }).exactOptional(),
})

export type AnnotationConflictRequirement = z.infer<typeof AnnotationConflictRequirementSchema>

export const AnnotationConflictSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  frame: z.int().meta({ readOnly: true }).exactOptional(),
  type: AnnotationConflictTypeSchema.meta({ readOnly: true }).exactOptional(),
  annotation_ids: z.array(AnnotationIdSchema),
  report_id: z.int().meta({ readOnly: true }).exactOptional(),
  severity: AnnotationConflictSeveritySchema.meta({ readOnly: true }).exactOptional(),
  attribute_names: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
  requirements: z
    .array(AnnotationConflictRequirementSchema)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type AnnotationConflict = z.infer<typeof AnnotationConflictSchema>

export const AnnotationFileRequestSchema = z.object({ annotation_file: z.file() })

export type AnnotationFileRequest = z.infer<typeof AnnotationFileRequestSchema>

export const AnnotationGuideReadSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  task_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  project_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  markdown: z.string().meta({ readOnly: true }).exactOptional(),
})

export type AnnotationGuideRead = z.infer<typeof AnnotationGuideReadSchema>

export const AnnotationGuideWriteRequestSchema = z.object({
  task_id: z.int().nullable().exactOptional(),
  project_id: z.int().nullable().exactOptional(),
  markdown: z.string().exactOptional(),
})

export type AnnotationGuideWriteRequest = z.infer<typeof AnnotationGuideWriteRequestSchema>

export const AnnotationTypeEnumSchema = z
  .enum([
    'tag',
    'rectangle',
    'skeleton',
    'skeleton_keypoint',
    'points',
    'polyline',
    'mask',
    'polygon',
    'ellipse',
  ])
  .meta({
    description:
      '* `tag` - Tag\n* `rectangle` - Rectangle\n* `skeleton` - Skeleton\n* `skeleton_keypoint` - Skeleton Keypoint\n* `points` - Points\n* `polyline` - Polyline\n* `mask` - Mask\n* `polygon` - Polygon\n* `ellipse` - Ellipse',
  })

export type AnnotationTypeEnum = z.infer<typeof AnnotationTypeEnumSchema>

export const AssetReadSchema = z.object({
  uuid: z.uuid().meta({ readOnly: true }).exactOptional(),
  filename: z.string().max(1024),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  owner: BasicUserSchema.exactOptional(),
  guide_id: z.int().meta({ readOnly: true }).exactOptional(),
})

export type AssetRead = z.infer<typeof AssetReadSchema>

export const AssetWriteRequestSchema = z.object({
  guide_id: z.int(),
  file: z.file().meta({ writeOnly: true }),
})

export type AssetWriteRequest = z.infer<typeof AssetWriteRequestSchema>

export const InputTypeEnumSchema = z
  .enum(['checkbox', 'radio', 'number', 'text', 'select'])
  .meta({
    description:
      '* `checkbox` - CHECKBOX\n* `radio` - RADIO\n* `number` - NUMBER\n* `text` - TEXT\n* `select` - SELECT',
  })

export type InputTypeEnum = z.infer<typeof InputTypeEnumSchema>

export const AttributeSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(64),
  mutable: z.boolean(),
  input_type: InputTypeEnumSchema,
  default_value: z.string().max(128).exactOptional(),
  values: z.array(z.string().max(200)),
})

export type Attribute = z.infer<typeof AttributeSchema>

export const ComparatorEnumSchema = z
  .enum(['exact', 'levenshtein'])
  .meta({ description: '* `exact` - exact\n* `levenshtein` - levenshtein' })

export type ComparatorEnum = z.infer<typeof ComparatorEnumSchema>

export const AttributeComparisonDefaultRuleSchema = z.object({
  enabled: z.boolean().nullable().exactOptional(),
  comparator: z.xor([ComparatorEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  threshold: z.number().min(0).max(1).nullable().exactOptional(),
})

export type AttributeComparisonDefaultRule = z.infer<typeof AttributeComparisonDefaultRuleSchema>

export const AttributeComparisonRuleSchema = z.object({
  spec_id: z.int().meta({ description: 'AttributeSpec id to override.' }),
  enabled: z.boolean(),
  comparator: z.xor([ComparatorEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  threshold: z.number().min(0).max(1).nullable().exactOptional(),
})

export type AttributeComparisonRule = z.infer<typeof AttributeComparisonRuleSchema>

export const AttributeComparisonSchema = z.object({
  default: AttributeComparisonDefaultRuleSchema.nullable().exactOptional(),
  rules: z.array(AttributeComparisonRuleSchema).exactOptional(),
})

export type AttributeComparison = z.infer<typeof AttributeComparisonSchema>

export const AttributeComparisonDefaultRuleRequestSchema = z.object({
  enabled: z.boolean().nullable().exactOptional(),
  comparator: z.xor([ComparatorEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  threshold: z.number().min(0).max(1).nullable().exactOptional(),
})

export type AttributeComparisonDefaultRuleRequest = z.infer<
  typeof AttributeComparisonDefaultRuleRequestSchema
>

export const AttributeComparisonRuleRequestSchema = z.object({
  spec_id: z.int().meta({ description: 'AttributeSpec id to override.' }),
  enabled: z.boolean(),
  comparator: z.xor([ComparatorEnumSchema, NullEnumSchema]).nullable().exactOptional(),
  threshold: z.number().min(0).max(1).nullable().exactOptional(),
})

export type AttributeComparisonRuleRequest = z.infer<typeof AttributeComparisonRuleRequestSchema>

export const AttributeComparisonRequestSchema = z.object({
  default: AttributeComparisonDefaultRuleRequestSchema.nullable().exactOptional(),
  rules: z.array(AttributeComparisonRuleRequestSchema).exactOptional(),
})

export type AttributeComparisonRequest = z.infer<typeof AttributeComparisonRequestSchema>

export const AttributeRequestSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().min(1).max(64),
  mutable: z.boolean(),
  input_type: InputTypeEnumSchema,
  default_value: z.string().max(128).exactOptional(),
  values: z.array(z.string().max(200)),
  deleted: z
    .boolean()
    .meta({
      description: 'Delete the attribute and all related annotation values.',
      writeOnly: true,
    })
    .exactOptional(),
})

export type AttributeRequest = z.infer<typeof AttributeRequestSchema>

export const AttributeValSchema = z.object({ spec_id: z.int(), value: z.string().max(4096) })

export type AttributeVal = z.infer<typeof AttributeValSchema>

export const AttributeValRequestSchema = z.object({ spec_id: z.int(), value: z.string().max(4096) })

export type AttributeValRequest = z.infer<typeof AttributeValRequestSchema>

export const BasicOrganizationSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type BasicOrganization = z.infer<typeof BasicOrganizationSchema>

export const BasicUserRequestSchema = z.object({
  username: z
    .string()
    .regex(/^[\w.@+-]+$/)
    .min(1)
    .max(150)
    .meta({
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
  first_name: z.string().max(150).exactOptional(),
  last_name: z.string().max(150).exactOptional(),
})

export type BasicUserRequest = z.infer<typeof BasicUserRequestSchema>

export const BlankEnumSchema = z.literal('')

export type BlankEnum = z.infer<typeof BlankEnumSchema>

export const ChapterMetadataSchema = z.object({ title: z.string().exactOptional() })

export type ChapterMetadata = z.infer<typeof ChapterMetadataSchema>

export const ChapterSchema = z.object({
  id: z.int(),
  start: z.int(),
  stop: z.int(),
  metadata: ChapterMetadataSchema,
})

export type Chapter = z.infer<typeof ChapterSchema>

export const ChunkTypeSchema = z
  .enum(['video', 'imageset', 'audio_mp3'])
  .meta({ description: '* `video` - VIDEO\n* `imageset` - IMAGESET\n* `audio_mp3` - AUDIO_MP3' })

export type ChunkType = z.infer<typeof ChunkTypeSchema>

export const EventSchema = z.object({
  scope: z.string(),
  obj_name: z.string().nullable().exactOptional(),
  obj_id: z.int().nullable().exactOptional(),
  obj_val: z.string().nullable().exactOptional(),
  source: z.string().nullable().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }),
  count: z.int().nullable().exactOptional(),
  duration: z.int().default(0).exactOptional(),
  project_id: z.int().nullable().exactOptional(),
  task_id: z.int().nullable().exactOptional(),
  job_id: z.int().nullable().exactOptional(),
  user_id: z.int().nullable().exactOptional(),
  user_name: z.string().nullable().exactOptional(),
  user_email: z.string().nullable().exactOptional(),
  org_id: z.int().nullable().exactOptional(),
  org_slug: z.string().nullable().exactOptional(),
  payload: z.string().nullable().exactOptional(),
})

export type Event = z.infer<typeof EventSchema>

export const ClientEventsSchema = z.object({
  events: z.array(EventSchema).default([]).exactOptional(),
  timestamp: z.iso.datetime({ offset: true }),
})

export type ClientEvents = z.infer<typeof ClientEventsSchema>

export const EventRequestSchema = z.object({
  scope: z.string().min(1),
  obj_name: z.string().min(1).nullable().exactOptional(),
  obj_id: z.int().nullable().exactOptional(),
  obj_val: z.string().min(1).nullable().exactOptional(),
  source: z.string().min(1).nullable().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }),
  count: z.int().nullable().exactOptional(),
  duration: z.int().default(0).exactOptional(),
  project_id: z.int().nullable().exactOptional(),
  task_id: z.int().nullable().exactOptional(),
  job_id: z.int().nullable().exactOptional(),
  user_id: z.int().nullable().exactOptional(),
  user_name: z.string().min(1).nullable().exactOptional(),
  user_email: z.string().min(1).nullable().exactOptional(),
  org_id: z.int().nullable().exactOptional(),
  org_slug: z.string().min(1).nullable().exactOptional(),
  payload: z.string().min(1).nullable().exactOptional(),
})

export type EventRequest = z.infer<typeof EventRequestSchema>

export const ClientEventsRequestSchema = z.object({
  events: z.array(EventRequestSchema).default([]).exactOptional(),
  previous_event: EventRequestSchema.nullable().meta({ writeOnly: true }).exactOptional(),
  timestamp: z.iso.datetime({ offset: true }),
})

export type ClientEventsRequest = z.infer<typeof ClientEventsRequestSchema>

export const FileInfoTypeEnumSchema = z
  .enum(['REG', 'DIR'])
  .meta({ description: '* `REG` - REG\n* `DIR` - DIR' })

export type FileInfoTypeEnum = z.infer<typeof FileInfoTypeEnumSchema>

export const FileInfoSchema = z.object({
  name: z.string().max(1024),
  type: FileInfoTypeEnumSchema,
  mime_type: z.string().max(255),
})

export type FileInfo = z.infer<typeof FileInfoSchema>

export const CloudStorageContentSchema = z.object({
  next: z
    .string()
    .nullable()
    .meta({ description: 'This token is used to continue listing files in the bucket.' })
    .exactOptional(),
  content: z.array(FileInfoSchema),
})

export type CloudStorageContent = z.infer<typeof CloudStorageContentSchema>

export const ProviderTypeEnumSchema = z
  .enum(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE'])
  .meta({
    description:
      '* `AWS_S3_BUCKET` - Amazon S3\n* `AZURE_CONTAINER` - Azure Blob Storage\n* `GOOGLE_CLOUD_STORAGE` - Google Cloud Storage',
  })

export type ProviderTypeEnum = z.infer<typeof ProviderTypeEnumSchema>

export const CredentialsTypeEnumSchema = z
  .enum([
    'KEY_SECRET_KEY_PAIR',
    'ACCOUNT_NAME_TOKEN_PAIR',
    'KEY_FILE_PATH',
    'ANONYMOUS_ACCESS',
    'CONNECTION_STRING',
  ])
  .meta({
    description:
      '* `KEY_SECRET_KEY_PAIR` - KEY_SECRET_KEY_PAIR\n* `ACCOUNT_NAME_TOKEN_PAIR` - ACCOUNT_NAME_TOKEN_PAIR\n* `KEY_FILE_PATH` - KEY_FILE_PATH\n* `ANONYMOUS_ACCESS` - ANONYMOUS_ACCESS\n* `CONNECTION_STRING` - CONNECTION_STRING',
  })

export type CredentialsTypeEnum = z.infer<typeof CredentialsTypeEnumSchema>

export const CloudStorageReadSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  owner: BasicUserSchema.nullable().exactOptional(),
  manifests: z.array(z.string().max(1024)).default([]).exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  provider_type: ProviderTypeEnumSchema,
  resource: z.string().max(222),
  display_name: z.string().max(63),
  credentials_type: CredentialsTypeEnumSchema,
  specific_attributes: z.string().max(1024).exactOptional(),
  description: z.string().exactOptional(),
  organization: z.int().nullable().meta({ readOnly: true }).exactOptional(),
})

export type CloudStorageRead = z.infer<typeof CloudStorageReadSchema>

export const CloudStorageWriteRequestSchema = z.object({
  provider_type: ProviderTypeEnumSchema,
  resource: z.string().min(1).max(222),
  display_name: z.string().min(1).max(63),
  owner: BasicUserRequestSchema.exactOptional(),
  credentials_type: CredentialsTypeEnumSchema,
  session_token: z.string().max(440).exactOptional(),
  account_name: z.string().max(24).exactOptional(),
  key: z.string().max(40).exactOptional(),
  secret_key: z.string().max(64).exactOptional(),
  connection_string: z.string().max(1024).exactOptional(),
  key_file: z.file().exactOptional(),
  specific_attributes: z.string().max(1024).exactOptional(),
  description: z.string().exactOptional(),
  manifests: z.array(z.string().min(1).max(1024)).default([]).exactOptional(),
})

export type CloudStorageWriteRequest = z.infer<typeof CloudStorageWriteRequestSchema>

export const CommentReadSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  issue: z.int().meta({ readOnly: true }).exactOptional(),
  owner: BasicUserSchema.nullable().exactOptional(),
  message: z.string().meta({ readOnly: true }).exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type CommentRead = z.infer<typeof CommentReadSchema>

export const CommentWriteRequestSchema = z.object({
  issue: z.int(),
  message: z.string().min(1).exactOptional(),
})

export type CommentWriteRequest = z.infer<typeof CommentWriteRequestSchema>

export const CommentsSummarySchema = z.object({
  count: z.int().default(0).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type CommentsSummary = z.infer<typeof CommentsSummarySchema>

export const ConsensusMergeCreateRequestSchema = z.object({
  task_id: z.int().meta({ writeOnly: true }).exactOptional(),
  job_id: z.int().meta({ writeOnly: true }).exactOptional(),
})

export type ConsensusMergeCreateRequest = z.infer<typeof ConsensusMergeCreateRequestSchema>

export const ConsensusSettingsSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  task_id: z.int().meta({ readOnly: true }).exactOptional(),
  iou_threshold: z
    .number()
    .min(0)
    .max(1)
    .meta({ description: 'Pairwise annotation matching IoU threshold' })
    .exactOptional(),
})

export type ConsensusSettings = z.infer<typeof ConsensusSettingsSchema>

export const CreatedViaEnumSchema = z
  .enum(['registration', 'social', 'sso', 'ldap', 'invitation'])
  .meta({
    description:
      '* `registration` - Registration\n* `social` - Social\n* `sso` - SSO\n* `ldap` - LDAP\n* `invitation` - Invitation',
  })

export type CreatedViaEnum = z.infer<typeof CreatedViaEnumSchema>

export const CvatUsageReasonEnumSchema = z
  .enum(['work_project', 'academic_research', 'teaching_or_coursework', 'personal_project'])
  .meta({
    description:
      '* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
  })

export type CvatUsageReasonEnum = z.infer<typeof CvatUsageReasonEnumSchema>

export const FileMetadataTypeEnumSchema = z.literal('file').meta({ description: '* `file` - file' })

export type FileMetadataTypeEnum = z.infer<typeof FileMetadataTypeEnumSchema>

export const FileMetadataSchema = z.object({
  name: z.string().max(1024),
  type: FileMetadataTypeEnumSchema.default('file').exactOptional(),
})

export type FileMetadata = z.infer<typeof FileMetadataSchema>

export const RelatedImageMetadataTypeEnumSchema = z
  .literal('related_image')
  .meta({ description: '* `related_image` - related_image' })

export type RelatedImageMetadataTypeEnum = z.infer<typeof RelatedImageMetadataTypeEnumSchema>

export const RelatedImageMetadataSchema = z.object({
  name: z.string().max(1024),
  type: RelatedImageMetadataTypeEnumSchema.default('related_image').exactOptional(),
  intrinsic_matrix: z.array(z.array(z.number()).length(3)).length(3).exactOptional(),
  extrinsic_matrix: z.array(z.array(z.number()).length(4)).length(3).exactOptional(),
})

export type RelatedImageMetadata = z.infer<typeof RelatedImageMetadataSchema>

export const RelatedFileMetadataSchema = z.xor([
  z.intersection(FileMetadataSchema, z.object({ type: z.literal('file') })),
  z.intersection(RelatedImageMetadataSchema, z.object({ type: z.literal('related_image') })),
])

export type RelatedFileMetadata = z.infer<typeof RelatedFileMetadataSchema>

export const FrameMetaSchema = z.object({
  width: z.int().exactOptional(),
  height: z.int().exactOptional(),
  name: z.string().max(1024),
  related_files: z.int(),
  related_files_metadata: z
    .array(RelatedFileMetadataSchema)
    .meta({ description: 'It is only included in job "meta" responses.' })
    .exactOptional(),
  has_related_context: z.boolean().meta({ readOnly: true }).exactOptional(),
})

export type FrameMeta = z.infer<typeof FrameMetaSchema>

export const StorageTypeSchema = z
  .enum(['cloud_storage', 'local', 'share'])
  .meta({ description: '* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL\n* `share` - SHARE' })

export type StorageType = z.infer<typeof StorageTypeSchema>

export const DataMetaReadSchema = z.object({
  chapters: z.array(ChapterSchema).nullable().exactOptional(),
  chunks_updated_date: z.iso.datetime({ offset: true }),
  chunk_size: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  size: z
    .int()
    .meta({
      description: 'The number of frames included. Deleted frames do not affect this value.\n',
      readOnly: true,
    })
    .exactOptional(),
  image_quality: z.int().min(0).max(100).exactOptional(),
  start_frame: z.int().meta({ readOnly: true }).exactOptional(),
  stop_frame: z.int().meta({ readOnly: true }).exactOptional(),
  frame_filter: z.string().meta({ readOnly: true }).exactOptional(),
  frames: z.array(FrameMetaSchema).nullable(),
  deleted_frames: z.array(z.int().min(0)),
  included_frames: z
    .array(z.int().min(0))
    .nullable()
    .meta({
      description: 'A list of valid frame ids. The None value means all frames are included.\n',
    })
    .exactOptional(),
  storage: StorageTypeSchema.meta({ readOnly: true }).exactOptional(),
  cloud_storage_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
})

export type DataMetaRead = z.infer<typeof DataMetaReadSchema>

export const StorageMethodSchema = z
  .enum(['cache', 'file_system'])
  .meta({ description: '* `cache` - CACHE\n* `file_system` - FILE_SYSTEM' })

export type StorageMethod = z.infer<typeof StorageMethodSchema>

export const SortingMethodSchema = z
  .enum(['lexicographical', 'natural', 'predefined', 'random'])
  .meta({
    description:
      '* `lexicographical` - LEXICOGRAPHICAL\n* `natural` - NATURAL\n* `predefined` - PREDEFINED\n* `random` - RANDOM',
  })

export type SortingMethod = z.infer<typeof SortingMethodSchema>

export const ValidationModeSchema = z
  .enum(['gt', 'gt_pool'])
  .meta({ description: '* `gt` - GT\n* `gt_pool` - GT_POOL' })

export type ValidationMode = z.infer<typeof ValidationModeSchema>

export const FrameSelectionMethodSchema = z
  .enum(['random_uniform', 'random_per_job', 'manual'])
  .meta({
    description:
      '* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
  })

export type FrameSelectionMethod = z.infer<typeof FrameSelectionMethodSchema>

export const ValidationParamsRequestSchema = z.object({
  mode: ValidationModeSchema,
  frame_selection_method: FrameSelectionMethodSchema.exactOptional(),
  random_seed: z
    .int()
    .min(0)
    .meta({
      description:
        'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
    })
    .exactOptional(),
  frames: z
    .array(z.string().min(1).max(1024))
    .meta({
      description:
        'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
      writeOnly: true,
    })
    .exactOptional(),
  frame_count: z
    .int()
    .min(1)
    .meta({
      description:
        'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
    })
    .exactOptional(),
  frame_share: z
    .number()
    .meta({
      description:
        'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
    })
    .exactOptional(),
  frames_per_job_count: z
    .int()
    .min(1)
    .meta({
      description:
        'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
    })
    .exactOptional(),
  frames_per_job_share: z
    .number()
    .meta({
      description:
        'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
    })
    .exactOptional(),
})

export type ValidationParamsRequest = z.infer<typeof ValidationParamsRequestSchema>

export const DataRequestSchema = z
  .object({
    chunk_size: z
      .int()
      .min(0)
      .max(2147483647)
      .nullable()
      .meta({ description: 'Maximum number of frames per chunk' })
      .exactOptional(),
    image_quality: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'Image quality to use during annotation, required for image and video-based tasks',
      })
      .exactOptional(),
    start_frame: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'First frame index' })
      .exactOptional(),
    stop_frame: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Last frame index' })
      .exactOptional(),
    frame_filter: z
      .string()
      .max(256)
      .meta({ description: "Frame filter. The only supported syntax is: 'step=N'" })
      .exactOptional(),
    client_files: z
      .array(z.file())
      .default([])
      .meta({
        description:
          '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
      })
      .exactOptional(),
    server_files: z
      .array(z.string().min(1).max(1024))
      .default([])
      .meta({
        description:
          '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
      })
      .exactOptional(),
    remote_files: z
      .array(z.string().min(1).max(1024))
      .default([])
      .meta({
        description:
          '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
      })
      .exactOptional(),
    use_zip_chunks: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
      })
      .exactOptional(),
    server_files_exclude: z
      .array(z.string().min(1).max(1024))
      .default([])
      .meta({
        description:
          "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
      })
      .exactOptional(),
    cloud_storage_id: z
      .int()
      .nullable()
      .meta({
        description:
          'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
        writeOnly: true,
      })
      .exactOptional(),
    use_cache: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
      })
      .exactOptional(),
    copy_data: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
      })
      .exactOptional(),
    storage_method: StorageMethodSchema.exactOptional(),
    sorting_method: SortingMethodSchema.exactOptional(),
    filename_pattern: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
      })
      .exactOptional(),
    job_file_mapping: z
      .array(z.array(z.string().min(1).max(1024)))
      .meta({
        description:
          '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
        writeOnly: true,
      })
      .exactOptional(),
    upload_file_order: z
      .array(z.string().min(1).max(1024))
      .meta({
        description:
          'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
        writeOnly: true,
      })
      .exactOptional(),
    validation_params: ValidationParamsRequestSchema.nullable().exactOptional(),
  })
  .meta({
    description:
      'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
  })

export type DataRequest = z.infer<typeof DataRequestSchema>

export const RqIdSchema = z.object({ rq_id: z.string().meta({ description: 'Request id' }) })

export type RqId = z.infer<typeof RqIdSchema>

export const DataResponseSchema = z.xor([RqIdSchema, z.file()])

export type DataResponse = z.infer<typeof DataResponseSchema>

export const DatasetFileRequestSchema = z.object({ dataset_file: z.file() })

export type DatasetFileRequest = z.infer<typeof DatasetFileRequestSchema>

export const DatasetFormatSchema = z.object({
  name: z.string().max(64),
  ext: z.string().max(64),
  version: z.string().max(64),
  enabled: z.boolean(),
  dimension: z.string().max(2),
})

export type DatasetFormat = z.infer<typeof DatasetFormatSchema>

export const DatasetFormatsSchema = z.object({
  importers: z.array(DatasetFormatSchema),
  exporters: z.array(DatasetFormatSchema),
})

export type DatasetFormats = z.infer<typeof DatasetFormatsSchema>

export const EventGroupSchema = z.object({
  display_name: z.string().meta({ readOnly: true }).exactOptional(),
})

export type EventGroup = z.infer<typeof EventGroupSchema>

export const WebhooksEventSchema = z.object({
  key: z.string().meta({ readOnly: true }).exactOptional(),
  group: EventGroupSchema.meta({ readOnly: true }).exactOptional(),
})

export type WebhooksEvent = z.infer<typeof WebhooksEventSchema>

export const EventsSchema = z.object({
  webhook_type: AllWebhookTypeSchema,
  events: z.array(WebhooksEventSchema).meta({ readOnly: true }).exactOptional(),
})

export type Events = z.infer<typeof EventsSchema>

export const EventsEnumSchema = z
  .enum([
    'completed:request[calculate:quality]',
    'completed:request[create:task]',
    'completed:request[export:annotations]',
    'completed:request[export:backup]',
    'completed:request[export:dataset]',
    'completed:request[merge:job]',
    'completed:request[merge:task]',
    'create:comment',
    'create:invitation',
    'create:issue',
    'create:job',
    'create:membership',
    'create:organization',
    'create:project',
    'create:task',
    'create:user',
    'delete:comment',
    'delete:invitation',
    'delete:issue',
    'delete:job',
    'delete:membership',
    'delete:organization',
    'delete:project',
    'delete:task',
    'delete:user',
    'update:comment',
    'update:issue',
    'update:job',
    'update:membership',
    'update:organization',
    'update:project',
    'update:task',
    'update:user',
  ])
  .meta({
    description:
      '* `completed:request[calculate:quality]` - COMPLETED:REQUEST[CALCULATE:QUALITY]\n* `completed:request[create:task]` - COMPLETED:REQUEST[CREATE:TASK]\n* `completed:request[export:annotations]` - COMPLETED:REQUEST[EXPORT:ANNOTATIONS]\n* `completed:request[export:backup]` - COMPLETED:REQUEST[EXPORT:BACKUP]\n* `completed:request[export:dataset]` - COMPLETED:REQUEST[EXPORT:DATASET]\n* `completed:request[merge:job]` - COMPLETED:REQUEST[MERGE:JOB]\n* `completed:request[merge:task]` - COMPLETED:REQUEST[MERGE:TASK]\n* `create:comment` - CREATE:COMMENT\n* `create:invitation` - CREATE:INVITATION\n* `create:issue` - CREATE:ISSUE\n* `create:job` - CREATE:JOB\n* `create:membership` - CREATE:MEMBERSHIP\n* `create:organization` - CREATE:ORGANIZATION\n* `create:project` - CREATE:PROJECT\n* `create:task` - CREATE:TASK\n* `create:user` - CREATE:USER\n* `delete:comment` - DELETE:COMMENT\n* `delete:invitation` - DELETE:INVITATION\n* `delete:issue` - DELETE:ISSUE\n* `delete:job` - DELETE:JOB\n* `delete:membership` - DELETE:MEMBERSHIP\n* `delete:organization` - DELETE:ORGANIZATION\n* `delete:project` - DELETE:PROJECT\n* `delete:task` - DELETE:TASK\n* `delete:user` - DELETE:USER\n* `update:comment` - UPDATE:COMMENT\n* `update:issue` - UPDATE:ISSUE\n* `update:job` - UPDATE:JOB\n* `update:membership` - UPDATE:MEMBERSHIP\n* `update:organization` - UPDATE:ORGANIZATION\n* `update:project` - UPDATE:PROJECT\n* `update:task` - UPDATE:TASK\n* `update:user` - UPDATE:USER',
  })

export type EventsEnum = z.infer<typeof EventsEnumSchema>

export const ExtrapolationEnumSchema = z.literal('clamp').meta({ description: '* `clamp` - clamp' })

export type ExtrapolationEnum = z.infer<typeof ExtrapolationEnumSchema>

export const FunctionCallParamsSchema = z.object({
  id: z.string().nullable().meta({ description: 'The name of the function' }),
  task: z.int().nullable().meta({ description: 'The id of the task' }),
  job: z.int().meta({ description: 'The id of the job' }).exactOptional(),
  threshold: z.number().nullable(),
})

export type FunctionCallParams = z.infer<typeof FunctionCallParamsSchema>

export const FunctionCallSchema = z.object({
  id: z.string().meta({ description: 'Request id' }),
  function: FunctionCallParamsSchema,
  status: z.string().nullable(),
  progress: z.int().nullable().default(0).exactOptional(),
  enqueued: z.iso.datetime({ offset: true }).nullable(),
  started: z.iso.datetime({ offset: true }).nullable(),
  ended: z.iso.datetime({ offset: true }).nullable(),
  exc_info: z.string().nullable().exactOptional(),
})

export type FunctionCall = z.infer<typeof FunctionCallSchema>

export const SublabelMappingEntryRequestSchema = z.object({
  name: z.string().min(1),
  attributes: z.record(z.string(), z.string().min(1).max(64)).exactOptional(),
})

export type SublabelMappingEntryRequest = z.infer<typeof SublabelMappingEntryRequestSchema>

export const LabelMappingEntryRequestSchema = z.object({
  name: z.string().min(1),
  attributes: z.record(z.string(), z.string().min(1)).exactOptional(),
  sublabels: z
    .record(z.string(), SublabelMappingEntryRequestSchema)
    .meta({
      description: 'Label mapping for from the model to the task sublabels within a parent label',
    })
    .exactOptional(),
})

export type LabelMappingEntryRequest = z.infer<typeof LabelMappingEntryRequestSchema>

export const FunctionCallRequestSchema = z.object({
  function: z.string().min(1).meta({ description: 'The name of the function to execute' }),
  task: z.int().meta({ description: 'The id of the task to be annotated' }),
  job: z.int().meta({ description: 'The id of the job to be annotated' }).exactOptional(),
  max_distance: z.int().exactOptional(),
  threshold: z.number().exactOptional(),
  cleanup: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether existing annotations should be removed' })
    .exactOptional(),
  convMaskToPoly: z
    .boolean()
    .meta({ description: 'Deprecated; use conv_mask_to_poly instead', writeOnly: true })
    .exactOptional(),
  conv_mask_to_poly: z
    .boolean()
    .meta({ description: 'Convert mask shapes to polygons' })
    .exactOptional(),
  mapping: z
    .record(z.string(), LabelMappingEntryRequestSchema)
    .meta({ description: 'Label mapping from the model to the task labels' })
    .exactOptional(),
  roi: z
    .array(z.int())
    .length(4)
    .meta({ description: 'Region of interest as [xtl, ytl, xbr, ybr]' })
    .exactOptional(),
})

export type FunctionCallRequest = z.infer<typeof FunctionCallRequestSchema>

export const GroundTruthJobCreateTypeEnumSchema = z
  .literal('ground_truth')
  .meta({ description: '* `ground_truth` - GROUND_TRUTH' })

export type GroundTruthJobCreateTypeEnum = z.infer<typeof GroundTruthJobCreateTypeEnumSchema>

export const GroundTruthJobCreateRequestSchema = z.object({
  assignee: z.int().nullable().exactOptional(),
  type: GroundTruthJobCreateTypeEnumSchema,
  task_id: z.int(),
  frame_selection_method: FrameSelectionMethodSchema.exactOptional(),
  frames: z
    .array(z.int().min(0))
    .meta({
      description:
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
    })
    .exactOptional(),
  frame_count: z
    .int()
    .min(1)
    .meta({
      description:
        'The number of frames included in the GT job.\nApplicable only to the "random_uniform" frame selection method\n',
    })
    .exactOptional(),
  frame_share: z
    .number()
    .meta({
      description:
        'The share of frames included in the GT job.\nApplicable only to the "random_uniform" frame selection method\n',
    })
    .exactOptional(),
  frames_per_job_count: z
    .int()
    .min(1)
    .meta({
      description:
        'The number of frames included in the GT job from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
    })
    .exactOptional(),
  frames_per_job_share: z
    .number()
    .meta({
      description:
        'The share of frames included in the GT job from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
    })
    .exactOptional(),
  random_seed: z
    .int()
    .min(0)
    .meta({
      description:
        'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
    })
    .exactOptional(),
})

export type GroundTruthJobCreateRequest = z.infer<typeof GroundTruthJobCreateRequestSchema>

export const InputEnumSchema = z
  .literal('gt.shape_area')
  .meta({ description: '* `gt.shape_area` - gt.shape_area' })

export type InputEnum = z.infer<typeof InputEnumSchema>

export const RoleEnumSchema = z
  .enum(['worker', 'supervisor', 'maintainer', 'owner'])
  .meta({
    description:
      '* `worker` - Worker\n* `supervisor` - Supervisor\n* `maintainer` - Maintainer\n* `owner` - Owner',
  })

export type RoleEnum = z.infer<typeof RoleEnumSchema>

export const InvitationReadSchema = z.object({
  key: z.string().meta({ readOnly: true }).exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  owner: BasicUserSchema.nullable(),
  role: RoleEnumSchema,
  user: BasicUserSchema,
  organization: z.int(),
  expired: z.boolean().nullable().meta({ readOnly: true }).exactOptional(),
  accepted: z.boolean().meta({ readOnly: true }).exactOptional(),
  organization_info: BasicOrganizationSchema,
})

export type InvitationRead = z.infer<typeof InvitationReadSchema>

export const InvitationWriteRequestSchema = z.object({
  role: RoleEnumSchema,
  email: z.email().min(1),
})

export type InvitationWriteRequest = z.infer<typeof InvitationWriteRequestSchema>

export const IssueReadSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  frame: z.int().meta({ readOnly: true }).exactOptional(),
  position: z.array(z.number()),
  job: z.int().meta({ readOnly: true }).exactOptional(),
  owner: BasicUserSchema.nullable().exactOptional(),
  assignee: BasicUserSchema.nullable().exactOptional(),
  created_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  updated_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  resolved: z.boolean().meta({ readOnly: true }).exactOptional(),
  comments: CommentsSummarySchema,
})

export type IssueRead = z.infer<typeof IssueReadSchema>

export const IssueWriteRequestSchema = z.object({
  frame: z.int().min(0).max(2147483647),
  position: z.array(z.number()),
  job: z.int(),
  assignee: z.int().nullable().exactOptional(),
  message: z.string().min(1),
  resolved: z.boolean().exactOptional(),
})

export type IssueWriteRequest = z.infer<typeof IssueWriteRequestSchema>

export const IssuesSummarySchema = z.object({
  url: z.url().meta({ readOnly: true }).exactOptional(),
  count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type IssuesSummary = z.infer<typeof IssuesSummarySchema>

export const JobStatusSchema = z
  .enum(['annotation', 'validation', 'completed'])
  .meta({
    description:
      '* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `completed` - COMPLETED',
  })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const JobStageSchema = z
  .enum(['annotation', 'validation', 'acceptance'])
  .meta({
    description:
      '* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `acceptance` - ACCEPTANCE',
  })

export type JobStage = z.infer<typeof JobStageSchema>

export const OperationStatusSchema = z
  .enum(['new', 'in progress', 'completed', 'rejected'])
  .meta({
    description:
      '* `new` - NEW\n* `in progress` - IN_PROGRESS\n* `completed` - COMPLETED\n* `rejected` - REJECTED',
  })

export type OperationStatus = z.infer<typeof OperationStatusSchema>

export const LabelsSummarySchema = z.object({
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type LabelsSummary = z.infer<typeof LabelsSummarySchema>

export const JobTypeSchema = z
  .enum(['annotation', 'ground_truth', 'replica'])
  .meta({
    description:
      '* `annotation` - ANNOTATION\n* `ground_truth` - GROUND_TRUTH\n* `replica` - REPLICA',
  })

export type JobType = z.infer<typeof JobTypeSchema>

export const LocationEnumSchema = z
  .enum(['cloud_storage', 'local'])
  .meta({ description: '* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL' })

export type LocationEnum = z.infer<typeof LocationEnumSchema>

export const StorageSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  location: LocationEnumSchema.exactOptional(),
  cloud_storage_id: z.int().nullable().exactOptional(),
})

export type Storage = z.infer<typeof StorageSchema>

export const JobReadSchema = z.object({
  url: z.url().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  task_id: z.int().meta({ readOnly: true }).exactOptional(),
  task_name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  project_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  project_name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  assignee: BasicUserSchema.nullable().meta({ readOnly: true }).exactOptional(),
  guide_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  dimension: z.string().meta({ readOnly: true }).exactOptional(),
  mode: z.string().meta({ readOnly: true }).exactOptional(),
  media_type: z.string().meta({ readOnly: true }).exactOptional(),
  bug_tracker: z.string().max(2000).nullable().meta({ readOnly: true }).exactOptional(),
  status: JobStatusSchema.meta({ readOnly: true }).exactOptional(),
  stage: JobStageSchema.meta({ readOnly: true }).exactOptional(),
  state: OperationStatusSchema.meta({ readOnly: true }).exactOptional(),
  frame_count: z.int().meta({ readOnly: true }).exactOptional(),
  start_frame: z.int().min(-2147483648).max(2147483647).meta({ readOnly: true }).exactOptional(),
  stop_frame: z.int().min(-2147483648).max(2147483647).meta({ readOnly: true }).exactOptional(),
  data_chunk_size: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  data_compressed_chunk_type: ChunkTypeSchema.meta({ readOnly: true }).exactOptional(),
  data_original_chunk_type: ChunkTypeSchema.meta({ readOnly: true }).exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  issues: IssuesSummarySchema,
  labels: LabelsSummarySchema,
  type: JobTypeSchema.meta({ readOnly: true }).exactOptional(),
  organization: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  target_storage: StorageSchema.nullable().exactOptional(),
  source_storage: StorageSchema.nullable().exactOptional(),
  assignee_updated_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  parent_job_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  replicas_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type JobRead = z.infer<typeof JobReadSchema>

export const JobValidationLayoutReadSchema = z.object({
  honeypot_count: z.int().min(0).exactOptional(),
  honeypot_frames: z
    .array(z.int().min(0))
    .meta({ description: 'The list of frame ids for honeypots in the job\n' })
    .exactOptional(),
  honeypot_real_frames: z
    .array(z.int().min(0))
    .meta({ description: 'The list of real (validation) frame ids for honeypots in the job\n' })
    .exactOptional(),
})

export type JobValidationLayoutRead = z.infer<typeof JobValidationLayoutReadSchema>

export const ReplicaJobCreateTypeEnumSchema = z
  .literal('replica')
  .meta({ description: '* `replica` - REPLICA' })

export type ReplicaJobCreateTypeEnum = z.infer<typeof ReplicaJobCreateTypeEnumSchema>

export const ReplicaJobCreateRequestSchema = z.object({
  assignee: z.int().nullable().exactOptional(),
  type: ReplicaJobCreateTypeEnumSchema,
  task_id: z.int(),
  parent_job_id: z.int(),
})

export type ReplicaJobCreateRequest = z.infer<typeof ReplicaJobCreateRequestSchema>

export const JobWriteRequestSchema = z.xor([
  z.intersection(GroundTruthJobCreateRequestSchema, z.object({ type: z.literal('ground_truth') })),
  z.intersection(ReplicaJobCreateRequestSchema, z.object({ type: z.literal('replica') })),
])

export type JobWriteRequest = z.infer<typeof JobWriteRequestSchema>

export const JobsSummarySchema = z.object({
  count: z.int().default(0).exactOptional(),
  completed: z.int().nullable(),
  validation: z.int().nullable(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type JobsSummary = z.infer<typeof JobsSummarySchema>

export const LabelTypeSchema = z
  .enum([
    'any',
    'cuboid',
    'ellipse',
    'mask',
    'points',
    'polygon',
    'polyline',
    'rectangle',
    'skeleton',
    'interval',
    'tag',
  ])
  .meta({
    description:
      '* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
  })

export type LabelType = z.infer<typeof LabelTypeSchema>

export const SublabelSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(64),
  color: z
    .string()
    .meta({
      description:
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
    })
    .exactOptional(),
  attributes: z
    .array(AttributeSchema)
    .default([])
    .meta({
      description:
        'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    })
    .exactOptional(),
  type: LabelTypeSchema.meta({
    description:
      'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
  }).exactOptional(),
  has_parent: z.boolean().exactOptional(),
})

export type Sublabel = z.infer<typeof SublabelSchema>

export const LabelSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().max(64),
  color: z
    .string()
    .meta({
      description:
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
    })
    .exactOptional(),
  attributes: z
    .array(AttributeSchema)
    .default([])
    .meta({
      description:
        'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    })
    .exactOptional(),
  type: LabelTypeSchema.meta({
    description:
      'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
  }).exactOptional(),
  svg: z.string().exactOptional(),
  sublabels: z.array(SublabelSchema).exactOptional(),
  project_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  task_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  parent_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  has_parent: z.boolean().meta({ readOnly: true }).exactOptional(),
})

export type Label = z.infer<typeof LabelSchema>

export const LabeledImageSchema = z.object({
  id: z.int().nullable().exactOptional(),
  label_id: z.int().min(0),
  group: z.int().min(0).nullable().default(0).exactOptional(),
  source: z.string().default('manual').exactOptional(),
  frame: z.int().min(0),
  attributes: z.array(AttributeValSchema).default([]).exactOptional(),
})

export type LabeledImage = z.infer<typeof LabeledImageSchema>

export const SubLabeledShapeSchema = z.object({
  type: ShapeTypeSchema,
  occluded: z.boolean().default(false).exactOptional(),
  outside: z.boolean().default(false).exactOptional(),
  z_order: z.int().default(0).exactOptional(),
  rotation: z.number().min(0).max(360).default(0).exactOptional(),
  points: z.array(z.number()).exactOptional(),
  id: z.int().nullable().exactOptional(),
  label_id: z.int().min(0),
  group: z.int().min(0).nullable().default(0).exactOptional(),
  source: z.string().default('manual').exactOptional(),
  frame: z.int().min(0),
  attributes: z.array(AttributeValSchema).default([]).exactOptional(),
  score: z.number().min(0).max(1).default(1).exactOptional(),
})

export type SubLabeledShape = z.infer<typeof SubLabeledShapeSchema>

export const LabeledShapeSchema = z.object({
  type: ShapeTypeSchema,
  occluded: z.boolean().default(false).exactOptional(),
  outside: z.boolean().default(false).exactOptional(),
  z_order: z.int().default(0).exactOptional(),
  rotation: z.number().min(0).max(360).default(0).exactOptional(),
  points: z.array(z.number()).exactOptional(),
  id: z.int().nullable().exactOptional(),
  label_id: z.int().min(0),
  group: z.int().min(0).nullable().default(0).exactOptional(),
  source: z.string().default('manual').exactOptional(),
  frame: z.int().min(0),
  attributes: z.array(AttributeValSchema).default([]).exactOptional(),
  score: z.number().min(0).max(1).default(1).exactOptional(),
  elements: z.array(SubLabeledShapeSchema).exactOptional(),
})

export type LabeledShape = z.infer<typeof LabeledShapeSchema>

export const TrackedShapeSchema = z.object({
  type: ShapeTypeSchema,
  occluded: z.boolean().default(false).exactOptional(),
  outside: z.boolean().default(false).exactOptional(),
  z_order: z.int().default(0).exactOptional(),
  rotation: z.number().min(0).max(360).default(0).exactOptional(),
  points: z.array(z.number()).exactOptional(),
  attributes: z.array(AttributeValSchema).default([]).exactOptional(),
  id: z.int().nullable().exactOptional(),
  frame: z.int().min(0),
})

export type TrackedShape = z.infer<typeof TrackedShapeSchema>

export const SubLabeledTrackSchema = z.object({
  id: z.int().nullable().exactOptional(),
  label_id: z.int().min(0),
  group: z.int().min(0).nullable().default(0).exactOptional(),
  source: z.string().default('manual').exactOptional(),
  frame: z.int().min(0),
  attributes: z.array(AttributeValSchema).default([]).exactOptional(),
  shapes: z.array(TrackedShapeSchema),
})

export type SubLabeledTrack = z.infer<typeof SubLabeledTrackSchema>

export const LabeledTrackSchema = z.object({
  id: z.int().nullable().exactOptional(),
  label_id: z.int().min(0),
  group: z.int().min(0).nullable().default(0).exactOptional(),
  source: z.string().default('manual').exactOptional(),
  frame: z.int().min(0),
  attributes: z.array(AttributeValSchema).default([]).exactOptional(),
  shapes: z.array(TrackedShapeSchema),
  elements: z.array(SubLabeledTrackSchema).exactOptional(),
})

export type LabeledTrack = z.infer<typeof LabeledTrackSchema>

export const LabeledIntervalSchema = z.object({
  id: z.int().nullable().exactOptional(),
  label_id: z.int().min(0),
  group: z.int().min(0).nullable().default(0).exactOptional(),
  source: z.string().default('manual').exactOptional(),
  attributes: z.array(AttributeValSchema).default([]).exactOptional(),
  score: z.number().min(0).max(1).default(1).exactOptional(),
  start: z.int().min(0).meta({ description: 'Must be within the task frame bounds.' }),
  stop: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Exclusive interval end. May be one greater than the task stop frame.' }),
})

export type LabeledInterval = z.infer<typeof LabeledIntervalSchema>

export const LabeledDataSchema = z.object({
  version: z.int().default(0).exactOptional(),
  tags: z.array(LabeledImageSchema).default([]).exactOptional(),
  shapes: z.array(LabeledShapeSchema).default([]).exactOptional(),
  tracks: z.array(LabeledTrackSchema).default([]).exactOptional(),
  intervals: z.array(LabeledIntervalSchema).default([]).exactOptional(),
})

export type LabeledData = z.infer<typeof LabeledDataSchema>

export const LabeledImageRequestSchema = z.object({
  id: z.int().nullable().exactOptional(),
  label_id: z.int().min(0),
  group: z.int().min(0).nullable().default(0).exactOptional(),
  source: z.string().min(1).default('manual').exactOptional(),
  frame: z.int().min(0),
  attributes: z.array(AttributeValRequestSchema).default([]).exactOptional(),
})

export type LabeledImageRequest = z.infer<typeof LabeledImageRequestSchema>

export const SubLabeledShapeRequestSchema = z.object({
  type: ShapeTypeSchema,
  occluded: z.boolean().default(false).exactOptional(),
  outside: z.boolean().default(false).exactOptional(),
  z_order: z.int().default(0).exactOptional(),
  rotation: z.number().min(0).max(360).default(0).exactOptional(),
  points: z.array(z.number()).exactOptional(),
  id: z.int().nullable().exactOptional(),
  label_id: z.int().min(0),
  group: z.int().min(0).nullable().default(0).exactOptional(),
  source: z.string().min(1).default('manual').exactOptional(),
  frame: z.int().min(0),
  attributes: z.array(AttributeValRequestSchema).default([]).exactOptional(),
  score: z.number().min(0).max(1).default(1).exactOptional(),
})

export type SubLabeledShapeRequest = z.infer<typeof SubLabeledShapeRequestSchema>

export const LabeledShapeRequestSchema = z.object({
  type: ShapeTypeSchema,
  occluded: z.boolean().default(false).exactOptional(),
  outside: z.boolean().default(false).exactOptional(),
  z_order: z.int().default(0).exactOptional(),
  rotation: z.number().min(0).max(360).default(0).exactOptional(),
  points: z.array(z.number()).exactOptional(),
  id: z.int().nullable().exactOptional(),
  label_id: z.int().min(0),
  group: z.int().min(0).nullable().default(0).exactOptional(),
  source: z.string().min(1).default('manual').exactOptional(),
  frame: z.int().min(0),
  attributes: z.array(AttributeValRequestSchema).default([]).exactOptional(),
  score: z.number().min(0).max(1).default(1).exactOptional(),
  elements: z.array(SubLabeledShapeRequestSchema).exactOptional(),
})

export type LabeledShapeRequest = z.infer<typeof LabeledShapeRequestSchema>

export const TrackedShapeRequestSchema = z.object({
  type: ShapeTypeSchema,
  occluded: z.boolean().default(false).exactOptional(),
  outside: z.boolean().default(false).exactOptional(),
  z_order: z.int().default(0).exactOptional(),
  rotation: z.number().min(0).max(360).default(0).exactOptional(),
  points: z.array(z.number()).exactOptional(),
  attributes: z.array(AttributeValRequestSchema).default([]).exactOptional(),
  id: z.int().nullable().exactOptional(),
  frame: z.int().min(0),
})

export type TrackedShapeRequest = z.infer<typeof TrackedShapeRequestSchema>

export const SubLabeledTrackRequestSchema = z.object({
  id: z.int().nullable().exactOptional(),
  label_id: z.int().min(0),
  group: z.int().min(0).nullable().default(0).exactOptional(),
  source: z.string().min(1).default('manual').exactOptional(),
  frame: z.int().min(0),
  attributes: z.array(AttributeValRequestSchema).default([]).exactOptional(),
  shapes: z.array(TrackedShapeRequestSchema),
})

export type SubLabeledTrackRequest = z.infer<typeof SubLabeledTrackRequestSchema>

export const LabeledTrackRequestSchema = z.object({
  id: z.int().nullable().exactOptional(),
  label_id: z.int().min(0),
  group: z.int().min(0).nullable().default(0).exactOptional(),
  source: z.string().min(1).default('manual').exactOptional(),
  frame: z.int().min(0),
  attributes: z.array(AttributeValRequestSchema).default([]).exactOptional(),
  shapes: z.array(TrackedShapeRequestSchema),
  elements: z.array(SubLabeledTrackRequestSchema).exactOptional(),
})

export type LabeledTrackRequest = z.infer<typeof LabeledTrackRequestSchema>

export const LabeledIntervalRequestSchema = z.object({
  id: z.int().nullable().exactOptional(),
  label_id: z.int().min(0),
  group: z.int().min(0).nullable().default(0).exactOptional(),
  source: z.string().min(1).default('manual').exactOptional(),
  attributes: z.array(AttributeValRequestSchema).default([]).exactOptional(),
  score: z.number().min(0).max(1).default(1).exactOptional(),
  start: z.int().min(0).meta({ description: 'Must be within the task frame bounds.' }),
  stop: z
    .int()
    .min(0)
    .nullable()
    .meta({ description: 'Exclusive interval end. May be one greater than the task stop frame.' }),
})

export type LabeledIntervalRequest = z.infer<typeof LabeledIntervalRequestSchema>

export const LabeledDataRequestSchema = z.object({
  version: z.int().default(0).exactOptional(),
  tags: z.array(LabeledImageRequestSchema).default([]).exactOptional(),
  shapes: z.array(LabeledShapeRequestSchema).default([]).exactOptional(),
  tracks: z.array(LabeledTrackRequestSchema).default([]).exactOptional(),
  intervals: z.array(LabeledIntervalRequestSchema).default([]).exactOptional(),
})

export type LabeledDataRequest = z.infer<typeof LabeledDataRequestSchema>

export const LoginSerializerExRequestSchema = z.object({
  username: z.string().exactOptional(),
  email: z.email().exactOptional(),
  password: z.string().min(1),
})

export type LoginSerializerExRequest = z.infer<typeof LoginSerializerExRequestSchema>

export const MembershipReadSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  user: BasicUserSchema,
  organization: z.int().meta({ readOnly: true }).exactOptional(),
  is_active: z.boolean().meta({ readOnly: true }).exactOptional(),
  joined_date: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  role: RoleEnumSchema.meta({ readOnly: true }).exactOptional(),
  invitation: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type MembershipRead = z.infer<typeof MembershipReadSchema>

export const PlannedActivitiesEnumSchema = z
  .enum([
    'set_up_projects',
    'annotate_data',
    'review_quality',
    'manage_annotators',
    'connect_models',
    'evaluate_for_organization',
  ])
  .meta({
    description:
      '* `set_up_projects` - set_up_projects\n* `annotate_data` - annotate_data\n* `review_quality` - review_quality\n* `manage_annotators` - manage_annotators\n* `connect_models` - connect_models\n* `evaluate_for_organization` - evaluate_for_organization',
  })

export type PlannedActivitiesEnum = z.infer<typeof PlannedActivitiesEnumSchema>

export const UserSchema = z.object({
  url: z.url().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  username: z
    .string()
    .regex(/^[\w.@+-]+$/)
    .max(150)
    .meta({
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
  first_name: z.string().max(150).exactOptional(),
  last_name: z.string().max(150).exactOptional(),
  email: z.email().max(254).exactOptional(),
  groups: z.array(z.string()),
  is_staff: z
    .boolean()
    .meta({ description: 'Designates whether the user can log into this admin site.' })
    .exactOptional(),
  is_superuser: z
    .boolean()
    .meta({
      description:
        'Designates that this user has all permissions without explicitly assigning them.',
    })
    .exactOptional(),
  is_active: z
    .boolean()
    .meta({
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
    })
    .exactOptional(),
  last_login: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  date_joined: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  has_analytics_access: z.boolean().nullable().meta({ readOnly: true }).exactOptional(),
  cvat_usage_reason: z
    .xor([CvatUsageReasonEnumSchema, BlankEnumSchema])
    .meta({
      description:
        'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
    })
    .exactOptional(),
  primary_role: z
    .string()
    .max(255)
    .meta({ description: 'A predefined role code or custom role text.' })
    .exactOptional(),
  planned_activities: z
    .array(PlannedActivitiesEnumSchema)
    .max(6)
    .meta({ description: 'Predefined activity codes selected by the user.' })
    .exactOptional(),
  data_types: z
    .array(z.string().max(255))
    .max(6)
    .meta({ description: 'Predefined data type codes and optionally one custom value.' })
    .exactOptional(),
  discovery_source: z
    .string()
    .max(255)
    .meta({ description: 'A predefined discovery source code or custom text.' })
    .exactOptional(),
  email_verified: z.boolean().nullable().meta({ readOnly: true }).exactOptional(),
  created_via: z
    .xor([CreatedViaEnumSchema, NullEnumSchema])
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const MetaUserSchema = z.union([UserSchema, BasicUserSchema])

export type MetaUser = z.infer<typeof MetaUserSchema>

export const OnlineFunctionCallRequestSchema = z.object({
  job: z.int().exactOptional(),
  task: z.int().exactOptional(),
})

export type OnlineFunctionCallRequest = z.infer<typeof OnlineFunctionCallRequestSchema>

export const OrganizationReadSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .meta({ readOnly: true })
    .exactOptional(),
  name: z.string().meta({ readOnly: true }).exactOptional(),
  description: z.string().meta({ readOnly: true }).exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  contact: z.any().meta({ readOnly: true }).exactOptional(),
  owner: BasicUserSchema.nullable(),
})

export type OrganizationRead = z.infer<typeof OrganizationReadSchema>

export const OrganizationWriteRequestSchema = z.object({
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(16),
  name: z.string().max(64).exactOptional(),
  description: z.string().exactOptional(),
  contact: z.any().exactOptional(),
})

export type OrganizationWriteRequest = z.infer<typeof OrganizationWriteRequestSchema>

export const PaginatedAccessTokenReadListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(AccessTokenReadSchema),
})

export type PaginatedAccessTokenReadList = z.infer<typeof PaginatedAccessTokenReadListSchema>

export const PaginatedAnnotationConflictListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(AnnotationConflictSchema),
})

export type PaginatedAnnotationConflictList = z.infer<typeof PaginatedAnnotationConflictListSchema>

export const PaginatedCloudStorageReadListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(CloudStorageReadSchema),
})

export type PaginatedCloudStorageReadList = z.infer<typeof PaginatedCloudStorageReadListSchema>

export const PaginatedCommentReadListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(CommentReadSchema),
})

export type PaginatedCommentReadList = z.infer<typeof PaginatedCommentReadListSchema>

export const PaginatedConsensusSettingsListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(ConsensusSettingsSchema),
})

export type PaginatedConsensusSettingsList = z.infer<typeof PaginatedConsensusSettingsListSchema>

export const PaginatedInvitationReadListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(InvitationReadSchema),
})

export type PaginatedInvitationReadList = z.infer<typeof PaginatedInvitationReadListSchema>

export const PaginatedIssueReadListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(IssueReadSchema),
})

export type PaginatedIssueReadList = z.infer<typeof PaginatedIssueReadListSchema>

export const PaginatedJobReadListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(JobReadSchema),
})

export type PaginatedJobReadList = z.infer<typeof PaginatedJobReadListSchema>

export const PaginatedLabelListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(LabelSchema),
})

export type PaginatedLabelList = z.infer<typeof PaginatedLabelListSchema>

export const PaginatedMembershipReadListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(MembershipReadSchema),
})

export type PaginatedMembershipReadList = z.infer<typeof PaginatedMembershipReadListSchema>

export const PaginatedMetaUserListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(MetaUserSchema),
})

export type PaginatedMetaUserList = z.infer<typeof PaginatedMetaUserListSchema>

export const PaginatedOrganizationReadListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(OrganizationReadSchema),
})

export type PaginatedOrganizationReadList = z.infer<typeof PaginatedOrganizationReadListSchema>

export const TasksSummarySchema = z.object({
  count: z.int().default(0).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
})

export type TasksSummary = z.infer<typeof TasksSummarySchema>

export const ProjectReadSchema = z.object({
  url: z.url().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().meta({ readOnly: true }).exactOptional(),
  owner: BasicUserSchema.nullable().meta({ readOnly: true }).exactOptional(),
  assignee: BasicUserSchema.nullable().meta({ readOnly: true }).exactOptional(),
  guide_id: z.int().nullable().exactOptional(),
  bug_tracker: z.string().meta({ readOnly: true }).exactOptional(),
  task_subsets: z.array(z.string()).meta({ readOnly: true }).exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  status: JobStatusSchema.meta({ readOnly: true }).exactOptional(),
  dimension: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  organization: z.int().nullable().meta({ deprecated: true, readOnly: true }).exactOptional(),
  organization_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  target_storage: StorageSchema.nullable().meta({ readOnly: true }).exactOptional(),
  source_storage: StorageSchema.nullable().meta({ readOnly: true }).exactOptional(),
  tasks: TasksSummarySchema,
  labels: LabelsSummarySchema,
  assignee_updated_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
})

export type ProjectRead = z.infer<typeof ProjectReadSchema>

export const PaginatedProjectReadListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(ProjectReadSchema),
})

export type PaginatedProjectReadList = z.infer<typeof PaginatedProjectReadListSchema>

export const QualityReportTargetSchema = z
  .enum(['job', 'task', 'project'])
  .meta({ description: '* `job` - JOB\n* `task` - TASK\n* `project` - PROJECT' })

export type QualityReportTarget = z.infer<typeof QualityReportTargetSchema>

export const QualityReportTasksSummarySchema = z.object({
  total: z.int().meta({ description: 'Total task count' }),
  custom: z.int().meta({ description: 'Tasks with individual settings' }),
  not_configured: z.int().meta({ description: 'Tasks with validation not configured' }),
  excluded: z.int().meta({ description: 'Tasks excluded by filters' }),
  included: z
    .int()
    .meta({ description: 'Included task count = total - custom - non_configured - excluded' }),
  completed: z.int().meta({ description: 'Tasks with all enabled requirements met' }),
})

export type QualityReportTasksSummary = z.infer<typeof QualityReportTasksSummarySchema>

export const QualityReportJobsSummarySchema = z.object({
  total: z.int().meta({ description: 'Non-GT jobs in included tasks' }),
  excluded: z.int().meta({ description: 'Jobs excluded by filters' }),
  not_checkable: z.int().meta({ description: 'Included jobs without validation frames' }),
  included: z.int().meta({ description: 'Included job count = total - excluded' }),
  completed: z.int().meta({ description: 'Jobs with all enabled requirements met' }),
})

export type QualityReportJobsSummary = z.infer<typeof QualityReportJobsSummarySchema>

export const QualityTargetMetricSchema = z
  .enum([
    'accuracy',
    'precision',
    'recall',
    'jaccard_index',
    'dice',
    'mean_accuracy',
    'mean_precision',
    'mean_recall',
    'mean_jaccard_index',
    'mean_dice',
    'label_accuracy',
    'label_precision',
    'label_recall',
    'label_jaccard_index',
    'label_dice',
  ])
  .meta({
    description:
      '* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
  })

export type QualityTargetMetric = z.infer<typeof QualityTargetMetricSchema>

export const QualityReportScoreComponentsSchema = z.object({
  valid_count: z.int(),
  missing_count: z.int(),
  extra_count: z.int(),
})

export type QualityReportScoreComponents = z.infer<typeof QualityReportScoreComponentsSchema>

export const QualityReportRequirementCalculationStatusEnumSchema = z
  .enum(['computed', 'not_computed'])
  .meta({ description: '* `computed` - computed\n* `not_computed` - not_computed' })

export type QualityReportRequirementCalculationStatusEnum = z.infer<
  typeof QualityReportRequirementCalculationStatusEnumSchema
>

export const ReasonEnumSchema = z
  .enum(['no_annotations', 'filter_no_matches', 'required_attributes_missing'])
  .meta({
    description:
      '* `no_annotations` - no_annotations\n* `filter_no_matches` - filter_no_matches\n* `required_attributes_missing` - required_attributes_missing',
  })

export type ReasonEnum = z.infer<typeof ReasonEnumSchema>

export const QualityReportRequirementCalculationSchema = z.object({
  status: QualityReportRequirementCalculationStatusEnumSchema,
  reason: z.xor([ReasonEnumSchema, NullEnumSchema]).nullable().exactOptional(),
})

export type QualityReportRequirementCalculation = z.infer<
  typeof QualityReportRequirementCalculationSchema
>

export const QualityReportRequirementSummaryItemSchema = z.object({
  requirement_id: z.int().nullable(),
  name: z.string(),
  metric: QualityTargetMetricSchema,
  score: z.number().nullable(),
  score_components: QualityReportScoreComponentsSchema,
  calculation: QualityReportRequirementCalculationSchema,
  threshold: z.number(),
})

export type QualityReportRequirementSummaryItem = z.infer<
  typeof QualityReportRequirementSummaryItemSchema
>

export const QualityReportRequirementsSummarySchema = z.object({
  total: z.int(),
  enabled: z.int(),
  completed: z.int(),
  not_computed: z.int(),
  items: z.array(QualityReportRequirementSummaryItemSchema),
})

export type QualityReportRequirementsSummary = z.infer<
  typeof QualityReportRequirementsSummarySchema
>

export const QualityReportSummarySchema = z.object({
  total_frames: z.int(),
  validation_frames: z.int(),
  validation_frame_share: z.number(),
  conflict_count: z.int(),
  error_count: z.int(),
  conflicts_by_type: z.record(z.string(), z.int()),
  tasks: QualityReportTasksSummarySchema.meta({
    description: 'Included only in project reports',
  }).exactOptional(),
  jobs: QualityReportJobsSummarySchema.meta({
    description: 'Included only in task and project reports',
  }).exactOptional(),
  requirements: QualityReportRequirementsSummarySchema.exactOptional(),
})

export type QualityReportSummary = z.infer<typeof QualityReportSummarySchema>

export const QualityReportSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  job_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  task_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  project_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  parent_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  target: QualityReportTargetSchema,
  summary: QualityReportSummarySchema,
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  target_last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  gt_last_updated: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  assignee: BasicUserSchema.nullable().meta({ readOnly: true }).exactOptional(),
})

export type QualityReport = z.infer<typeof QualityReportSchema>

export const PaginatedQualityReportListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(QualityReportSchema),
})

export type PaginatedQualityReportList = z.infer<typeof PaginatedQualityReportListSchema>

export const SimilarityMetricEnumSchema = z
  .enum(['iou', 'oks', 'boundary_f', 'equality'])
  .meta({
    description:
      '* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality',
  })

export type SimilarityMetricEnum = z.infer<typeof SimilarityMetricEnumSchema>

export const SimilarityThresholdPolicyTypeEnumSchema = z
  .literal('iou')
  .meta({ description: '* `iou` - iou' })

export type SimilarityThresholdPolicyTypeEnum = z.infer<
  typeof SimilarityThresholdPolicyTypeEnumSchema
>

export const SimilarityThresholdPolicyModeEnumSchema = z
  .enum(['constant', 'linear'])
  .meta({ description: '* `constant` - constant\n* `linear` - linear' })

export type SimilarityThresholdPolicyModeEnum = z.infer<
  typeof SimilarityThresholdPolicyModeEnumSchema
>

export const ThresholdPolicyPointSchema = z.object({
  x: z
    .number()
    .min(0)
    .meta({ description: 'Finite GT shape area in px², strictly greater than zero.' }),
  y: z.number().min(0).max(1),
})

export type ThresholdPolicyPoint = z.infer<typeof ThresholdPolicyPointSchema>

export const SimilarityThresholdPolicySchema = z
  .object({
    type: SimilarityThresholdPolicyTypeEnumSchema.meta({
      description:
        'Threshold type. Omitted type is accepted as IoU for compatibility; responses always include it.\n\n* `iou` - iou',
    }).exactOptional(),
    mode: SimilarityThresholdPolicyModeEnumSchema,
    value: z.number().min(0).max(1).exactOptional(),
    input: InputEnumSchema.exactOptional(),
    extrapolation: ExtrapolationEnumSchema.exactOptional(),
    points: z
      .array(ThresholdPolicyPointSchema)
      .meta({
        description: 'Required in linear mode: 2-200 points sorted by unique positive GT area.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
  })

export type SimilarityThresholdPolicy = z.infer<typeof SimilarityThresholdPolicySchema>

export const QualityPointSizeBaseSchema = z
  .enum(['image_size', 'group_bbox_size'])
  .meta({ description: '* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE' })

export type QualityPointSizeBase = z.infer<typeof QualityPointSizeBaseSchema>

export const QualityRequirementListItemSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  settings_id: z.int().exactOptional(),
  task_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  project_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  name: z.string().max(250).exactOptional(),
  is_base: z.boolean().meta({ readOnly: true }).exactOptional(),
  sort_order: z.int().min(-2147483648).max(2147483647).exactOptional(),
  filter: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  annotation_type: z
    .xor([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .exactOptional(),
  metric: z
    .xor([QualityTargetMetricSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    })
    .exactOptional(),
  required_score: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        'Defines the minimal quality requirements in terms of the selected target metric.',
    })
    .exactOptional(),
  parent_requirement: z
    .int()
    .nullable()
    .meta({
      description:
        'The parent requirement. Child requirements inherit comparison settings from it.',
    })
    .exactOptional(),
  similarity_metric: z
    .xor([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    })
    .exactOptional(),
  iou_threshold: z
    .xor([z.number().min(0).max(1), SimilarityThresholdPolicySchema])
    .nullable()
    .meta({
      description:
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    })
    .exactOptional(),
  oks_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
    })
    .exactOptional(),
  boundary_f_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
    })
    .exactOptional(),
  boundary_f_tolerance: z
    .number()
    .min(0)
    .nullable()
    .meta({
      description:
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
    })
    .exactOptional(),
  point_size: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
    })
    .exactOptional(),
  point_size_base: z
    .xor([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    })
    .exactOptional(),
  line_thickness: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
    })
    .exactOptional(),
  match_orientation: z
    .boolean()
    .nullable()
    .meta({ description: 'Enables or disables polyline orientation comparison' })
    .exactOptional(),
  line_orientation_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
    })
    .exactOptional(),
  match_groups: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
    })
    .exactOptional(),
  group_match_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
    })
    .exactOptional(),
  check_covered_annotations: z
    .boolean()
    .nullable()
    .meta({
      description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
    })
    .exactOptional(),
  object_visibility_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
    })
    .exactOptional(),
  panoptic_comparison: z
    .boolean()
    .nullable()
    .meta({ description: 'Use only the visible part of the masks and polygons in comparisons\n' })
    .exactOptional(),
  attribute_comparison: AttributeComparisonSchema.nullable()
    .meta({
      description:
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    })
    .exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type QualityRequirementListItem = z.infer<typeof QualityRequirementListItemSchema>

export const PaginatedQualityRequirementListItemListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(QualityRequirementListItemSchema),
})

export type PaginatedQualityRequirementListItemList = z.infer<
  typeof PaginatedQualityRequirementListItemListSchema
>

export const QualitySettingsSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  task_id: z.int().nullable().exactOptional(),
  project_id: z.int().nullable().exactOptional(),
  job_filter: z
    .string()
    .max(1024)
    .meta({
      description:
        "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
    })
    .exactOptional(),
  inherit: z
    .boolean()
    .meta({
      description:
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
    })
    .exactOptional(),
  max_validations_per_job: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
    })
    .exactOptional(),
  requirements: z.array(QualityRequirementListItemSchema).exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type QualitySettings = z.infer<typeof QualitySettingsSchema>

export const PaginatedQualitySettingsListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(QualitySettingsSchema),
})

export type PaginatedQualitySettingsList = z.infer<typeof PaginatedQualitySettingsListSchema>

export const RequestStatusSchema = z
  .enum(['queued', 'started', 'failed', 'finished'])
  .meta({
    description:
      '* `queued` - Queued\n* `started` - Started\n* `failed` - Failed\n* `finished` - Finished',
  })

export type RequestStatus = z.infer<typeof RequestStatusSchema>

export const RequestDataOperationSchema = z.object({
  type: z.string(),
  target: z.string(),
  project_id: z.int().nullable().exactOptional(),
  task_id: z.int().nullable().exactOptional(),
  job_id: z.int().nullable().exactOptional(),
  org_id: z.int().nullable().exactOptional(),
  format: z.string().nullable().exactOptional(),
  function_id: z.string().nullable().exactOptional(),
  lightweight: z.boolean().nullable().exactOptional(),
})

export type RequestDataOperation = z.infer<typeof RequestDataOperationSchema>

export const UserIdentifiersSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  username: z
    .string()
    .regex(/^[\w.@+-]+$/)
    .max(150)
    .meta({
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
})

export type UserIdentifiers = z.infer<typeof UserIdentifiersSchema>

export const RequestSchema = z.object({
  status: RequestStatusSchema,
  message: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.string(),
  operation: RequestDataOperationSchema,
  progress: z.number().min(0).max(1).nullable().meta({ readOnly: true }).exactOptional(),
  created_date: z.iso.datetime({ offset: true }),
  started_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  finished_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  expiry_date: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
  owner: UserIdentifiersSchema.meta({ readOnly: true }).exactOptional(),
  result_url: z.url().nullable().exactOptional(),
  result_id: z.int().nullable().exactOptional(),
})

export type Request = z.infer<typeof RequestSchema>

export const PaginatedRequestListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(RequestSchema),
})

export type PaginatedRequestList = z.infer<typeof PaginatedRequestListSchema>

export const TaskReadSchema = z.object({
  url: z.url().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().meta({ readOnly: true }).exactOptional(),
  project_id: z.int().nullable().exactOptional(),
  project_name: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  owner: BasicUserSchema.nullable().exactOptional(),
  assignee: BasicUserSchema.nullable().exactOptional(),
  bug_tracker: z.string().meta({ readOnly: true }).exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  overlap: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  segment_size: z.int().meta({ readOnly: true }).exactOptional(),
  initial_replicas: z.int().meta({ readOnly: true }).exactOptional(),
  status: JobStatusSchema.meta({ readOnly: true }).exactOptional(),
  data_chunk_size: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  data_original_chunk_type: ChunkTypeSchema.meta({ readOnly: true }).exactOptional(),
  data_compressed_chunk_type: ChunkTypeSchema.meta({ readOnly: true }).exactOptional(),
  data_cloud_storage_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  guide_id: z.int().nullable().exactOptional(),
  size: z.int().min(0).max(2147483647).meta({ readOnly: true }).exactOptional(),
  image_quality: z.int().min(0).max(32767).meta({ readOnly: true }).exactOptional(),
  data: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  dimension: z.string().meta({ readOnly: true }).exactOptional(),
  mode: z.string().meta({ readOnly: true }).exactOptional(),
  media_type: z.string().meta({ readOnly: true }).exactOptional(),
  subset: z.string().meta({ readOnly: true }).exactOptional(),
  organization_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  organization: z.int().nullable().meta({ deprecated: true, readOnly: true }).exactOptional(),
  target_storage: StorageSchema.nullable().exactOptional(),
  source_storage: StorageSchema.nullable().exactOptional(),
  jobs: JobsSummarySchema,
  labels: LabelsSummarySchema,
  assignee_updated_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  validation_mode: z
    .string()
    .nullable()
    .meta({
      description: 'Describes how the task validation is performed. Configured at task creation',
    })
    .exactOptional(),
})

export type TaskRead = z.infer<typeof TaskReadSchema>

export const PaginatedTaskReadListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(TaskReadSchema),
})

export type PaginatedTaskReadList = z.infer<typeof PaginatedTaskReadListSchema>

export const UserGrowthDataSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  owner: BasicUserSchema.meta({ readOnly: true }).exactOptional(),
  github_prompt_shown: z.boolean().exactOptional(),
  github_prompt_support_clicked: z.boolean().exactOptional(),
  github_prompt_enabled: z.boolean().meta({ readOnly: true }).exactOptional(),
  promotion_notifications_allowed: z.boolean().exactOptional(),
})

export type UserGrowthData = z.infer<typeof UserGrowthDataSchema>

export const PaginatedUserGrowthDataListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(UserGrowthDataSchema),
})

export type PaginatedUserGrowthDataList = z.infer<typeof PaginatedUserGrowthDataListSchema>

export const WebhookDeliveryReadSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  webhook_id: z.int().meta({ readOnly: true }).exactOptional(),
  event: z.string().meta({ readOnly: true }).exactOptional(),
  status_code: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  redelivery: z.boolean().meta({ readOnly: true }).exactOptional(),
  attempt: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  request_duration: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  changed_fields: z.string().meta({ deprecated: true, readOnly: true }).exactOptional(),
  request: z.any().meta({ readOnly: true }).exactOptional(),
  response: z.any().meta({ readOnly: true }).exactOptional(),
})

export type WebhookDeliveryRead = z.infer<typeof WebhookDeliveryReadSchema>

export const PaginatedWebhookDeliveryReadListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(WebhookDeliveryReadSchema),
})

export type PaginatedWebhookDeliveryReadList = z.infer<
  typeof PaginatedWebhookDeliveryReadListSchema
>

export const WebhookTypeSchema = z
  .enum(['organization', 'project', 'server'])
  .meta({
    description: '* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER',
  })

export type WebhookType = z.infer<typeof WebhookTypeSchema>

export const WebhookContentTypeSchema = z
  .literal('application/json')
  .meta({ description: '* `application/json` - JSON' })

export type WebhookContentType = z.infer<typeof WebhookContentTypeSchema>

export const WebhookReadSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.url().meta({ readOnly: true }).exactOptional(),
  target_url: z.url().meta({ readOnly: true }).exactOptional(),
  description: z.string().meta({ readOnly: true }).exactOptional(),
  type: WebhookTypeSchema,
  content_type: WebhookContentTypeSchema,
  is_active: z.boolean().meta({ readOnly: true }).exactOptional(),
  enable_ssl: z.boolean().meta({ readOnly: true }).exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  owner: BasicUserSchema.nullable().meta({ readOnly: true }).exactOptional(),
  project_id: z.int().nullable().exactOptional(),
  organization: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  events: z.array(EventsEnumSchema).meta({ readOnly: true }).exactOptional(),
  last_status: z.int().meta({ readOnly: true }).exactOptional(),
  last_delivery_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type WebhookRead = z.infer<typeof WebhookReadSchema>

export const PaginatedWebhookReadListSchema = z.object({
  count: z.int().meta({ examples: [123] }),
  next: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=4'] })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({ examples: ['http://api.example.org/accounts/?page=2'] })
    .exactOptional(),
  results: z.array(WebhookReadSchema),
})

export type PaginatedWebhookReadList = z.infer<typeof PaginatedWebhookReadListSchema>

export const PasswordChangeRequestSchema = z.object({
  old_password: z.string().min(1).meta({ writeOnly: true }),
  new_password1: z.string().min(8).max(256).meta({ writeOnly: true }),
  new_password2: z.string().min(8).max(256).meta({ writeOnly: true }),
})

export type PasswordChangeRequest = z.infer<typeof PasswordChangeRequestSchema>

export const PasswordResetConfirmRequestSchema = z
  .object({
    new_password1: z.string().min(8).max(256).meta({ writeOnly: true }),
    new_password2: z.string().min(8).max(256).meta({ writeOnly: true }),
    uid: z.string().min(1),
    token: z.string().min(1),
  })
  .meta({ description: 'Serializer for confirming a password reset attempt.' })

export type PasswordResetConfirmRequest = z.infer<typeof PasswordResetConfirmRequestSchema>

export const PasswordResetSerializerExRequestSchema = z
  .object({ email: z.email().min(1) })
  .meta({ description: 'Serializer for requesting a password reset e-mail.' })

export type PasswordResetSerializerExRequest = z.infer<
  typeof PasswordResetSerializerExRequestSchema
>

export const PatchedAccessTokenWriteRequestSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(50)
    .meta({ description: "A free-form name for the token. Doesn't have to be unique" })
    .exactOptional(),
  expiry_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
    })
    .exactOptional(),
  read_only: z.boolean().exactOptional(),
})

export type PatchedAccessTokenWriteRequest = z.infer<typeof PatchedAccessTokenWriteRequestSchema>

export const PatchedAnnotationGuideWriteRequestSchema = z.object({
  task_id: z.int().nullable().exactOptional(),
  project_id: z.int().nullable().exactOptional(),
  markdown: z.string().exactOptional(),
})

export type PatchedAnnotationGuideWriteRequest = z.infer<
  typeof PatchedAnnotationGuideWriteRequestSchema
>

export const PatchedCloudStorageWriteRequestSchema = z.object({
  provider_type: ProviderTypeEnumSchema.exactOptional(),
  resource: z.string().min(1).max(222).exactOptional(),
  display_name: z.string().min(1).max(63).exactOptional(),
  owner: BasicUserRequestSchema.exactOptional(),
  credentials_type: CredentialsTypeEnumSchema.exactOptional(),
  session_token: z.string().max(440).exactOptional(),
  account_name: z.string().max(24).exactOptional(),
  key: z.string().max(40).exactOptional(),
  secret_key: z.string().max(64).exactOptional(),
  connection_string: z.string().max(1024).exactOptional(),
  key_file: z.file().exactOptional(),
  specific_attributes: z.string().max(1024).exactOptional(),
  description: z.string().exactOptional(),
  manifests: z.array(z.string().min(1).max(1024)).default([]).exactOptional(),
})

export type PatchedCloudStorageWriteRequest = z.infer<typeof PatchedCloudStorageWriteRequestSchema>

export const PatchedCommentWriteRequestSchema = z.object({
  message: z.string().min(1).exactOptional(),
})

export type PatchedCommentWriteRequest = z.infer<typeof PatchedCommentWriteRequestSchema>

export const PatchedConsensusSettingsRequestSchema = z.object({
  iou_threshold: z
    .number()
    .min(0)
    .max(1)
    .meta({ description: 'Pairwise annotation matching IoU threshold' })
    .exactOptional(),
})

export type PatchedConsensusSettingsRequest = z.infer<typeof PatchedConsensusSettingsRequestSchema>

export const PatchedDataMetaWriteRequestSchema = z.object({
  deleted_frames: z.array(z.int().min(0)).exactOptional(),
  cloud_storage_id: z.int().nullable().exactOptional(),
})

export type PatchedDataMetaWriteRequest = z.infer<typeof PatchedDataMetaWriteRequestSchema>

export const PatchedIssueWriteRequestSchema = z.object({
  position: z.array(z.number()).exactOptional(),
  assignee: z.int().nullable().exactOptional(),
  resolved: z.boolean().exactOptional(),
})

export type PatchedIssueWriteRequest = z.infer<typeof PatchedIssueWriteRequestSchema>

export const PatchedJobDataMetaWriteRequestSchema = z.object({
  deleted_frames: z.array(z.int().min(0)).exactOptional(),
})

export type PatchedJobDataMetaWriteRequest = z.infer<typeof PatchedJobDataMetaWriteRequestSchema>

export const PatchedJobValidationLayoutWriteRequestSchema = z.object({
  frame_selection_method: FrameSelectionMethodSchema.meta({
    description:
      'The method to use for frame selection of new real frames for honeypots in the job\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
  }).exactOptional(),
  honeypot_real_frames: z
    .array(z.int().min(0))
    .meta({
      description:
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
    })
    .exactOptional(),
})

export type PatchedJobValidationLayoutWriteRequest = z.infer<
  typeof PatchedJobValidationLayoutWriteRequestSchema
>

export const PatchedJobWriteRequestSchema = z.object({
  assignee: z.int().nullable().exactOptional(),
  stage: JobStageSchema.exactOptional(),
  state: OperationStatusSchema.exactOptional(),
})

export type PatchedJobWriteRequest = z.infer<typeof PatchedJobWriteRequestSchema>

export const SublabelRequestSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().min(1).max(64),
  color: z
    .string()
    .meta({
      description:
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
    })
    .exactOptional(),
  attributes: z
    .array(AttributeRequestSchema)
    .default([])
    .meta({
      description:
        'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    })
    .exactOptional(),
  type: LabelTypeSchema.meta({
    description:
      'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
  }).exactOptional(),
  has_parent: z.boolean().exactOptional(),
})

export type SublabelRequest = z.infer<typeof SublabelRequestSchema>

export const PatchedLabelRequestSchema = z.object({
  id: z.int().exactOptional(),
  name: z.string().min(1).max(64).exactOptional(),
  color: z
    .string()
    .meta({
      description:
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
    })
    .exactOptional(),
  attributes: z
    .array(AttributeRequestSchema)
    .default([])
    .meta({
      description:
        'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
    })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Delete the label. Only applicable in the PATCH methods of a project or a task.',
      writeOnly: true,
    })
    .exactOptional(),
  type: LabelTypeSchema.meta({
    description:
      'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
  }).exactOptional(),
  svg: z.string().exactOptional(),
  sublabels: z.array(SublabelRequestSchema).exactOptional(),
})

export type PatchedLabelRequest = z.infer<typeof PatchedLabelRequestSchema>

export const PatchedLabeledDataRequestSchema = z.object({
  version: z.int().default(0).exactOptional(),
  tags: z.array(LabeledImageRequestSchema).default([]).exactOptional(),
  shapes: z.array(LabeledShapeRequestSchema).default([]).exactOptional(),
  tracks: z.array(LabeledTrackRequestSchema).default([]).exactOptional(),
  intervals: z.array(LabeledIntervalRequestSchema).default([]).exactOptional(),
})

export type PatchedLabeledDataRequest = z.infer<typeof PatchedLabeledDataRequestSchema>

export const PatchedMembershipWriteRequestSchema = z.object({
  role: RoleEnumSchema.exactOptional(),
})

export type PatchedMembershipWriteRequest = z.infer<typeof PatchedMembershipWriteRequestSchema>

export const PatchedOrganizationWriteRequestSchema = z.object({
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .max(16)
    .exactOptional(),
  name: z.string().max(64).exactOptional(),
  description: z.string().exactOptional(),
  contact: z.any().exactOptional(),
})

export type PatchedOrganizationWriteRequest = z.infer<typeof PatchedOrganizationWriteRequestSchema>

export const StorageRequestSchema = z.object({
  location: LocationEnumSchema.exactOptional(),
  cloud_storage_id: z.int().nullable().exactOptional(),
})

export type StorageRequest = z.infer<typeof StorageRequestSchema>

export const PatchedProjectWriteRequestSchema = z.object({
  name: z.string().min(1).max(256).exactOptional(),
  labels: z.array(PatchedLabelRequestSchema).default([]).meta({ writeOnly: true }).exactOptional(),
  owner_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
  assignee_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
  bug_tracker: z.string().max(2000).exactOptional(),
  target_storage: StorageRequestSchema.meta({ writeOnly: true }).exactOptional(),
  source_storage: StorageRequestSchema.meta({ writeOnly: true }).exactOptional(),
  organization_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
})

export type PatchedProjectWriteRequest = z.infer<typeof PatchedProjectWriteRequestSchema>

export const ThresholdPolicyPointRequestSchema = z.object({
  x: z
    .number()
    .min(0)
    .meta({ description: 'Finite GT shape area in px², strictly greater than zero.' }),
  y: z.number().min(0).max(1),
})

export type ThresholdPolicyPointRequest = z.infer<typeof ThresholdPolicyPointRequestSchema>

export const SimilarityThresholdPolicyRequestSchema = z
  .object({
    type: SimilarityThresholdPolicyTypeEnumSchema.meta({
      description:
        'Threshold type. Omitted type is accepted as IoU for compatibility; responses always include it.\n\n* `iou` - iou',
    }).exactOptional(),
    mode: SimilarityThresholdPolicyModeEnumSchema,
    value: z.number().min(0).max(1).exactOptional(),
    input: InputEnumSchema.exactOptional(),
    extrapolation: ExtrapolationEnumSchema.exactOptional(),
    points: z
      .array(ThresholdPolicyPointRequestSchema)
      .meta({
        description: 'Required in linear mode: 2-200 points sorted by unique positive GT area.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
  })

export type SimilarityThresholdPolicyRequest = z.infer<
  typeof SimilarityThresholdPolicyRequestSchema
>

export const PatchedQualityRequirementRequestSchema = z.object({
  settings_id: z.int().exactOptional(),
  name: z.string().min(1).max(250).exactOptional(),
  sort_order: z.int().min(-2147483648).max(2147483647).exactOptional(),
  filter: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  annotation_type: z
    .xor([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .exactOptional(),
  metric: z
    .xor([QualityTargetMetricSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    })
    .exactOptional(),
  required_score: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        'Defines the minimal quality requirements in terms of the selected target metric.',
    })
    .exactOptional(),
  parent_requirement: z
    .int()
    .nullable()
    .meta({
      description:
        'The parent requirement. Child requirements inherit comparison settings from it.',
    })
    .exactOptional(),
  similarity_metric: z
    .xor([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    })
    .exactOptional(),
  iou_threshold: z
    .xor([z.number().min(0).max(1), SimilarityThresholdPolicyRequestSchema])
    .nullable()
    .meta({
      description:
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    })
    .exactOptional(),
  oks_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
    })
    .exactOptional(),
  boundary_f_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
    })
    .exactOptional(),
  boundary_f_tolerance: z
    .number()
    .min(0)
    .nullable()
    .meta({
      description:
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
    })
    .exactOptional(),
  point_size: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
    })
    .exactOptional(),
  point_size_base: z
    .xor([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    })
    .exactOptional(),
  line_thickness: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
    })
    .exactOptional(),
  match_orientation: z
    .boolean()
    .nullable()
    .meta({ description: 'Enables or disables polyline orientation comparison' })
    .exactOptional(),
  line_orientation_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
    })
    .exactOptional(),
  match_groups: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
    })
    .exactOptional(),
  group_match_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
    })
    .exactOptional(),
  check_covered_annotations: z
    .boolean()
    .nullable()
    .meta({
      description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
    })
    .exactOptional(),
  object_visibility_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
    })
    .exactOptional(),
  panoptic_comparison: z
    .boolean()
    .nullable()
    .meta({ description: 'Use only the visible part of the masks and polygons in comparisons\n' })
    .exactOptional(),
  attribute_comparison: AttributeComparisonRequestSchema.nullable()
    .meta({
      description:
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    })
    .exactOptional(),
})

export type PatchedQualityRequirementRequest = z.infer<
  typeof PatchedQualityRequirementRequestSchema
>

export const QualityRequirementListItemRequestSchema = z.object({
  settings_id: z.int().exactOptional(),
  name: z.string().min(1).max(250).exactOptional(),
  sort_order: z.int().min(-2147483648).max(2147483647).exactOptional(),
  filter: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  annotation_type: z
    .xor([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .exactOptional(),
  metric: z
    .xor([QualityTargetMetricSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    })
    .exactOptional(),
  required_score: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        'Defines the minimal quality requirements in terms of the selected target metric.',
    })
    .exactOptional(),
  parent_requirement: z
    .int()
    .nullable()
    .meta({
      description:
        'The parent requirement. Child requirements inherit comparison settings from it.',
    })
    .exactOptional(),
  similarity_metric: z
    .xor([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    })
    .exactOptional(),
  iou_threshold: z
    .xor([z.number().min(0).max(1), SimilarityThresholdPolicyRequestSchema])
    .nullable()
    .meta({
      description:
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    })
    .exactOptional(),
  oks_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
    })
    .exactOptional(),
  boundary_f_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
    })
    .exactOptional(),
  boundary_f_tolerance: z
    .number()
    .min(0)
    .nullable()
    .meta({
      description:
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
    })
    .exactOptional(),
  point_size: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
    })
    .exactOptional(),
  point_size_base: z
    .xor([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    })
    .exactOptional(),
  line_thickness: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
    })
    .exactOptional(),
  match_orientation: z
    .boolean()
    .nullable()
    .meta({ description: 'Enables or disables polyline orientation comparison' })
    .exactOptional(),
  line_orientation_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
    })
    .exactOptional(),
  match_groups: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
    })
    .exactOptional(),
  group_match_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
    })
    .exactOptional(),
  check_covered_annotations: z
    .boolean()
    .nullable()
    .meta({
      description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
    })
    .exactOptional(),
  object_visibility_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
    })
    .exactOptional(),
  panoptic_comparison: z
    .boolean()
    .nullable()
    .meta({ description: 'Use only the visible part of the masks and polygons in comparisons\n' })
    .exactOptional(),
  attribute_comparison: AttributeComparisonRequestSchema.nullable()
    .meta({
      description:
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    })
    .exactOptional(),
})

export type QualityRequirementListItemRequest = z.infer<
  typeof QualityRequirementListItemRequestSchema
>

export const PatchedQualitySettingsRequestSchema = z.object({
  job_filter: z
    .string()
    .max(1024)
    .meta({
      description:
        "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
    })
    .exactOptional(),
  inherit: z
    .boolean()
    .meta({
      description:
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
    })
    .exactOptional(),
  max_validations_per_job: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
    })
    .exactOptional(),
  requirements: z.array(QualityRequirementListItemRequestSchema).exactOptional(),
})

export type PatchedQualitySettingsRequest = z.infer<typeof PatchedQualitySettingsRequestSchema>

export const PatchedTaskValidationLayoutWriteRequestSchema = z.object({
  disabled_frames: z
    .array(z.int().min(0))
    .meta({ description: 'The list of frame ids to be excluded from validation\n' })
    .exactOptional(),
  frame_selection_method: FrameSelectionMethodSchema.meta({
    description:
      'The method to use for frame selection of new real frames for honeypots in the task\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
  }).exactOptional(),
  honeypot_real_frames: z
    .array(z.int().min(0))
    .meta({
      description:
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
    })
    .exactOptional(),
})

export type PatchedTaskValidationLayoutWriteRequest = z.infer<
  typeof PatchedTaskValidationLayoutWriteRequestSchema
>

export const PatchedTaskWriteRequestSchema = z.object({
  name: z.string().min(1).max(256).exactOptional(),
  project_id: z.int().nullable().exactOptional(),
  owner_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
  assignee_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
  bug_tracker: z.string().max(2000).exactOptional(),
  labels: z.array(PatchedLabelRequestSchema).exactOptional(),
  subset: z.string().max(64).exactOptional(),
  target_storage: StorageRequestSchema.exactOptional(),
  source_storage: StorageRequestSchema.exactOptional(),
  organization_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
})

export type PatchedTaskWriteRequest = z.infer<typeof PatchedTaskWriteRequestSchema>

export const PatchedUserGrowthDataRequestSchema = z.object({
  github_prompt_shown: z.boolean().exactOptional(),
  github_prompt_support_clicked: z.boolean().exactOptional(),
  promotion_notifications_allowed: z.boolean().exactOptional(),
})

export type PatchedUserGrowthDataRequest = z.infer<typeof PatchedUserGrowthDataRequestSchema>

export const PatchedUserRequestSchema = z.object({
  username: z
    .string()
    .regex(/^[\w.@+-]+$/)
    .min(1)
    .max(150)
    .meta({ description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.' })
    .exactOptional(),
  first_name: z.string().max(150).exactOptional(),
  last_name: z.string().max(150).exactOptional(),
  email: z.email().max(254).exactOptional(),
  groups: z.array(z.string().min(1)).exactOptional(),
  is_staff: z
    .boolean()
    .meta({ description: 'Designates whether the user can log into this admin site.' })
    .exactOptional(),
  is_superuser: z
    .boolean()
    .meta({
      description:
        'Designates that this user has all permissions without explicitly assigning them.',
    })
    .exactOptional(),
  is_active: z
    .boolean()
    .meta({
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
    })
    .exactOptional(),
  cvat_usage_reason: z
    .xor([CvatUsageReasonEnumSchema, BlankEnumSchema])
    .meta({
      description:
        'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
    })
    .exactOptional(),
  primary_role: z
    .string()
    .max(255)
    .meta({ description: 'A predefined role code or custom role text.' })
    .exactOptional(),
  planned_activities: z
    .array(PlannedActivitiesEnumSchema)
    .max(6)
    .meta({ description: 'Predefined activity codes selected by the user.' })
    .exactOptional(),
  data_types: z
    .array(z.string().min(1).max(255))
    .max(6)
    .meta({ description: 'Predefined data type codes and optionally one custom value.' })
    .exactOptional(),
  discovery_source: z
    .string()
    .max(255)
    .meta({ description: 'A predefined discovery source code or custom text.' })
    .exactOptional(),
})

export type PatchedUserRequest = z.infer<typeof PatchedUserRequestSchema>

export const PatchedWebhookWriteRequestSchema = z.object({
  target_url: z.url().min(1).max(8192).exactOptional(),
  description: z.string().max(128).exactOptional(),
  content_type: WebhookContentTypeSchema.exactOptional(),
  secret: z.string().max(64).exactOptional(),
  is_active: z.boolean().exactOptional(),
  enable_ssl: z.boolean().exactOptional(),
  events: z.array(EventsEnumSchema).meta({ writeOnly: true }).exactOptional(),
})

export type PatchedWebhookWriteRequest = z.infer<typeof PatchedWebhookWriteRequestSchema>

export const PluginsSchema = z.object({ ANALYTICS: z.boolean(), MODELS: z.boolean() })

export type Plugins = z.infer<typeof PluginsSchema>

export const ProjectFileRequestSchema = z.object({ project_file: z.file() })

export type ProjectFileRequest = z.infer<typeof ProjectFileRequestSchema>

export const ProjectWriteRequestSchema = z.object({
  name: z.string().min(1).max(256),
  labels: z.array(PatchedLabelRequestSchema).default([]).meta({ writeOnly: true }).exactOptional(),
  owner_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
  assignee_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
  bug_tracker: z.string().max(2000).exactOptional(),
  target_storage: StorageRequestSchema.meta({ writeOnly: true }).exactOptional(),
  source_storage: StorageRequestSchema.meta({ writeOnly: true }).exactOptional(),
})

export type ProjectWriteRequest = z.infer<typeof ProjectWriteRequestSchema>

export const QualityReportConfusionMatrixAxesSchema = z.object({
  cols: z.string(),
  rows: z.string(),
})

export type QualityReportConfusionMatrixAxes = z.infer<
  typeof QualityReportConfusionMatrixAxesSchema
>

export const QualityReportTargetMetricSummaryMetricEnumSchema = z
  .enum(['accuracy', 'precision', 'recall', 'jaccard_index', 'dice'])
  .meta({
    description:
      '* `accuracy` - accuracy\n* `precision` - precision\n* `recall` - recall\n* `jaccard_index` - jaccard_index\n* `dice` - dice',
  })

export type QualityReportTargetMetricSummaryMetricEnum = z.infer<
  typeof QualityReportTargetMetricSummaryMetricEnumSchema
>

export const QualityReportTargetMetricValuesSchema = z.object({
  micro: z.number().nullable(),
  mean: z.number().nullable(),
  label: z.number().nullable(),
})

export type QualityReportTargetMetricValues = z.infer<typeof QualityReportTargetMetricValuesSchema>

export const QualityReportTargetMetricSummarySchema = z.object({
  metric: QualityReportTargetMetricSummaryMetricEnumSchema,
  aggregation: AggregationEnumSchema,
  values: QualityReportTargetMetricValuesSchema,
  worst_labels: z.array(z.string()),
})

export type QualityReportTargetMetricSummary = z.infer<
  typeof QualityReportTargetMetricSummarySchema
>

export const QualityReportConfusionMatrixSchema = z.object({
  labels: z.array(z.string()),
  rows: z.array(z.array(z.int())),
  axes: QualityReportConfusionMatrixAxesSchema,
  precision: z.array(z.number()).nullable(),
  recall: z.array(z.number()).nullable(),
  accuracy: z.array(z.number()).nullable(),
  jaccard_index: z.array(z.number()).nullable(),
  dice: z.array(z.number()).nullable(),
  target_metric_summary: QualityReportTargetMetricSummarySchema,
})

export type QualityReportConfusionMatrix = z.infer<typeof QualityReportConfusionMatrixSchema>

export const QualityReportCreateRequestSchema = z.object({
  task_id: z.int().meta({ writeOnly: true }).exactOptional(),
  project_id: z.int().meta({ writeOnly: true }).exactOptional(),
})

export type QualityReportCreateRequest = z.infer<typeof QualityReportCreateRequestSchema>

export const QualityRequirementSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  settings_id: z.int().exactOptional(),
  task_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  project_id: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  name: z.string().max(250).exactOptional(),
  is_base: z.boolean().meta({ readOnly: true }).exactOptional(),
  sort_order: z.int().min(-2147483648).max(2147483647).exactOptional(),
  filter: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  annotation_type: z
    .xor([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .exactOptional(),
  metric: z
    .xor([QualityTargetMetricSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    })
    .exactOptional(),
  required_score: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        'Defines the minimal quality requirements in terms of the selected target metric.',
    })
    .exactOptional(),
  parent_requirement: z
    .int()
    .nullable()
    .meta({
      description:
        'The parent requirement. Child requirements inherit comparison settings from it.',
    })
    .exactOptional(),
  effective: z.object({}).meta({ readOnly: true }).exactOptional(),
  similarity_metric: z
    .xor([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    })
    .exactOptional(),
  iou_threshold: z
    .xor([z.number().min(0).max(1), SimilarityThresholdPolicySchema])
    .nullable()
    .meta({
      description:
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    })
    .exactOptional(),
  oks_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
    })
    .exactOptional(),
  boundary_f_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
    })
    .exactOptional(),
  boundary_f_tolerance: z
    .number()
    .min(0)
    .nullable()
    .meta({
      description:
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
    })
    .exactOptional(),
  point_size: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
    })
    .exactOptional(),
  point_size_base: z
    .xor([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    })
    .exactOptional(),
  line_thickness: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
    })
    .exactOptional(),
  match_orientation: z
    .boolean()
    .nullable()
    .meta({ description: 'Enables or disables polyline orientation comparison' })
    .exactOptional(),
  line_orientation_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
    })
    .exactOptional(),
  match_groups: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
    })
    .exactOptional(),
  group_match_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
    })
    .exactOptional(),
  check_covered_annotations: z
    .boolean()
    .nullable()
    .meta({
      description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
    })
    .exactOptional(),
  object_visibility_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
    })
    .exactOptional(),
  panoptic_comparison: z
    .boolean()
    .nullable()
    .meta({ description: 'Use only the visible part of the masks and polygons in comparisons\n' })
    .exactOptional(),
  attribute_comparison: AttributeComparisonSchema.nullable()
    .meta({
      description:
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    })
    .exactOptional(),
  created_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  updated_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type QualityRequirement = z.infer<typeof QualityRequirementSchema>

type QualityRequirementBulkCreateNodeRequestType = {
  name: string
  sort_order?: number
  filter?: string
  enabled?: boolean
  annotation_type?:
    | z.infer<typeof AnnotationTypeEnumSchema>
    | z.infer<typeof BlankEnumSchema>
    | z.infer<typeof NullEnumSchema>
  metric?: z.infer<typeof QualityTargetMetricSchema> | z.infer<typeof NullEnumSchema>
  required_score?: number | null
  parent_requirement?: number | null
  similarity_metric?:
    | z.infer<typeof SimilarityMetricEnumSchema>
    | z.infer<typeof BlankEnumSchema>
    | z.infer<typeof NullEnumSchema>
  iou_threshold?: number | z.infer<typeof SimilarityThresholdPolicyRequestSchema>
  oks_threshold?: number | null
  boundary_f_threshold?: number | null
  boundary_f_tolerance?: number | null
  point_size?: number | null
  point_size_base?:
    | z.infer<typeof QualityPointSizeBaseSchema>
    | z.infer<typeof BlankEnumSchema>
    | z.infer<typeof NullEnumSchema>
  line_thickness?: number | null
  match_orientation?: boolean | null
  line_orientation_threshold?: number | null
  match_groups?: boolean | null
  group_match_threshold?: number | null
  check_covered_annotations?: boolean | null
  object_visibility_threshold?: number | null
  panoptic_comparison?: boolean | null
  attribute_comparison?: z.infer<typeof AttributeComparisonRequestSchema>
  children?: QualityRequirementBulkCreateNodeRequestType[]
}

export const QualityRequirementBulkCreateNodeRequestSchema: z.ZodType<QualityRequirementBulkCreateNodeRequestType> =
  z.object({
    name: z.string().min(1).max(250),
    sort_order: z.int().min(-2147483648).max(2147483647).exactOptional(),
    filter: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
    annotation_type: z
      .xor([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])
      .nullable()
      .exactOptional(),
    metric: z
      .xor([QualityTargetMetricSchema, NullEnumSchema])
      .nullable()
      .meta({
        description:
          'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
      })
      .exactOptional(),
    required_score: z
      .number()
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          'Defines the minimal quality requirements in terms of the selected target metric.',
      })
      .exactOptional(),
    parent_requirement: z
      .int()
      .nullable()
      .meta({
        description:
          'Required for root requirements and forbidden for nested requirements. Must identify an existing requirement from the selected quality settings.',
      })
      .exactOptional(),
    similarity_metric: z
      .xor([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])
      .nullable()
      .meta({
        description:
          "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
      })
      .exactOptional(),
    iou_threshold: z
      .xor([z.number().min(0).max(1), SimilarityThresholdPolicyRequestSchema])
      .nullable()
      .meta({
        description:
          "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
      })
      .exactOptional(),
    oks_threshold: z
      .number()
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      })
      .exactOptional(),
    boundary_f_threshold: z
      .number()
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      })
      .exactOptional(),
    boundary_f_tolerance: z
      .number()
      .min(0)
      .nullable()
      .meta({
        description:
          "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      })
      .exactOptional(),
    point_size: z
      .number()
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      })
      .exactOptional(),
    point_size_base: z
      .xor([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])
      .nullable()
      .meta({
        description:
          'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
      })
      .exactOptional(),
    line_thickness: z
      .number()
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      })
      .exactOptional(),
    match_orientation: z
      .boolean()
      .nullable()
      .meta({ description: 'Enables or disables polyline orientation comparison' })
      .exactOptional(),
    line_orientation_threshold: z
      .number()
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      })
      .exactOptional(),
    match_groups: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      })
      .exactOptional(),
    group_match_threshold: z
      .number()
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      })
      .exactOptional(),
    check_covered_annotations: z
      .boolean()
      .nullable()
      .meta({
        description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
      })
      .exactOptional(),
    object_visibility_threshold: z
      .number()
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      })
      .exactOptional(),
    panoptic_comparison: z
      .boolean()
      .nullable()
      .meta({ description: 'Use only the visible part of the masks and polygons in comparisons\n' })
      .exactOptional(),
    attribute_comparison: AttributeComparisonRequestSchema.nullable()
      .meta({
        description:
          'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
      })
      .exactOptional(),
    children: z
      .array(z.lazy(() => QualityRequirementBulkCreateNodeRequestSchema))
      .meta({
        description:
          'Nested requirements to create. Their parent is determined by their position in the hierarchy.',
      })
      .exactOptional(),
  })

export type QualityRequirementBulkCreateNodeRequest = z.infer<
  typeof QualityRequirementBulkCreateNodeRequestSchema
>

export const QualityRequirementBulkCreateRequestSchema = z.object({
  settings_id: z.int(),
  requirements: z.array(QualityRequirementBulkCreateNodeRequestSchema),
})

export type QualityRequirementBulkCreateRequest = z.infer<
  typeof QualityRequirementBulkCreateRequestSchema
>

export const QualityRequirementRequestSchema = z.object({
  settings_id: z.int().exactOptional(),
  name: z.string().min(1).max(250).exactOptional(),
  sort_order: z.int().min(-2147483648).max(2147483647).exactOptional(),
  filter: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  annotation_type: z
    .xor([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .exactOptional(),
  metric: z
    .xor([QualityTargetMetricSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    })
    .exactOptional(),
  required_score: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        'Defines the minimal quality requirements in terms of the selected target metric.',
    })
    .exactOptional(),
  parent_requirement: z
    .int()
    .nullable()
    .meta({
      description:
        'The parent requirement. Child requirements inherit comparison settings from it.',
    })
    .exactOptional(),
  similarity_metric: z
    .xor([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
    })
    .exactOptional(),
  iou_threshold: z
    .xor([z.number().min(0).max(1), SimilarityThresholdPolicyRequestSchema])
    .nullable()
    .meta({
      description:
        "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
    })
    .exactOptional(),
  oks_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
    })
    .exactOptional(),
  boundary_f_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
    })
    .exactOptional(),
  boundary_f_tolerance: z
    .number()
    .min(0)
    .nullable()
    .meta({
      description:
        "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
    })
    .exactOptional(),
  point_size: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
    })
    .exactOptional(),
  point_size_base: z
    .xor([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])
    .nullable()
    .meta({
      description:
        'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
    })
    .exactOptional(),
  line_thickness: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
    })
    .exactOptional(),
  match_orientation: z
    .boolean()
    .nullable()
    .meta({ description: 'Enables or disables polyline orientation comparison' })
    .exactOptional(),
  line_orientation_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
    })
    .exactOptional(),
  match_groups: z
    .boolean()
    .nullable()
    .meta({
      description:
        'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
    })
    .exactOptional(),
  group_match_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
    })
    .exactOptional(),
  check_covered_annotations: z
    .boolean()
    .nullable()
    .meta({
      description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
    })
    .exactOptional(),
  object_visibility_threshold: z
    .number()
    .min(0)
    .max(1)
    .nullable()
    .meta({
      description:
        "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
    })
    .exactOptional(),
  panoptic_comparison: z
    .boolean()
    .nullable()
    .meta({ description: 'Use only the visible part of the masks and polygons in comparisons\n' })
    .exactOptional(),
  attribute_comparison: AttributeComparisonRequestSchema.nullable()
    .meta({
      description:
        'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
    })
    .exactOptional(),
})

export type QualityRequirementRequest = z.infer<typeof QualityRequirementRequestSchema>

export const QualitySettingsRequestSchema = z.object({
  job_filter: z
    .string()
    .max(1024)
    .meta({
      description:
        "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
    })
    .exactOptional(),
  inherit: z
    .boolean()
    .meta({
      description:
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
    })
    .exactOptional(),
  max_validations_per_job: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
    })
    .exactOptional(),
  requirements: z.array(QualityRequirementListItemRequestSchema).exactOptional(),
})

export type QualitySettingsRequest = z.infer<typeof QualitySettingsRequestSchema>

export const RegisterSerializerExSchema = z.object({
  username: z.string().min(5).max(150),
  email: z.email().max(254).exactOptional(),
  first_name: z.string().max(150).exactOptional(),
  last_name: z.string().max(150).exactOptional(),
  email_verification_required: z.boolean().meta({ readOnly: true }).exactOptional(),
  key: z.string().nullable().meta({ readOnly: true }).exactOptional(),
})

export type RegisterSerializerEx = z.infer<typeof RegisterSerializerExSchema>

export const RegisterSerializerExRequestSchema = z.object({
  username: z.string().min(5).max(150),
  email: z.email().min(1).max(254).exactOptional(),
  password1: z.string().min(8).max(256).meta({ writeOnly: true }),
  password2: z.string().min(8).max(256).meta({ writeOnly: true }),
  first_name: z.string().min(1).max(150).exactOptional(),
  last_name: z.string().min(1).max(150).exactOptional(),
})

export type RegisterSerializerExRequest = z.infer<typeof RegisterSerializerExRequestSchema>

export const RestAuthDetailSchema = z.object({
  detail: z.string().meta({ readOnly: true }).exactOptional(),
})

export type RestAuthDetail = z.infer<typeof RestAuthDetailSchema>

export const RqStatusStateEnumSchema = z
  .enum(['Queued', 'Started', 'Finished', 'Failed'])
  .meta({
    description:
      '* `Queued` - Queued\n* `Started` - Started\n* `Finished` - Finished\n* `Failed` - Failed',
  })

export type RqStatusStateEnum = z.infer<typeof RqStatusStateEnumSchema>

export const RqStatusSchema = z.object({
  state: RqStatusStateEnumSchema,
  message: z.string().default('').exactOptional(),
  progress: z.number().max(100).default(0).exactOptional(),
})

export type RqStatus = z.infer<typeof RqStatusSchema>

export const TaskFileRequestSchema = z.object({ task_file: z.file() })

export type TaskFileRequest = z.infer<typeof TaskFileRequestSchema>

export const TaskValidationLayoutReadSchema = z.object({
  mode: z
    .xor([ValidationModeSchema, NullEnumSchema])
    .nullable()
    .meta({ readOnly: true })
    .exactOptional(),
  frames_per_job_count: z.int().nullable().meta({ readOnly: true }).exactOptional(),
  validation_frames: z
    .array(z.int().min(0))
    .meta({ description: 'The list of frame ids to be used for validation\n' })
    .exactOptional(),
  disabled_frames: z
    .array(z.int().min(0))
    .meta({ description: 'The list of frame ids excluded from validation\n' })
    .exactOptional(),
  honeypot_count: z.int().min(0).exactOptional(),
  honeypot_frames: z
    .array(z.int().min(0))
    .meta({ description: 'The list of frame ids for all honeypots in the task\n' })
    .exactOptional(),
  honeypot_real_frames: z
    .array(z.int().min(0))
    .meta({
      description: 'The list of real (validation) frame ids for all honeypots in the task\n',
    })
    .exactOptional(),
})

export type TaskValidationLayoutRead = z.infer<typeof TaskValidationLayoutReadSchema>

export const TaskWriteRequestSchema = z.object({
  name: z.string().min(1).max(256),
  project_id: z.int().nullable().exactOptional(),
  owner_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
  assignee_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
  bug_tracker: z.string().max(2000).exactOptional(),
  overlap: z.int().min(0).max(2147483647).nullable().exactOptional(),
  segment_size: z.int().min(0).max(2147483647).exactOptional(),
  labels: z.array(PatchedLabelRequestSchema).exactOptional(),
  subset: z.string().max(64).exactOptional(),
  target_storage: StorageRequestSchema.exactOptional(),
  source_storage: StorageRequestSchema.exactOptional(),
  initial_replicas: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        'The number of replica jobs for each annotation job. Configured at task creation',
    })
    .exactOptional(),
  consensus_replicas: z
    .int()
    .min(0)
    .meta({
      description:
        "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
      deprecated: true,
      writeOnly: true,
    })
    .exactOptional(),
})

export type TaskWriteRequest = z.infer<typeof TaskWriteRequestSchema>

export const TokenSchema = z
  .object({ key: z.string().max(40) })
  .meta({ description: 'Serializer for Token model.' })

export type Token = z.infer<typeof TokenSchema>

export const WebhookWriteRequestSchema = z.object({
  target_url: z.url().min(1).max(8192),
  description: z.string().max(128).exactOptional(),
  type: WebhookTypeSchema,
  content_type: WebhookContentTypeSchema.exactOptional(),
  secret: z.string().max(64).exactOptional(),
  is_active: z.boolean().exactOptional(),
  enable_ssl: z.boolean().exactOptional(),
  project_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
  events: z.array(EventsEnumSchema).meta({ writeOnly: true }),
})

export type WebhookWriteRequest = z.infer<typeof WebhookWriteRequestSchema>

export const AccessTokenAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    "To authenticate using an API Access token, you need to include\nthe 'Authentication' header with the 'Bearer ' prefix\n\nAn API Access token has to be issued in the user profile section of the UI or\nvia the /auth/access_tokens API before this authentication method can be used.\n",
}
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const CsrfAuthSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'csrftoken',
  description:
    "A CSRF protection token. Can be received in the 'csrftoken' cookie in the\nserver response on the /api/auth/login endpoint. The 'Origin' header\nmust also be specified in the request.\n",
}
export const CsrfHeaderAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'X-CSRFToken',
  description:
    "A CSRF protection token. Can be received in the 'csrftoken' cookie in the\nserver response on the /api/auth/login endpoint. The 'Origin' header\nmust also be specified in the request.\n",
}
export const SessionAuthSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'sessionid' }
export const TokenAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description:
    'Deprecated.\n\nYou can obtain an API key (the token) from the server response on\nthe /api/auth/login/ endpoint.\n',
  'x-token-prefix': 'Token',
}

export const postApiAssetsHandler = defineHandler({
  form: z.object({
    guide_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    file: z.file().meta({ writeOnly: true }),
  }),
  response: AssetReadSchema,
})

export const getApiAssetsUuidHandler = defineHandler({ param: z.object({ uuid: z.uuid() }) })

export const deleteApiAssetsUuidHandler = defineHandler({ param: z.object({ uuid: z.uuid() }) })

export const getApiAuthAccessTokensHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    name: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    read_only: z.stringbool().exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: PaginatedAccessTokenReadListSchema,
})

export const postApiAuthAccessTokensHandler = defineHandler({
  json: AccessTokenWriteRequestSchema,
  response: AccessTokenReadSchema,
})

export const getApiAuthAccessTokensIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AccessTokenReadSchema,
})

export const deleteApiAuthAccessTokensIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiAuthAccessTokensIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedAccessTokenWriteRequestSchema,
  response: AccessTokenReadSchema,
})

export const getApiAuthAccessTokensSelfHandler = defineHandler({ response: AccessTokenReadSchema })

export const postApiAuthLoginHandler = defineHandler({
  json: LoginSerializerExRequestSchema,
  response: TokenSchema,
})

export const postApiAuthLogoutHandler = defineHandler({ response: RestAuthDetailSchema })

export const postApiAuthPasswordChangeHandler = defineHandler({
  json: PasswordChangeRequestSchema,
  response: RestAuthDetailSchema,
})

export const postApiAuthPasswordResetHandler = defineHandler({
  json: PasswordResetSerializerExRequestSchema,
  response: RestAuthDetailSchema,
})

export const postApiAuthPasswordResetConfirmHandler = defineHandler({
  json: PasswordResetConfirmRequestSchema,
  response: RestAuthDetailSchema,
})

export const postApiAuthRegisterHandler = defineHandler({
  json: RegisterSerializerExRequestSchema,
  response: RegisterSerializerExSchema,
})

export const getApiAuthRulesHandler = defineHandler({})

export const getApiCloudstoragesHandler = defineHandler({
  query: z.object({
    credentials_type: z
      .enum([
        'KEY_SECRET_KEY_PAIR',
        'ACCOUNT_NAME_TOKEN_PAIR',
        'KEY_FILE_PATH',
        'ANONYMOUS_ACCESS',
        'CONNECTION_STRING',
      ])
      .exactOptional(),
    filter: z.string().exactOptional(),
    name: z.string().exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    owner: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    provider_type: z
      .enum(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE'])
      .exactOptional(),
    resource: z.string().exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedCloudStorageReadListSchema,
})

export const postApiCloudstoragesHandler = defineHandler({
  query: z.object({
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  form: z.object({
    provider_type: ProviderTypeEnumSchema,
    resource: z.string().min(1).max(222),
    display_name: z.string().min(1).max(63),
    owner: BasicUserRequestSchema.exactOptional(),
    credentials_type: CredentialsTypeEnumSchema,
    session_token: z.string().max(440).exactOptional(),
    account_name: z.string().max(24).exactOptional(),
    key: z.string().max(40).exactOptional(),
    secret_key: z.string().max(64).exactOptional(),
    connection_string: z.string().max(1024).exactOptional(),
    key_file: z.file().exactOptional(),
    specific_attributes: z.string().max(1024).exactOptional(),
    description: z.string().exactOptional(),
    manifests: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().min(1).max(1024)),
      )
      .default([])
      .exactOptional(),
  }),
  json: CloudStorageWriteRequestSchema,
  response: CloudStorageReadSchema,
})

export const getApiCloudstoragesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CloudStorageReadSchema,
})

export const deleteApiCloudstoragesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiCloudstoragesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z.object({
    provider_type: ProviderTypeEnumSchema.exactOptional(),
    resource: z.string().min(1).max(222).exactOptional(),
    display_name: z.string().min(1).max(63).exactOptional(),
    owner: BasicUserRequestSchema.exactOptional(),
    credentials_type: CredentialsTypeEnumSchema.exactOptional(),
    session_token: z.string().max(440).exactOptional(),
    account_name: z.string().max(24).exactOptional(),
    key: z.string().max(40).exactOptional(),
    secret_key: z.string().max(64).exactOptional(),
    connection_string: z.string().max(1024).exactOptional(),
    key_file: z.file().exactOptional(),
    specific_attributes: z.string().max(1024).exactOptional(),
    description: z.string().exactOptional(),
    manifests: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().min(1).max(1024)),
      )
      .default([])
      .exactOptional(),
  }),
  json: PatchedCloudStorageWriteRequestSchema,
  response: CloudStorageReadSchema,
})

export const getApiCloudstoragesIdActionsHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string(),
})

export const getApiCloudstoragesIdContentV2Handler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    manifest_path: z.string().exactOptional(),
    next_token: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    prefix: z.string().exactOptional(),
  }),
  response: CloudStorageContentSchema,
})

export const getApiCloudstoragesIdPreviewHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiCloudstoragesIdStatusHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.enum(['AVAILABLE', 'NOT_FOUND', 'FORBIDDEN']),
})

export const getApiCommentsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    frame_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    issue_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    job_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    owner: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedCommentReadListSchema,
})

export const postApiCommentsHandler = defineHandler({
  query: z.object({
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  json: CommentWriteRequestSchema,
  response: CommentReadSchema,
})

export const getApiCommentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CommentReadSchema,
})

export const deleteApiCommentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiCommentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedCommentWriteRequestSchema,
  response: CommentReadSchema,
})

export const postApiConsensusMergesHandler = defineHandler({
  json: ConsensusMergeCreateRequestSchema,
  response: RqIdSchema,
})

export const getApiConsensusSettingsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    task_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedConsensusSettingsListSchema,
})

export const getApiConsensusSettingsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ConsensusSettingsSchema,
})

export const patchApiConsensusSettingsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedConsensusSettingsRequestSchema,
  response: ConsensusSettingsSchema,
})

export const getApiEventsHandler = defineHandler({
  query: z.object({
    action: z.literal('download').exactOptional(),
    filename: z.string().exactOptional(),
    from: z.iso.datetime({ offset: true }).exactOptional(),
    job_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    query_id: z.string().exactOptional(),
    task_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    to: z.iso.datetime({ offset: true }).exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postApiEventsHandler = defineHandler({
  query: z.object({
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  json: ClientEventsRequestSchema,
  response: ClientEventsSchema,
})

export const postApiEventsExportHandler = defineHandler({
  query: z.object({
    cloud_storage_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    from: z.iso.datetime({ offset: true }).exactOptional(),
    job_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    location: z.enum(['cloud_storage', 'local']).exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    task_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    to: z.iso.datetime({ offset: true }).exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: RqIdSchema,
})

export const getApiGrowthHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: PaginatedUserGrowthDataListSchema,
})

export const getApiGrowthIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: UserGrowthDataSchema,
})

export const patchApiGrowthIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: PatchedUserGrowthDataRequestSchema,
  response: UserGrowthDataSchema,
})

export const postApiGuidesHandler = defineHandler({
  json: AnnotationGuideWriteRequestSchema,
  response: AnnotationGuideReadSchema,
})

export const getApiGuidesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AnnotationGuideReadSchema,
})

export const deleteApiGuidesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiGuidesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedAnnotationGuideWriteRequestSchema,
  response: AnnotationGuideReadSchema,
})

export const getApiInvitationsHandler = defineHandler({
  query: z.object({
    accepted: z.stringbool().exactOptional(),
    filter: z.string().exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    owner: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedInvitationReadListSchema,
})

export const postApiInvitationsHandler = defineHandler({
  query: z.object({
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  json: InvitationWriteRequestSchema,
  response: InvitationReadSchema,
})

export const getApiInvitationsKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: InvitationReadSchema,
})

export const deleteApiInvitationsKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
})

export const postApiInvitationsKeyAcceptHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: AcceptInvitationReadSchema,
})

export const postApiInvitationsKeyDeclineHandler = defineHandler({
  param: z.object({ key: z.string() }),
})

export const postApiInvitationsKeyResendHandler = defineHandler({
  param: z.object({ key: z.string() }),
})

export const getApiIssuesHandler = defineHandler({
  query: z.object({
    assignee: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    frame_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    job_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    owner: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resolved: z.stringbool().exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    task_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedIssueReadListSchema,
})

export const postApiIssuesHandler = defineHandler({
  query: z.object({
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  json: IssueWriteRequestSchema,
  response: IssueReadSchema,
})

export const getApiIssuesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: IssueReadSchema,
})

export const deleteApiIssuesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiIssuesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedIssueWriteRequestSchema,
  response: IssueReadSchema,
})

export const getApiJobsHandler = defineHandler({
  query: z.object({
    assignee: z.string().exactOptional(),
    dimension: z.enum(['1d', '2d', '3d']).exactOptional(),
    filter: z.string().exactOptional(),
    media_type: z.enum(['image', 'point_cloud', 'audio']).exactOptional(),
    mode: z.enum(['annotation', 'interpolation']).exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parent_job_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_name: z.string().exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    stage: z.enum(['annotation', 'validation', 'acceptance']).exactOptional(),
    state: z.enum(['new', 'in progress', 'completed', 'rejected']).exactOptional(),
    task_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    task_name: z.string().exactOptional(),
    type: z.enum(['annotation', 'ground_truth', 'replica']).exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedJobReadListSchema,
})

export const postApiJobsHandler = defineHandler({
  json: JobWriteRequestSchema,
  response: JobReadSchema,
})

export const getApiJobsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: JobReadSchema,
})

export const deleteApiJobsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiJobsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedJobWriteRequestSchema,
  response: JobReadSchema,
})

export const getApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    action: z.string().exactOptional(),
    cloud_storage_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    format: z.string().exactOptional(),
    location: z.enum(['cloud_storage', 'local']).exactOptional(),
  }),
  response: LabeledDataSchema,
})

export const putApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z.object({
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            frame: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
          }),
        ),
      )
      .default([])
      .exactOptional(),
    shapes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            type: ShapeTypeSchema,
            occluded: z.stringbool().default(false).exactOptional(),
            outside: z.stringbool().default(false).exactOptional(),
            z_order: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .default(0)
              .exactOptional(),
            rotation: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(360),
              )
              .default(0)
              .exactOptional(),
            points: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                ),
              )
              .exactOptional(),
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            frame: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
            score: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(1),
              )
              .default(1)
              .exactOptional(),
            elements: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    type: ShapeTypeSchema,
                    occluded: z.stringbool().default(false).exactOptional(),
                    outside: z.stringbool().default(false).exactOptional(),
                    z_order: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .default(0)
                      .exactOptional(),
                    rotation: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0).max(360),
                      )
                      .default(0)
                      .exactOptional(),
                    points: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .exactOptional(),
                    id: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    label_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    group: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(0),
                          )
                          .nullable()
                          .default(0),
                      )
                      .exactOptional(),
                    source: z.string().min(1).default('manual').exactOptional(),
                    frame: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    attributes: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            spec_id: z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            value: z.string().max(4096),
                          }),
                        ),
                      )
                      .default([])
                      .exactOptional(),
                    score: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0).max(1),
                      )
                      .default(1)
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
          }),
        ),
      )
      .default([])
      .exactOptional(),
    tracks: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            frame: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
            shapes: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  type: ShapeTypeSchema,
                  occluded: z.stringbool().default(false).exactOptional(),
                  outside: z.stringbool().default(false).exactOptional(),
                  z_order: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .default(0)
                    .exactOptional(),
                  rotation: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().min(0).max(360),
                    )
                    .default(0)
                    .exactOptional(),
                  points: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .exactOptional(),
                  attributes: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          spec_id: z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          ),
                          value: z.string().max(4096),
                        }),
                      ),
                    )
                    .default([])
                    .exactOptional(),
                  id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .nullable(),
                    )
                    .exactOptional(),
                  frame: z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  ),
                }),
              ),
            ),
            elements: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    id: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    label_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    group: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(0),
                          )
                          .nullable()
                          .default(0),
                      )
                      .exactOptional(),
                    source: z.string().min(1).default('manual').exactOptional(),
                    frame: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    attributes: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            spec_id: z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            value: z.string().max(4096),
                          }),
                        ),
                      )
                      .default([])
                      .exactOptional(),
                    shapes: z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          type: ShapeTypeSchema,
                          occluded: z.stringbool().default(false).exactOptional(),
                          outside: z.stringbool().default(false).exactOptional(),
                          z_order: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .default(0)
                            .exactOptional(),
                          rotation: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().min(0).max(360),
                            )
                            .default(0)
                            .exactOptional(),
                          points: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                              ),
                            )
                            .exactOptional(),
                          attributes: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z.object({
                                  spec_id: z.preprocess(
                                    (val) =>
                                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number().int(),
                                  ),
                                  value: z.string().max(4096),
                                }),
                              ),
                            )
                            .default([])
                            .exactOptional(),
                          id: z
                            .preprocess(
                              (val) => (val === 'null' ? null : val),
                              z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                )
                                .nullable(),
                            )
                            .exactOptional(),
                          frame: z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(0),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              )
              .exactOptional(),
          }),
        ),
      )
      .default([])
      .exactOptional(),
    intervals: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
            score: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(1),
              )
              .default(1)
              .exactOptional(),
            start: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              )
              .meta({ description: 'Must be within the task frame bounds.' }),
            stop: z.preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                )
                .nullable()
                .meta({
                  description:
                    'Exclusive interval end. May be one greater than the task stop frame.',
                }),
            ),
          }),
        ),
      )
      .default([])
      .exactOptional(),
  }),
  json: LabeledDataRequestSchema,
})

export const postApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    cloud_storage_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    format: z.string().exactOptional(),
    import_mode: z.enum(['append', 'replace']).default('replace').exactOptional(),
    location: z.enum(['cloud_storage', 'local']).exactOptional(),
    use_default_location: z.stringbool().default(true).exactOptional(),
  }),
  form: AnnotationFileRequestSchema,
  json: AnnotationFileRequestSchema,
  response: RqIdSchema,
})

export const deleteApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiJobsIdAnnotationsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ action: z.enum(['create', 'delete', 'update']) }),
  form: z.object({
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            frame: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
          }),
        ),
      )
      .default([])
      .exactOptional(),
    shapes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            type: ShapeTypeSchema,
            occluded: z.stringbool().default(false).exactOptional(),
            outside: z.stringbool().default(false).exactOptional(),
            z_order: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .default(0)
              .exactOptional(),
            rotation: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(360),
              )
              .default(0)
              .exactOptional(),
            points: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                ),
              )
              .exactOptional(),
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            frame: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
            score: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(1),
              )
              .default(1)
              .exactOptional(),
            elements: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    type: ShapeTypeSchema,
                    occluded: z.stringbool().default(false).exactOptional(),
                    outside: z.stringbool().default(false).exactOptional(),
                    z_order: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .default(0)
                      .exactOptional(),
                    rotation: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0).max(360),
                      )
                      .default(0)
                      .exactOptional(),
                    points: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .exactOptional(),
                    id: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    label_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    group: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(0),
                          )
                          .nullable()
                          .default(0),
                      )
                      .exactOptional(),
                    source: z.string().min(1).default('manual').exactOptional(),
                    frame: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    attributes: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            spec_id: z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            value: z.string().max(4096),
                          }),
                        ),
                      )
                      .default([])
                      .exactOptional(),
                    score: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0).max(1),
                      )
                      .default(1)
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
          }),
        ),
      )
      .default([])
      .exactOptional(),
    tracks: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            frame: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
            shapes: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  type: ShapeTypeSchema,
                  occluded: z.stringbool().default(false).exactOptional(),
                  outside: z.stringbool().default(false).exactOptional(),
                  z_order: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .default(0)
                    .exactOptional(),
                  rotation: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().min(0).max(360),
                    )
                    .default(0)
                    .exactOptional(),
                  points: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .exactOptional(),
                  attributes: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          spec_id: z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          ),
                          value: z.string().max(4096),
                        }),
                      ),
                    )
                    .default([])
                    .exactOptional(),
                  id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .nullable(),
                    )
                    .exactOptional(),
                  frame: z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  ),
                }),
              ),
            ),
            elements: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    id: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    label_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    group: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(0),
                          )
                          .nullable()
                          .default(0),
                      )
                      .exactOptional(),
                    source: z.string().min(1).default('manual').exactOptional(),
                    frame: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    attributes: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            spec_id: z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            value: z.string().max(4096),
                          }),
                        ),
                      )
                      .default([])
                      .exactOptional(),
                    shapes: z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          type: ShapeTypeSchema,
                          occluded: z.stringbool().default(false).exactOptional(),
                          outside: z.stringbool().default(false).exactOptional(),
                          z_order: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .default(0)
                            .exactOptional(),
                          rotation: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().min(0).max(360),
                            )
                            .default(0)
                            .exactOptional(),
                          points: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                              ),
                            )
                            .exactOptional(),
                          attributes: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z.object({
                                  spec_id: z.preprocess(
                                    (val) =>
                                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number().int(),
                                  ),
                                  value: z.string().max(4096),
                                }),
                              ),
                            )
                            .default([])
                            .exactOptional(),
                          id: z
                            .preprocess(
                              (val) => (val === 'null' ? null : val),
                              z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                )
                                .nullable(),
                            )
                            .exactOptional(),
                          frame: z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(0),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              )
              .exactOptional(),
          }),
        ),
      )
      .default([])
      .exactOptional(),
    intervals: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
            score: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(1),
              )
              .default(1)
              .exactOptional(),
            start: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              )
              .meta({ description: 'Must be within the task frame bounds.' }),
            stop: z.preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                )
                .nullable()
                .meta({
                  description:
                    'Exclusive interval end. May be one greater than the task stop frame.',
                }),
            ),
          }),
        ),
      )
      .default([])
      .exactOptional(),
  }),
  json: PatchedLabeledDataRequestSchema,
})

export const getApiJobsIdDataHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    quality: z.enum(['compressed', 'original']).exactOptional(),
    type: z.enum(['chunk', 'context_image', 'frame']),
  }),
  response: z.file(),
})

export const getApiJobsIdDataMetaHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DataMetaReadSchema,
})

export const patchApiJobsIdDataMetaHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedJobDataMetaWriteRequestSchema,
  response: DataMetaReadSchema,
})

export const postApiJobsIdDatasetExportHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    cloud_storage_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    format: z.string(),
    location: z.enum(['cloud_storage', 'local']).exactOptional(),
    save_images: z.stringbool().default(false).exactOptional(),
  }),
  response: RqIdSchema,
})

export const getApiJobsIdPreviewHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ prefer: z.string().exactOptional() }),
})

export const getApiJobsIdValidationLayoutHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: JobValidationLayoutReadSchema,
})

export const patchApiJobsIdValidationLayoutHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedJobValidationLayoutWriteRequestSchema,
  response: JobValidationLayoutReadSchema,
})

export const getApiLabelsHandler = defineHandler({
  query: z.object({
    color: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    job_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parent: z.string().exactOptional(),
    parent_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    task_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    type: z
      .enum([
        'any',
        'cuboid',
        'ellipse',
        'mask',
        'points',
        'polygon',
        'polyline',
        'rectangle',
        'skeleton',
        'interval',
        'tag',
      ])
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedLabelListSchema,
})

export const getApiLabelsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: LabelSchema,
})

export const deleteApiLabelsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiLabelsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedLabelRequestSchema,
  response: LabelSchema,
})

export const getApiLambdaFunctionsHandler = defineHandler({})

export const getApiLambdaFunctionsFuncIdHandler = defineHandler({
  param: z.object({ func_id: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) }),
  response: z.object({}),
})

export const postApiLambdaFunctionsFuncIdHandler = defineHandler({
  param: z.object({ func_id: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) }),
  json: OnlineFunctionCallRequestSchema,
})

export const getApiLambdaRequestsHandler = defineHandler({ response: z.array(FunctionCallSchema) })

export const postApiLambdaRequestsHandler = defineHandler({
  query: z.object({
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  json: FunctionCallRequestSchema,
  response: FunctionCallSchema,
})

export const getApiLambdaRequestsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: FunctionCallSchema,
})

export const deleteApiLambdaRequestsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getApiMembershipsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    role: z.enum(['worker', 'supervisor', 'maintainer', 'owner']).exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    user: z.string().exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedMembershipReadListSchema,
})

export const getApiMembershipsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: MembershipReadSchema,
})

export const deleteApiMembershipsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiMembershipsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedMembershipWriteRequestSchema,
  response: MembershipReadSchema,
})

export const getApiOrganizationsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    name: z.string().exactOptional(),
    owner: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: PaginatedOrganizationReadListSchema,
})

export const postApiOrganizationsHandler = defineHandler({
  json: OrganizationWriteRequestSchema,
  response: OrganizationReadSchema,
})

export const getApiOrganizationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: OrganizationReadSchema,
})

export const deleteApiOrganizationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiOrganizationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedOrganizationWriteRequestSchema,
  response: OrganizationReadSchema,
})

export const getApiProjectsHandler = defineHandler({
  query: z.object({
    assignee: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    name: z.string().exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    owner: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    status: z.enum(['annotation', 'validation', 'completed']).exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedProjectReadListSchema,
})

export const postApiProjectsHandler = defineHandler({
  query: z.object({
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  json: ProjectWriteRequestSchema,
  response: ProjectReadSchema,
})

export const getApiProjectsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ProjectReadSchema,
})

export const deleteApiProjectsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiProjectsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedProjectWriteRequestSchema,
  response: ProjectReadSchema,
})

export const postApiProjectsIdBackupExportHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    cloud_storage_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    lightweight: z.stringbool().default(true).exactOptional(),
    location: z.enum(['cloud_storage', 'local']).exactOptional(),
  }),
  response: RqIdSchema,
})

export const postApiProjectsIdDatasetIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    cloud_storage_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    format: z.string().exactOptional(),
    location: z.enum(['cloud_storage', 'local']).exactOptional(),
  }),
  form: DatasetFileRequestSchema,
  json: DatasetFileRequestSchema,
  response: RqIdSchema,
})

export const postApiProjectsIdDatasetExportHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    cloud_storage_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    format: z.string(),
    location: z.enum(['cloud_storage', 'local']).exactOptional(),
    save_images: z.stringbool().default(false).exactOptional(),
  }),
  response: RqIdSchema,
})

export const getApiProjectsIdPreviewHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ prefer: z.string().exactOptional() }),
})

export const postApiProjectsBackupIndexHandler = defineHandler({
  query: z.object({
    cloud_storage_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    location: z.enum(['cloud_storage', 'local']).default('local').exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  form: ProjectFileRequestSchema,
  json: ProjectFileRequestSchema,
  response: RqIdSchema,
})

export const getApiQualityConflictsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    frame: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    job_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    report_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    severity: z.literal('error').exactOptional(),
    sort: z.string().exactOptional(),
    task_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    type: z
      .enum([
        'missing_annotation',
        'extra_annotation',
        'mismatching_label',
        'mismatching_direction',
        'mismatching_attributes',
        'mismatching_groups',
        'covered_annotation',
      ])
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedAnnotationConflictListSchema,
})

export const getApiQualityReportsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    include_legacy: z.stringbool().default(false).exactOptional(),
    job_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parent_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    target: z.enum(['job', 'project', 'task']).exactOptional(),
    task_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedQualityReportListSchema,
})

export const postApiQualityReportsHandler = defineHandler({
  query: z.object({ rq_id: z.string().exactOptional() }),
  json: QualityReportCreateRequestSchema,
  response: z.union([QualityReportSchema, RqIdSchema]),
})

export const getApiQualityReportsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: QualityReportSchema,
})

export const getApiQualityReportsIdConfusionHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.file(),
})

export const getApiQualityReportsIdConfusionMatrixHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    format: z.enum(['csv', 'json']).default('json').exactOptional(),
    requirement: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: QualityReportConfusionMatrixSchema,
})

export const getApiQualityReportsIdDataHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ format: z.literal('json').default('json').exactOptional() }),
  response: z.file(),
})

export const getApiQualitySettingsHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    inherit: z.stringbool().exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parent_type: z.enum(['project', 'task']).exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    task_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedQualitySettingsListSchema,
})

export const getApiQualitySettingsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: QualitySettingsSchema,
})

export const putApiQualitySettingsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: QualitySettingsRequestSchema,
  response: QualitySettingsSchema,
})

export const patchApiQualitySettingsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedQualitySettingsRequestSchema,
  response: QualitySettingsSchema,
})

export const getApiQualitySettingsRequirementsHandler = defineHandler({
  query: z.object({
    annotation_type: z
      .enum([
        'tag',
        'rectangle',
        'skeleton',
        'skeleton_keypoint',
        'points',
        'polyline',
        'mask',
        'polygon',
        'ellipse',
      ])
      .exactOptional(),
    enabled: z.stringbool().exactOptional(),
    filter: z.string().exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    settings_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    task_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedQualityRequirementListItemListSchema,
})

export const postApiQualitySettingsRequirementsHandler = defineHandler({
  json: QualityRequirementRequestSchema,
  response: QualityRequirementSchema,
})

export const getApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: QualityRequirementSchema,
})

export const putApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: QualityRequirementRequestSchema,
  response: QualityRequirementSchema,
})

export const deleteApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiQualitySettingsRequirementsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedQualityRequirementRequestSchema,
  response: QualityRequirementSchema,
})

export const postApiQualitySettingsRequirementsBulkHandler = defineHandler({
  json: QualityRequirementBulkCreateRequestSchema,
  response: z.array(QualityRequirementSchema),
})

export const getApiRequestsHandler = defineHandler({
  query: z.object({
    action: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    format: z.string().exactOptional(),
    job_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    status: z.enum(['queued', 'started', 'failed', 'finished']).exactOptional(),
    subresource: z.string().exactOptional(),
    target: z.string().exactOptional(),
    task_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PaginatedRequestListSchema,
})

export const getApiRequestsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RequestSchema,
})

export const postApiRequestsIdCancelHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getApiSchemaIndexHandler = defineHandler({
  query: z.object({
    lang: z
      .enum([
        'af',
        'ar',
        'ar-dz',
        'ast',
        'az',
        'be',
        'bg',
        'bn',
        'br',
        'bs',
        'ca',
        'ckb',
        'cs',
        'cy',
        'da',
        'de',
        'dsb',
        'el',
        'en',
        'en-au',
        'en-gb',
        'eo',
        'es',
        'es-ar',
        'es-co',
        'es-mx',
        'es-ni',
        'es-ve',
        'et',
        'eu',
        'fa',
        'fi',
        'fr',
        'fy',
        'ga',
        'gd',
        'gl',
        'he',
        'hi',
        'hr',
        'hsb',
        'hu',
        'hy',
        'ia',
        'id',
        'ig',
        'io',
        'is',
        'it',
        'ja',
        'ka',
        'kab',
        'kk',
        'km',
        'kn',
        'ko',
        'ky',
        'lb',
        'lt',
        'lv',
        'mk',
        'ml',
        'mn',
        'mr',
        'ms',
        'my',
        'nb',
        'ne',
        'nl',
        'nn',
        'os',
        'pa',
        'pl',
        'pt',
        'pt-br',
        'ro',
        'ru',
        'sk',
        'sl',
        'sq',
        'sr',
        'sr-latn',
        'sv',
        'sw',
        'ta',
        'te',
        'tg',
        'th',
        'tk',
        'tr',
        'tt',
        'udm',
        'ug',
        'uk',
        'ur',
        'uz',
        'vi',
        'zh-hans',
        'zh-hant',
      ])
      .exactOptional(),
    scheme: z.enum(['json', 'yaml']).exactOptional(),
  }),
  response: z.object({}),
})

export const getApiServerAboutHandler = defineHandler({ response: AboutSchema })

export const getApiServerAnnotationFormatsHandler = defineHandler({
  response: DatasetFormatsSchema,
})

export const getApiServerPluginsHandler = defineHandler({ response: PluginsSchema })

export const getApiServerShareHandler = defineHandler({
  query: z.object({ directory: z.string().exactOptional(), search: z.string().exactOptional() }),
  response: z.array(FileInfoSchema),
})

export const getApiTasksHandler = defineHandler({
  query: z.object({
    assignee: z.string().exactOptional(),
    dimension: z.enum(['1d', '2d', '3d']).exactOptional(),
    filter: z.string().exactOptional(),
    media_type: z.enum(['image', 'point_cloud', 'audio']).exactOptional(),
    mode: z.enum(['annotation', 'interpolation']).exactOptional(),
    name: z.string().exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    owner: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_name: z.string().exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    status: z.enum(['annotation', 'validation', 'completed']).exactOptional(),
    subset: z.string().exactOptional(),
    tracker_link: z.string().exactOptional(),
    validation_mode: z.enum(['gt', 'gt_pool']).exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedTaskReadListSchema,
})

export const postApiTasksHandler = defineHandler({
  query: z.object({
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  json: TaskWriteRequestSchema,
  response: TaskReadSchema,
})

export const getApiTasksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TaskReadSchema,
})

export const deleteApiTasksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiTasksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedTaskWriteRequestSchema,
  response: TaskReadSchema,
})

export const getApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: LabeledDataSchema,
})

export const putApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z.object({
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            frame: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
          }),
        ),
      )
      .default([])
      .exactOptional(),
    shapes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            type: ShapeTypeSchema,
            occluded: z.stringbool().default(false).exactOptional(),
            outside: z.stringbool().default(false).exactOptional(),
            z_order: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .default(0)
              .exactOptional(),
            rotation: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(360),
              )
              .default(0)
              .exactOptional(),
            points: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                ),
              )
              .exactOptional(),
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            frame: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
            score: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(1),
              )
              .default(1)
              .exactOptional(),
            elements: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    type: ShapeTypeSchema,
                    occluded: z.stringbool().default(false).exactOptional(),
                    outside: z.stringbool().default(false).exactOptional(),
                    z_order: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .default(0)
                      .exactOptional(),
                    rotation: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0).max(360),
                      )
                      .default(0)
                      .exactOptional(),
                    points: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .exactOptional(),
                    id: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    label_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    group: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(0),
                          )
                          .nullable()
                          .default(0),
                      )
                      .exactOptional(),
                    source: z.string().min(1).default('manual').exactOptional(),
                    frame: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    attributes: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            spec_id: z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            value: z.string().max(4096),
                          }),
                        ),
                      )
                      .default([])
                      .exactOptional(),
                    score: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0).max(1),
                      )
                      .default(1)
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
          }),
        ),
      )
      .default([])
      .exactOptional(),
    tracks: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            frame: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
            shapes: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  type: ShapeTypeSchema,
                  occluded: z.stringbool().default(false).exactOptional(),
                  outside: z.stringbool().default(false).exactOptional(),
                  z_order: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .default(0)
                    .exactOptional(),
                  rotation: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().min(0).max(360),
                    )
                    .default(0)
                    .exactOptional(),
                  points: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .exactOptional(),
                  attributes: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          spec_id: z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          ),
                          value: z.string().max(4096),
                        }),
                      ),
                    )
                    .default([])
                    .exactOptional(),
                  id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .nullable(),
                    )
                    .exactOptional(),
                  frame: z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  ),
                }),
              ),
            ),
            elements: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    id: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    label_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    group: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(0),
                          )
                          .nullable()
                          .default(0),
                      )
                      .exactOptional(),
                    source: z.string().min(1).default('manual').exactOptional(),
                    frame: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    attributes: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            spec_id: z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            value: z.string().max(4096),
                          }),
                        ),
                      )
                      .default([])
                      .exactOptional(),
                    shapes: z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          type: ShapeTypeSchema,
                          occluded: z.stringbool().default(false).exactOptional(),
                          outside: z.stringbool().default(false).exactOptional(),
                          z_order: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .default(0)
                            .exactOptional(),
                          rotation: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().min(0).max(360),
                            )
                            .default(0)
                            .exactOptional(),
                          points: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                              ),
                            )
                            .exactOptional(),
                          attributes: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z.object({
                                  spec_id: z.preprocess(
                                    (val) =>
                                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number().int(),
                                  ),
                                  value: z.string().max(4096),
                                }),
                              ),
                            )
                            .default([])
                            .exactOptional(),
                          id: z
                            .preprocess(
                              (val) => (val === 'null' ? null : val),
                              z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                )
                                .nullable(),
                            )
                            .exactOptional(),
                          frame: z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(0),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              )
              .exactOptional(),
          }),
        ),
      )
      .default([])
      .exactOptional(),
    intervals: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
            score: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(1),
              )
              .default(1)
              .exactOptional(),
            start: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              )
              .meta({ description: 'Must be within the task frame bounds.' }),
            stop: z.preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                )
                .nullable()
                .meta({
                  description:
                    'Exclusive interval end. May be one greater than the task stop frame.',
                }),
            ),
          }),
        ),
      )
      .default([])
      .exactOptional(),
  }),
  json: LabeledDataRequestSchema,
})

export const postApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    cloud_storage_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    format: z.string().exactOptional(),
    import_mode: z.enum(['append', 'replace']).default('replace').exactOptional(),
    location: z.enum(['cloud_storage', 'local']).exactOptional(),
    use_default_location: z.stringbool().default(true).exactOptional(),
  }),
  form: AnnotationFileRequestSchema,
  json: AnnotationFileRequestSchema,
  response: RqIdSchema,
})

export const deleteApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiTasksIdAnnotationsIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ action: z.enum(['create', 'delete', 'update']) }),
  form: z.object({
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            frame: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
          }),
        ),
      )
      .default([])
      .exactOptional(),
    shapes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            type: ShapeTypeSchema,
            occluded: z.stringbool().default(false).exactOptional(),
            outside: z.stringbool().default(false).exactOptional(),
            z_order: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .default(0)
              .exactOptional(),
            rotation: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(360),
              )
              .default(0)
              .exactOptional(),
            points: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  ),
                ),
              )
              .exactOptional(),
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            frame: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
            score: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(1),
              )
              .default(1)
              .exactOptional(),
            elements: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    type: ShapeTypeSchema,
                    occluded: z.stringbool().default(false).exactOptional(),
                    outside: z.stringbool().default(false).exactOptional(),
                    z_order: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .default(0)
                      .exactOptional(),
                    rotation: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0).max(360),
                      )
                      .default(0)
                      .exactOptional(),
                    points: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          ),
                        ),
                      )
                      .exactOptional(),
                    id: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    label_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    group: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(0),
                          )
                          .nullable()
                          .default(0),
                      )
                      .exactOptional(),
                    source: z.string().min(1).default('manual').exactOptional(),
                    frame: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    attributes: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            spec_id: z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            value: z.string().max(4096),
                          }),
                        ),
                      )
                      .default([])
                      .exactOptional(),
                    score: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0).max(1),
                      )
                      .default(1)
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
          }),
        ),
      )
      .default([])
      .exactOptional(),
    tracks: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            frame: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
            shapes: z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  type: ShapeTypeSchema,
                  occluded: z.stringbool().default(false).exactOptional(),
                  outside: z.stringbool().default(false).exactOptional(),
                  z_order: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .default(0)
                    .exactOptional(),
                  rotation: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().min(0).max(360),
                    )
                    .default(0)
                    .exactOptional(),
                  points: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number(),
                        ),
                      ),
                    )
                    .exactOptional(),
                  attributes: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          spec_id: z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          ),
                          value: z.string().max(4096),
                        }),
                      ),
                    )
                    .default([])
                    .exactOptional(),
                  id: z
                    .preprocess(
                      (val) => (val === 'null' ? null : val),
                      z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .nullable(),
                    )
                    .exactOptional(),
                  frame: z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  ),
                }),
              ),
            ),
            elements: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    id: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable(),
                      )
                      .exactOptional(),
                    label_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    group: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(0),
                          )
                          .nullable()
                          .default(0),
                      )
                      .exactOptional(),
                    source: z.string().min(1).default('manual').exactOptional(),
                    frame: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                    attributes: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            spec_id: z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            value: z.string().max(4096),
                          }),
                        ),
                      )
                      .default([])
                      .exactOptional(),
                    shapes: z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.object({
                          type: ShapeTypeSchema,
                          occluded: z.stringbool().default(false).exactOptional(),
                          outside: z.stringbool().default(false).exactOptional(),
                          z_order: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .default(0)
                            .exactOptional(),
                          rotation: z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().min(0).max(360),
                            )
                            .default(0)
                            .exactOptional(),
                          points: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z.preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number(),
                                ),
                              ),
                            )
                            .exactOptional(),
                          attributes: z
                            .preprocess(
                              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                              z.array(
                                z.object({
                                  spec_id: z.preprocess(
                                    (val) =>
                                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number().int(),
                                  ),
                                  value: z.string().max(4096),
                                }),
                              ),
                            )
                            .default([])
                            .exactOptional(),
                          id: z
                            .preprocess(
                              (val) => (val === 'null' ? null : val),
                              z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                )
                                .nullable(),
                            )
                            .exactOptional(),
                          frame: z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(0),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              )
              .exactOptional(),
          }),
        ),
      )
      .default([])
      .exactOptional(),
    intervals: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable(),
              )
              .exactOptional(),
            label_id: z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            group: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .nullable()
                  .default(0),
              )
              .exactOptional(),
            source: z.string().min(1).default('manual').exactOptional(),
            attributes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    spec_id: z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    value: z.string().max(4096),
                  }),
                ),
              )
              .default([])
              .exactOptional(),
            score: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(1),
              )
              .default(1)
              .exactOptional(),
            start: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              )
              .meta({ description: 'Must be within the task frame bounds.' }),
            stop: z.preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                )
                .nullable()
                .meta({
                  description:
                    'Exclusive interval end. May be one greater than the task stop frame.',
                }),
            ),
          }),
        ),
      )
      .default([])
      .exactOptional(),
  }),
  json: PatchedLabeledDataRequestSchema,
  response: LabeledDataSchema,
})

export const postApiTasksIdBackupExportHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    cloud_storage_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    lightweight: z.stringbool().default(true).exactOptional(),
    location: z.enum(['cloud_storage', 'local']).exactOptional(),
  }),
  response: RqIdSchema,
})

export const getApiTasksIdDataIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    quality: z.enum(['compressed', 'original']).exactOptional(),
    type: z.enum(['chunk', 'context_image', 'frame']),
  }),
})

export const postApiTasksIdDataIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'upload-finish': z.stringbool().exactOptional(),
    'upload-multiple': z.stringbool().exactOptional(),
    'upload-start': z.stringbool().exactOptional(),
  }),
  form: z
    .object({
      chunk_size: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(2147483647),
            )
            .nullable()
            .meta({ description: 'Maximum number of frames per chunk' }),
        )
        .exactOptional(),
      image_quality: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .meta({
          description:
            'Image quality to use during annotation, required for image and video-based tasks',
        })
        .exactOptional(),
      start_frame: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(2147483647),
        )
        .meta({ description: 'First frame index' })
        .exactOptional(),
      stop_frame: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(2147483647),
        )
        .meta({ description: 'Last frame index' })
        .exactOptional(),
      frame_filter: z
        .string()
        .max(256)
        .meta({ description: "Frame filter. The only supported syntax is: 'step=N'" })
        .exactOptional(),
      client_files: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.file()),
        )
        .default([])
        .meta({
          description:
            '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        })
        .exactOptional(),
      server_files: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().min(1).max(1024)),
        )
        .default([])
        .meta({
          description:
            '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        })
        .exactOptional(),
      remote_files: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().min(1).max(1024)),
        )
        .default([])
        .meta({
          description:
            '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        })
        .exactOptional(),
      use_zip_chunks: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
        })
        .exactOptional(),
      server_files_exclude: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().min(1).max(1024)),
        )
        .default([])
        .meta({
          description:
            "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
        })
        .exactOptional(),
      cloud_storage_id: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .nullable()
            .meta({
              description:
                'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
              writeOnly: true,
            }),
        )
        .exactOptional(),
      use_cache: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
        })
        .exactOptional(),
      copy_data: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
        })
        .exactOptional(),
      storage_method: StorageMethodSchema.exactOptional(),
      sorting_method: SortingMethodSchema.exactOptional(),
      filename_pattern: z
        .string()
        .min(1)
        .nullable()
        .meta({
          description:
            'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
        })
        .exactOptional(),
      job_file_mapping: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1).max(1024)),
            ),
          ),
        )
        .meta({
          description:
            '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
          writeOnly: true,
        })
        .exactOptional(),
      upload_file_order: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().min(1).max(1024)),
        )
        .meta({
          description:
            'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
          writeOnly: true,
        })
        .exactOptional(),
      validation_params: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .object({
              mode: ValidationModeSchema,
              frame_selection_method: FrameSelectionMethodSchema.exactOptional(),
              random_seed: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                )
                .meta({
                  description:
                    'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
                })
                .exactOptional(),
              frames: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().min(1).max(1024)),
                )
                .meta({
                  description:
                    'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
                  writeOnly: true,
                })
                .exactOptional(),
              frame_count: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1),
                )
                .meta({
                  description:
                    'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                })
                .exactOptional(),
              frame_share: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                )
                .meta({
                  description:
                    'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                })
                .exactOptional(),
              frames_per_job_count: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1),
                )
                .meta({
                  description:
                    'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                })
                .exactOptional(),
              frames_per_job_share: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                )
                .meta({
                  description:
                    'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                })
                .exactOptional(),
            })
            .nullable(),
        )
        .exactOptional(),
    })
    .meta({
      description:
        'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
    }),
  json: DataRequestSchema,
  response: DataResponseSchema,
})

export const getApiTasksIdDataMetaHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: DataMetaReadSchema,
})

export const patchApiTasksIdDataMetaHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedDataMetaWriteRequestSchema,
  response: DataMetaReadSchema,
})

export const postApiTasksIdDatasetExportHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    cloud_storage_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    format: z.string(),
    location: z.enum(['cloud_storage', 'local']).exactOptional(),
    save_images: z.stringbool().default(false).exactOptional(),
  }),
  response: RqIdSchema,
})

export const getApiTasksIdPreviewHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ prefer: z.string().exactOptional() }),
})

export const getApiTasksIdStatusHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: RqStatusSchema,
})

export const getApiTasksIdValidationLayoutHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TaskValidationLayoutReadSchema,
})

export const patchApiTasksIdValidationLayoutHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedTaskValidationLayoutWriteRequestSchema,
  response: TaskValidationLayoutReadSchema,
})

export const postApiTasksBackupIndexHandler = defineHandler({
  query: z.object({
    cloud_storage_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filename: z.string().exactOptional(),
    location: z.enum(['cloud_storage', 'local']).default('local').exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  form: TaskFileRequestSchema,
  json: TaskFileRequestSchema,
  response: RqIdSchema,
})

export const getApiUsersHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    first_name: z.string().exactOptional(),
    is_active: z.stringbool().exactOptional(),
    last_name: z.string().exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    username: z.string().exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedMetaUserListSchema,
})

export const getApiUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: MetaUserSchema,
})

export const deleteApiUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedUserRequestSchema,
  response: MetaUserSchema,
})

export const getApiUsersSelfHandler = defineHandler({ response: MetaUserSchema })

export const getApiWebhooksHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    owner: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    target_url: z.string().exactOptional(),
    type: z.enum(['organization', 'project', 'server']).exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  response: PaginatedWebhookReadListSchema,
})

export const postApiWebhooksHandler = defineHandler({
  query: z.object({
    org: z.string().exactOptional(),
    org_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-organization': z.string().exactOptional() }),
  json: WebhookWriteRequestSchema,
  response: WebhookReadSchema,
})

export const getApiWebhooksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: WebhookReadSchema,
})

export const putApiWebhooksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WebhookWriteRequestSchema,
  response: WebhookReadSchema,
})

export const deleteApiWebhooksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiWebhooksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PatchedWebhookWriteRequestSchema,
  response: WebhookReadSchema,
})

export const getApiWebhooksIdDeliveriesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PaginatedWebhookDeliveryReadListSchema,
})

export const getApiWebhooksIdDeliveriesDeliveryIdHandler = defineHandler({
  param: z.object({
    delivery_id: z.string().regex(/^\d+$/),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: WebhookDeliveryReadSchema,
})

export const postApiWebhooksIdDeliveriesDeliveryIdRedeliveryHandler = defineHandler({
  param: z.object({
    delivery_id: z.string().regex(/^\d+$/),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postApiWebhooksIdPingHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: WebhookDeliveryReadSchema,
})

export const getApiWebhooksEventsHandler = defineHandler({
  query: z.object({
    type: z.enum(['all', 'organization', 'project', 'server']).default('all').exactOptional(),
  }),
  response: EventsSchema,
})
