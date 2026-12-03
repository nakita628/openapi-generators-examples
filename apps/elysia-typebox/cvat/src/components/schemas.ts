import { t } from 'elysia'

export const AboutSchema = t.Object({
  name: t.String({ maxLength: 128 }),
  description: t.String({ maxLength: 2048 }),
  version: t.String({ maxLength: 64 }),
  logo_url: t.String(),
  subtitle: t.String({ maxLength: 1024 }),
})

export const AcceptInvitationReadSchema = t.Object({ organization_slug: t.String() })

export const BasicUserSchema = t.Object({
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  username: t.String({
    pattern: '^[\\w.@+-]+$',
    maxLength: 150,
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
  first_name: t.Optional(t.String({ maxLength: 150 })),
  last_name: t.Optional(t.String({ maxLength: 150 })),
})

export const AccessTokenReadSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  name: t.ReadonlyOptional(
    t.String({ description: 'A free-form name for the token.', readOnly: true }),
  ),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  expiry_date: t.ReadonlyOptional(
    t.Union([
      t.Date({
        title: 'Expires',
        description: 'Once the token expires, clients cannot use it anymore.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  last_used_date: t.ReadonlyOptional(
    t.Union([
      t.Date({
        description:
          'The last use date of the token. This field is NOT updated after each\nuser request. The minimum expected resolution should be 1 day.\n',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  read_only: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  owner: t.Optional(BasicUserSchema),
  value: t.Optional(
    t.String({
      description: 'The raw value of the token. Must be saved by the user, returned only once',
    }),
  ),
})

export const AccessTokenWriteRequestSchema = t.Object({
  name: t.String({
    minLength: 1,
    maxLength: 50,
    description: "A free-form name for the token. Doesn't have to be unique",
  }),
  expiry_date: t.Optional(
    t.Union([
      t.Date({
        title: 'Expires',
        description:
          'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
      }),
      t.Null(),
    ]),
  ),
  read_only: t.Optional(t.Boolean()),
})

export const AggregationEnumSchema = t.UnionEnum(['micro', 'mean', 'label'], {
  description: '* `micro` - micro\n* `mean` - mean\n* `label` - label',
  default: undefined,
})

export const AllWebhookTypeSchema = t.UnionEnum(['organization', 'project', 'server', 'all'], {
  description:
    '* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER\n* `all` - ALL',
  default: undefined,
})

export const AnnotationConflictTypeSchema = t.UnionEnum(
  [
    'missing_annotation',
    'extra_annotation',
    'mismatching_label',
    'mismatching_direction',
    'mismatching_attributes',
    'mismatching_groups',
    'covered_annotation',
  ],
  {
    description:
      '* `missing_annotation` - MISSING_ANNOTATION\n* `extra_annotation` - EXTRA_ANNOTATION\n* `mismatching_label` - MISMATCHING_LABEL\n* `mismatching_direction` - MISMATCHING_DIRECTION\n* `mismatching_attributes` - MISMATCHING_ATTRIBUTES\n* `mismatching_groups` - MISMATCHING_GROUPS\n* `covered_annotation` - COVERED_ANNOTATION',
    default: undefined,
  },
)

export const AnnotationConflictAnnotationTypeSchema = t.UnionEnum(['tag', 'shape', 'track'], {
  description: '* `tag` - TAG\n* `shape` - SHAPE\n* `track` - TRACK',
  default: undefined,
})

export const ShapeTypeSchema = t.UnionEnum(
  ['rectangle', 'polygon', 'polyline', 'points', 'ellipse', 'cuboid', 'mask', 'skeleton'],
  {
    description:
      '* `rectangle` - RECTANGLE\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `points` - POINTS\n* `ellipse` - ELLIPSE\n* `cuboid` - CUBOID\n* `mask` - MASK\n* `skeleton` - SKELETON',
    default: undefined,
  },
)

export const NullEnumSchema = t.Null()

export const AnnotationIdSchema = t.Object({
  obj_id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  job_id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  type: t.ReadonlyOptional(AnnotationConflictAnnotationTypeSchema),
  shape_type: t.ReadonlyOptional(
    t.Union([t.Union([ShapeTypeSchema, NullEnumSchema], { readOnly: true }), t.Null()]),
  ),
})

export const AnnotationConflictSeveritySchema = t.Literal('error', {
  description: '* `error` - ERROR',
})

export const AnnotationConflictRequirementSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  name: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const AnnotationConflictSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  frame: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  type: t.ReadonlyOptional(AnnotationConflictTypeSchema),
  annotation_ids: t.Array(AnnotationIdSchema),
  report_id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  severity: t.ReadonlyOptional(AnnotationConflictSeveritySchema),
  attribute_names: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
  requirements: t.ReadonlyOptional(
    t.Array(AnnotationConflictRequirementSchema, { readOnly: true }),
  ),
})

export const AnnotationFileRequestSchema = t.Object({ annotation_file: t.File() })

export const AnnotationGuideReadSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  task_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  project_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  markdown: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const AnnotationGuideWriteRequestSchema = t.Object({
  task_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  project_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  markdown: t.Optional(t.String()),
})

export const AnnotationTypeEnumSchema = t.UnionEnum(
  [
    'tag',
    'rectangle',
    'skeleton',
    'skeleton_keypoint',
    'points',
    'polyline',
    'mask',
    'polygon',
    'ellipse',
  ],
  {
    description:
      '* `tag` - Tag\n* `rectangle` - Rectangle\n* `skeleton` - Skeleton\n* `skeleton_keypoint` - Skeleton Keypoint\n* `points` - Points\n* `polyline` - Polyline\n* `mask` - Mask\n* `polygon` - Polygon\n* `ellipse` - Ellipse',
    default: undefined,
  },
)

export const AssetReadSchema = t.Object({
  uuid: t.ReadonlyOptional(t.String({ format: 'uuid', readOnly: true })),
  filename: t.String({ maxLength: 1024 }),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  owner: t.Optional(BasicUserSchema),
  guide_id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
})

export const AssetWriteRequestSchema = t.Object({
  guide_id: t.Integer({ maximum: 9007199254740991 }),
  file: t.File({ writeOnly: true }),
})

export const InputTypeEnumSchema = t.UnionEnum(['checkbox', 'radio', 'number', 'text', 'select'], {
  description:
    '* `checkbox` - CHECKBOX\n* `radio` - RADIO\n* `number` - NUMBER\n* `text` - TEXT\n* `select` - SELECT',
  default: undefined,
})

export const AttributeSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 64 }),
  mutable: t.Boolean(),
  input_type: InputTypeEnumSchema,
  default_value: t.Optional(t.String({ maxLength: 128 })),
  values: t.Array(t.String({ maxLength: 200 })),
})

export const ComparatorEnumSchema = t.UnionEnum(['exact', 'levenshtein'], {
  description: '* `exact` - exact\n* `levenshtein` - levenshtein',
  default: undefined,
})

export const AttributeComparisonDefaultRuleSchema = t.Object({
  enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
  comparator: t.Optional(t.Union([t.Union([ComparatorEnumSchema, NullEnumSchema]), t.Null()])),
  threshold: t.Optional(
    t.Union([t.Number({ format: 'double', minimum: 0, maximum: 1 }), t.Null()]),
  ),
})

export const AttributeComparisonRuleSchema = t.Object({
  spec_id: t.Integer({ maximum: 9007199254740991, description: 'AttributeSpec id to override.' }),
  enabled: t.Boolean(),
  comparator: t.Optional(t.Union([t.Union([ComparatorEnumSchema, NullEnumSchema]), t.Null()])),
  threshold: t.Optional(
    t.Union([t.Number({ format: 'double', minimum: 0, maximum: 1 }), t.Null()]),
  ),
})

export const AttributeComparisonSchema = t.Object({
  default: t.Optional(t.Union([AttributeComparisonDefaultRuleSchema, t.Null()])),
  rules: t.Optional(t.Array(AttributeComparisonRuleSchema)),
})

export const AttributeComparisonDefaultRuleRequestSchema = t.Object({
  enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
  comparator: t.Optional(t.Union([t.Union([ComparatorEnumSchema, NullEnumSchema]), t.Null()])),
  threshold: t.Optional(
    t.Union([t.Number({ format: 'double', minimum: 0, maximum: 1 }), t.Null()]),
  ),
})

export const AttributeComparisonRuleRequestSchema = t.Object({
  spec_id: t.Integer({ maximum: 9007199254740991, description: 'AttributeSpec id to override.' }),
  enabled: t.Boolean(),
  comparator: t.Optional(t.Union([t.Union([ComparatorEnumSchema, NullEnumSchema]), t.Null()])),
  threshold: t.Optional(
    t.Union([t.Number({ format: 'double', minimum: 0, maximum: 1 }), t.Null()]),
  ),
})

export const AttributeComparisonRequestSchema = t.Object({
  default: t.Optional(t.Union([AttributeComparisonDefaultRuleRequestSchema, t.Null()])),
  rules: t.Optional(t.Array(AttributeComparisonRuleRequestSchema)),
})

export const AttributeRequestSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ minLength: 1, maxLength: 64 }),
  mutable: t.Boolean(),
  input_type: InputTypeEnumSchema,
  default_value: t.Optional(t.String({ maxLength: 128 })),
  values: t.Array(t.String({ maxLength: 200 })),
  deleted: t.Optional(
    t.Boolean({
      description: 'Delete the attribute and all related annotation values.',
      writeOnly: true,
    }),
  ),
})

export const AttributeValSchema = t.Object({
  spec_id: t.Integer({ maximum: 9007199254740991 }),
  value: t.String({ maxLength: 4096 }),
})

export const AttributeValRequestSchema = t.Object({
  spec_id: t.Integer({ maximum: 9007199254740991 }),
  value: t.String({ maxLength: 4096 }),
})

export const BasicOrganizationSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  slug: t.ReadonlyOptional(t.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true })),
})

export const BasicUserRequestSchema = t.Object({
  username: t.String({
    pattern: '^[\\w.@+-]+$',
    minLength: 1,
    maxLength: 150,
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
  first_name: t.Optional(t.String({ maxLength: 150 })),
  last_name: t.Optional(t.String({ maxLength: 150 })),
})

export const BlankEnumSchema = t.Literal('')

export const ChapterMetadataSchema = t.Object({ title: t.Optional(t.String()) })

export const ChapterSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  start: t.Integer({ maximum: 9007199254740991 }),
  stop: t.Integer({ maximum: 9007199254740991 }),
  metadata: ChapterMetadataSchema,
})

export const ChunkTypeSchema = t.UnionEnum(['video', 'imageset', 'audio_mp3'], {
  description: '* `video` - VIDEO\n* `imageset` - IMAGESET\n* `audio_mp3` - AUDIO_MP3',
  default: undefined,
})

export const EventSchema = t.Object({
  scope: t.String(),
  obj_name: t.Optional(t.Union([t.String(), t.Null()])),
  obj_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  obj_val: t.Optional(t.Union([t.String(), t.Null()])),
  source: t.Optional(t.Union([t.String(), t.Null()])),
  timestamp: t.Date(),
  count: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  duration: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  project_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  task_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  job_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  user_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  user_name: t.Optional(t.Union([t.String(), t.Null()])),
  user_email: t.Optional(t.Union([t.String(), t.Null()])),
  org_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  org_slug: t.Optional(t.Union([t.String(), t.Null()])),
  payload: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ClientEventsSchema = t.Object({
  events: t.Optional(t.Array(EventSchema, { default: [] })),
  timestamp: t.Date(),
})

export const EventRequestSchema = t.Object({
  scope: t.String({ minLength: 1 }),
  obj_name: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  obj_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  obj_val: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  source: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  timestamp: t.Date(),
  count: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  duration: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  project_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  task_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  job_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  user_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  user_name: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  user_email: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  org_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  org_slug: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  payload: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
})

export const ClientEventsRequestSchema = t.Object({
  events: t.Optional(t.Array(EventRequestSchema, { default: [] })),
  previous_event: t.Optional(t.Union([EventRequestSchema, t.Null()])),
  timestamp: t.Date(),
})

export const FileInfoTypeEnumSchema = t.UnionEnum(['REG', 'DIR'], {
  description: '* `REG` - REG\n* `DIR` - DIR',
  default: undefined,
})

export const FileInfoSchema = t.Object({
  name: t.String({ maxLength: 1024 }),
  type: FileInfoTypeEnumSchema,
  mime_type: t.String({ maxLength: 255 }),
})

export const CloudStorageContentSchema = t.Object({
  next: t.Optional(
    t.Union([
      t.String({ description: 'This token is used to continue listing files in the bucket.' }),
      t.Null(),
    ]),
  ),
  content: t.Array(FileInfoSchema),
})

export const ProviderTypeEnumSchema = t.UnionEnum(
  ['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE'],
  {
    description:
      '* `AWS_S3_BUCKET` - Amazon S3\n* `AZURE_CONTAINER` - Azure Blob Storage\n* `GOOGLE_CLOUD_STORAGE` - Google Cloud Storage',
    default: undefined,
  },
)

export const CredentialsTypeEnumSchema = t.UnionEnum(
  [
    'KEY_SECRET_KEY_PAIR',
    'ACCOUNT_NAME_TOKEN_PAIR',
    'KEY_FILE_PATH',
    'ANONYMOUS_ACCESS',
    'CONNECTION_STRING',
  ],
  {
    description:
      '* `KEY_SECRET_KEY_PAIR` - KEY_SECRET_KEY_PAIR\n* `ACCOUNT_NAME_TOKEN_PAIR` - ACCOUNT_NAME_TOKEN_PAIR\n* `KEY_FILE_PATH` - KEY_FILE_PATH\n* `ANONYMOUS_ACCESS` - ANONYMOUS_ACCESS\n* `CONNECTION_STRING` - CONNECTION_STRING',
    default: undefined,
  },
)

export const CloudStorageReadSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  owner: t.Optional(t.Union([BasicUserSchema, t.Null()])),
  manifests: t.Optional(t.Array(t.String({ maxLength: 1024 }), { default: [] })),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  provider_type: ProviderTypeEnumSchema,
  resource: t.String({ maxLength: 222 }),
  display_name: t.String({ maxLength: 63 }),
  credentials_type: CredentialsTypeEnumSchema,
  specific_attributes: t.Optional(t.String({ maxLength: 1024 })),
  description: t.Optional(t.String()),
  organization: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
})

export const CloudStorageWriteRequestSchema = t.Object({
  provider_type: ProviderTypeEnumSchema,
  resource: t.String({ minLength: 1, maxLength: 222 }),
  display_name: t.String({ minLength: 1, maxLength: 63 }),
  owner: t.Optional(BasicUserRequestSchema),
  credentials_type: CredentialsTypeEnumSchema,
  session_token: t.Optional(t.String({ maxLength: 440 })),
  account_name: t.Optional(t.String({ maxLength: 24 })),
  key: t.Optional(t.String({ maxLength: 40 })),
  secret_key: t.Optional(t.String({ maxLength: 64 })),
  connection_string: t.Optional(t.String({ maxLength: 1024 })),
  key_file: t.Optional(t.File()),
  specific_attributes: t.Optional(t.String({ maxLength: 1024 })),
  description: t.Optional(t.String()),
  manifests: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 1024 }), { default: [] })),
})

export const CommentReadSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  issue: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  owner: t.Optional(t.Union([BasicUserSchema, t.Null()])),
  message: t.ReadonlyOptional(t.String({ readOnly: true })),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const CommentWriteRequestSchema = t.Object({
  issue: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String({ minLength: 1 })),
})

export const CommentsSummarySchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const ConsensusMergeCreateRequestSchema = t.Object({
  task_id: t.Optional(t.Integer({ maximum: 9007199254740991, writeOnly: true })),
  job_id: t.Optional(t.Integer({ maximum: 9007199254740991, writeOnly: true })),
})

export const ConsensusSettingsSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  task_id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  iou_threshold: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 1,
      description: 'Pairwise annotation matching IoU threshold',
    }),
  ),
})

export const CreatedViaEnumSchema = t.UnionEnum(
  ['registration', 'social', 'sso', 'ldap', 'invitation'],
  {
    description:
      '* `registration` - Registration\n* `social` - Social\n* `sso` - SSO\n* `ldap` - LDAP\n* `invitation` - Invitation',
    default: undefined,
  },
)

export const CvatUsageReasonEnumSchema = t.UnionEnum(
  ['work_project', 'academic_research', 'teaching_or_coursework', 'personal_project'],
  {
    description:
      '* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
    default: undefined,
  },
)

export const FileMetadataTypeEnumSchema = t.Literal('file', { description: '* `file` - file' })

export const FileMetadataSchema = t.Object({
  name: t.String({ maxLength: 1024 }),
  type: t.Optional(FileMetadataTypeEnumSchema),
})

export const RelatedImageMetadataTypeEnumSchema = t.Literal('related_image', {
  description: '* `related_image` - related_image',
})

export const RelatedImageMetadataSchema = t.Object({
  name: t.String({ maxLength: 1024 }),
  type: t.Optional(RelatedImageMetadataTypeEnumSchema),
  intrinsic_matrix: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' }), { minItems: 3, maxItems: 3 }), {
      minItems: 3,
      maxItems: 3,
    }),
  ),
  extrinsic_matrix: t.Optional(
    t.Array(t.Array(t.Number({ format: 'double' }), { minItems: 4, maxItems: 4 }), {
      minItems: 3,
      maxItems: 3,
    }),
  ),
})

export const RelatedFileMetadataSchema = t.Union([FileMetadataSchema, RelatedImageMetadataSchema])

export const FrameMetaSchema = t.Object({
  width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 1024 }),
  related_files: t.Integer({ maximum: 9007199254740991 }),
  related_files_metadata: t.Optional(
    t.Array(RelatedFileMetadataSchema, {
      description: 'It is only included in job "meta" responses.',
    }),
  ),
  has_related_context: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
})

export const StorageTypeSchema = t.UnionEnum(['cloud_storage', 'local', 'share'], {
  description: '* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL\n* `share` - SHARE',
  default: undefined,
})

export const DataMetaReadSchema = t.Object({
  chapters: t.Optional(t.Union([t.Array(ChapterSchema), t.Null()])),
  chunks_updated_date: t.Date(),
  chunk_size: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  size: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of frames included. Deleted frames do not affect this value.\n',
      readOnly: true,
    }),
  ),
  image_quality: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
  start_frame: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  stop_frame: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  frame_filter: t.ReadonlyOptional(t.String({ readOnly: true })),
  frames: t.Union([t.Array(FrameMetaSchema), t.Null()]),
  deleted_frames: t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  included_frames: t.Optional(
    t.Union([
      t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
        description: 'A list of valid frame ids. The None value means all frames are included.\n',
      }),
      t.Null(),
    ]),
  ),
  storage: t.ReadonlyOptional(StorageTypeSchema),
  cloud_storage_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
})

export const StorageMethodSchema = t.UnionEnum(['cache', 'file_system'], {
  description: '* `cache` - CACHE\n* `file_system` - FILE_SYSTEM',
  default: undefined,
})

export const SortingMethodSchema = t.UnionEnum(
  ['lexicographical', 'natural', 'predefined', 'random'],
  {
    description:
      '* `lexicographical` - LEXICOGRAPHICAL\n* `natural` - NATURAL\n* `predefined` - PREDEFINED\n* `random` - RANDOM',
    default: undefined,
  },
)

export const ValidationModeSchema = t.UnionEnum(['gt', 'gt_pool'], {
  description: '* `gt` - GT\n* `gt_pool` - GT_POOL',
  default: undefined,
})

export const FrameSelectionMethodSchema = t.UnionEnum(
  ['random_uniform', 'random_per_job', 'manual'],
  {
    description:
      '* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
    default: undefined,
  },
)

export const ValidationParamsRequestSchema = t.Object({
  mode: ValidationModeSchema,
  frame_selection_method: t.Optional(FrameSelectionMethodSchema),
  random_seed: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
    }),
  ),
  frames: t.Optional(
    t.Array(t.String({ minLength: 1, maxLength: 1024 }), {
      description:
        'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
      writeOnly: true,
    }),
  ),
  frame_count: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
    }),
  ),
  frame_share: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
    }),
  ),
  frames_per_job_count: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
    }),
  ),
  frames_per_job_share: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
    }),
  ),
})

export const DataRequestSchema = t.Object(
  {
    chunk_size: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: 'Maximum number of frames per chunk',
        }),
        t.Null(),
      ]),
    ),
    image_quality: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Image quality to use during annotation, required for image and video-based tasks',
      }),
    ),
    start_frame: t.Optional(
      t.Integer({ minimum: 0, maximum: 2147483647, description: 'First frame index' }),
    ),
    stop_frame: t.Optional(
      t.Integer({ minimum: 0, maximum: 2147483647, description: 'Last frame index' }),
    ),
    frame_filter: t.Optional(
      t.String({
        maxLength: 256,
        description: "Frame filter. The only supported syntax is: 'step=N'",
      }),
    ),
    client_files: t.Optional(
      t.Array(t.File(), {
        description:
          '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        default: [],
      }),
    ),
    server_files: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 1024 }), {
        description:
          '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        default: [],
      }),
    ),
    remote_files: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 1024 }), {
        description:
          '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        default: [],
      }),
    ),
    use_zip_chunks: t.Optional(
      t.Boolean({
        description:
          'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
        default: false,
      }),
    ),
    server_files_exclude: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 1024 }), {
        description:
          "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
        default: [],
      }),
    ),
    cloud_storage_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
          writeOnly: true,
        }),
        t.Null(),
      ]),
    ),
    use_cache: t.Optional(
      t.Boolean({
        description:
          'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
        default: false,
      }),
    ),
    copy_data: t.Optional(
      t.Boolean({
        description:
          'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
        default: false,
      }),
    ),
    storage_method: t.Optional(StorageMethodSchema),
    sorting_method: t.Optional(SortingMethodSchema),
    filename_pattern: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          description:
            'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
        }),
        t.Null(),
      ]),
    ),
    job_file_mapping: t.Optional(
      t.Array(t.Array(t.String({ minLength: 1, maxLength: 1024 })), {
        description:
          '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
        writeOnly: true,
      }),
    ),
    upload_file_order: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 1024 }), {
        description:
          'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
        writeOnly: true,
      }),
    ),
    validation_params: t.Optional(t.Union([ValidationParamsRequestSchema, t.Null()])),
  },
  {
    description:
      'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
  },
)

export const RqIdSchema = t.Object({ rq_id: t.String({ description: 'Request id' }) })

export const DataResponseSchema = t.Union([RqIdSchema, t.File()])

export const DatasetFileRequestSchema = t.Object({ dataset_file: t.File() })

export const DatasetFormatSchema = t.Object({
  name: t.String({ maxLength: 64 }),
  ext: t.String({ maxLength: 64 }),
  version: t.String({ maxLength: 64 }),
  enabled: t.Boolean(),
  dimension: t.String({ maxLength: 2 }),
})

export const DatasetFormatsSchema = t.Object({
  importers: t.Array(DatasetFormatSchema),
  exporters: t.Array(DatasetFormatSchema),
})

export const EventGroupSchema = t.Object({
  display_name: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const WebhooksEventSchema = t.Object({
  key: t.ReadonlyOptional(t.String({ readOnly: true })),
  group: t.ReadonlyOptional(EventGroupSchema),
})

export const EventsSchema = t.Object({
  webhook_type: AllWebhookTypeSchema,
  events: t.ReadonlyOptional(t.Array(WebhooksEventSchema, { readOnly: true })),
})

export const EventsEnumSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      '* `completed:request[calculate:quality]` - COMPLETED:REQUEST[CALCULATE:QUALITY]\n* `completed:request[create:task]` - COMPLETED:REQUEST[CREATE:TASK]\n* `completed:request[export:annotations]` - COMPLETED:REQUEST[EXPORT:ANNOTATIONS]\n* `completed:request[export:backup]` - COMPLETED:REQUEST[EXPORT:BACKUP]\n* `completed:request[export:dataset]` - COMPLETED:REQUEST[EXPORT:DATASET]\n* `completed:request[merge:job]` - COMPLETED:REQUEST[MERGE:JOB]\n* `completed:request[merge:task]` - COMPLETED:REQUEST[MERGE:TASK]\n* `create:comment` - CREATE:COMMENT\n* `create:invitation` - CREATE:INVITATION\n* `create:issue` - CREATE:ISSUE\n* `create:job` - CREATE:JOB\n* `create:membership` - CREATE:MEMBERSHIP\n* `create:organization` - CREATE:ORGANIZATION\n* `create:project` - CREATE:PROJECT\n* `create:task` - CREATE:TASK\n* `create:user` - CREATE:USER\n* `delete:comment` - DELETE:COMMENT\n* `delete:invitation` - DELETE:INVITATION\n* `delete:issue` - DELETE:ISSUE\n* `delete:job` - DELETE:JOB\n* `delete:membership` - DELETE:MEMBERSHIP\n* `delete:organization` - DELETE:ORGANIZATION\n* `delete:project` - DELETE:PROJECT\n* `delete:task` - DELETE:TASK\n* `delete:user` - DELETE:USER\n* `update:comment` - UPDATE:COMMENT\n* `update:issue` - UPDATE:ISSUE\n* `update:job` - UPDATE:JOB\n* `update:membership` - UPDATE:MEMBERSHIP\n* `update:organization` - UPDATE:ORGANIZATION\n* `update:project` - UPDATE:PROJECT\n* `update:task` - UPDATE:TASK\n* `update:user` - UPDATE:USER',
    default: undefined,
  },
)

export const ExtrapolationEnumSchema = t.Literal('clamp', { description: '* `clamp` - clamp' })

export const FunctionCallParamsSchema = t.Object({
  id: t.Union([t.String({ description: 'The name of the function' }), t.Null()]),
  task: t.Union([
    t.Integer({ maximum: 9007199254740991, description: 'The id of the task' }),
    t.Null(),
  ]),
  job: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The id of the job' })),
  threshold: t.Union([t.Number({ format: 'double' }), t.Null()]),
})

export const FunctionCallSchema = t.Object({
  id: t.String({ description: 'Request id' }),
  function: FunctionCallParamsSchema,
  status: t.Union([t.String(), t.Null()]),
  progress: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991, default: 0 }), t.Null()])),
  enqueued: t.Union([t.Date(), t.Null()]),
  started: t.Union([t.Date(), t.Null()]),
  ended: t.Union([t.Date(), t.Null()]),
  exc_info: t.Optional(t.Union([t.String(), t.Null()])),
})

export const SublabelMappingEntryRequestSchema = t.Object({
  name: t.String({ minLength: 1 }),
  attributes: t.Optional(t.Record(t.String(), t.String({ minLength: 1, maxLength: 64 }))),
})

export const LabelMappingEntryRequestSchema = t.Object({
  name: t.String({ minLength: 1 }),
  attributes: t.Optional(t.Record(t.String(), t.String({ minLength: 1 }))),
  sublabels: t.Optional(
    t.Record(t.String(), SublabelMappingEntryRequestSchema, {
      description: 'Label mapping for from the model to the task sublabels within a parent label',
    }),
  ),
})

export const FunctionCallRequestSchema = t.Object({
  function: t.String({ minLength: 1, description: 'The name of the function to execute' }),
  task: t.Integer({ maximum: 9007199254740991, description: 'The id of the task to be annotated' }),
  job: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The id of the job to be annotated' }),
  ),
  max_distance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  threshold: t.Optional(t.Number({ format: 'double' })),
  cleanup: t.Optional(
    t.Boolean({ description: 'Whether existing annotations should be removed', default: false }),
  ),
  convMaskToPoly: t.Optional(
    t.Boolean({ description: 'Deprecated; use conv_mask_to_poly instead', writeOnly: true }),
  ),
  conv_mask_to_poly: t.Optional(t.Boolean({ description: 'Convert mask shapes to polygons' })),
  mapping: t.Optional(
    t.Record(t.String(), LabelMappingEntryRequestSchema, {
      description: 'Label mapping from the model to the task labels',
    }),
  ),
  roi: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      minItems: 4,
      maxItems: 4,
      description: 'Region of interest as [xtl, ytl, xbr, ybr]',
    }),
  ),
})

export const GroundTruthJobCreateTypeEnumSchema = t.Literal('ground_truth', {
  description: '* `ground_truth` - GROUND_TRUTH',
})

export const GroundTruthJobCreateRequestSchema = t.Object({
  assignee: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  type: GroundTruthJobCreateTypeEnumSchema,
  task_id: t.Integer({ maximum: 9007199254740991 }),
  frame_selection_method: t.Optional(FrameSelectionMethodSchema),
  frames: t.Optional(
    t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
      description:
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
    }),
  ),
  frame_count: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'The number of frames included in the GT job.\nApplicable only to the "random_uniform" frame selection method\n',
    }),
  ),
  frame_share: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The share of frames included in the GT job.\nApplicable only to the "random_uniform" frame selection method\n',
    }),
  ),
  frames_per_job_count: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'The number of frames included in the GT job from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
    }),
  ),
  frames_per_job_share: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The share of frames included in the GT job from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
    }),
  ),
  random_seed: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
    }),
  ),
})

export const InputEnumSchema = t.Literal('gt.shape_area', {
  description: '* `gt.shape_area` - gt.shape_area',
})

export const RoleEnumSchema = t.UnionEnum(['worker', 'supervisor', 'maintainer', 'owner'], {
  description:
    '* `worker` - Worker\n* `supervisor` - Supervisor\n* `maintainer` - Maintainer\n* `owner` - Owner',
  default: undefined,
})

export const InvitationReadSchema = t.Object({
  key: t.ReadonlyOptional(t.String({ readOnly: true })),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  owner: t.Union([BasicUserSchema, t.Null()]),
  role: RoleEnumSchema,
  user: BasicUserSchema,
  organization: t.Integer({ maximum: 9007199254740991 }),
  expired: t.ReadonlyOptional(t.Union([t.Boolean({ readOnly: true }), t.Null()])),
  accepted: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  organization_info: BasicOrganizationSchema,
})

export const InvitationWriteRequestSchema = t.Object({
  role: RoleEnumSchema,
  email: t.String({ format: 'email', minLength: 1 }),
})

export const IssueReadSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  frame: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  position: t.Array(t.Number({ format: 'double' })),
  job: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  owner: t.Optional(t.Union([BasicUserSchema, t.Null()])),
  assignee: t.Optional(t.Union([BasicUserSchema, t.Null()])),
  created_date: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  updated_date: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  resolved: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  comments: CommentsSummarySchema,
})

export const IssueWriteRequestSchema = t.Object({
  frame: t.Integer({ minimum: 0, maximum: 2147483647 }),
  position: t.Array(t.Number({ format: 'double' })),
  job: t.Integer({ maximum: 9007199254740991 }),
  assignee: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  message: t.String({ minLength: 1 }),
  resolved: t.Optional(t.Boolean()),
})

export const IssuesSummarySchema = t.Object({
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  count: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
})

export const JobStatusSchema = t.UnionEnum(['annotation', 'validation', 'completed'], {
  description:
    '* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `completed` - COMPLETED',
  default: undefined,
})

export const JobStageSchema = t.UnionEnum(['annotation', 'validation', 'acceptance'], {
  description:
    '* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `acceptance` - ACCEPTANCE',
  default: undefined,
})

export const OperationStatusSchema = t.UnionEnum(['new', 'in progress', 'completed', 'rejected'], {
  description:
    '* `new` - NEW\n* `in progress` - IN_PROGRESS\n* `completed` - COMPLETED\n* `rejected` - REJECTED',
  default: undefined,
})

export const LabelsSummarySchema = t.Object({
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const JobTypeSchema = t.UnionEnum(['annotation', 'ground_truth', 'replica'], {
  description:
    '* `annotation` - ANNOTATION\n* `ground_truth` - GROUND_TRUTH\n* `replica` - REPLICA',
  default: undefined,
})

export const LocationEnumSchema = t.UnionEnum(['cloud_storage', 'local'], {
  description: '* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL',
  default: undefined,
})

export const StorageSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  location: t.Optional(LocationEnumSchema),
  cloud_storage_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const JobReadSchema = t.Object({
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  task_id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  task_name: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  project_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  project_name: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  assignee: t.ReadonlyOptional(t.Union([BasicUserSchema, t.Null()])),
  guide_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  dimension: t.ReadonlyOptional(t.String({ readOnly: true })),
  mode: t.ReadonlyOptional(t.String({ readOnly: true })),
  media_type: t.ReadonlyOptional(t.String({ readOnly: true })),
  bug_tracker: t.ReadonlyOptional(
    t.Union([t.String({ maxLength: 2000, readOnly: true }), t.Null()]),
  ),
  status: t.ReadonlyOptional(JobStatusSchema),
  stage: t.ReadonlyOptional(JobStageSchema),
  state: t.ReadonlyOptional(OperationStatusSchema),
  frame_count: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  start_frame: t.ReadonlyOptional(
    t.Integer({ minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  stop_frame: t.ReadonlyOptional(
    t.Integer({ minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  data_chunk_size: t.ReadonlyOptional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, readOnly: true }), t.Null()]),
  ),
  data_compressed_chunk_type: t.ReadonlyOptional(ChunkTypeSchema),
  data_original_chunk_type: t.ReadonlyOptional(ChunkTypeSchema),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  issues: IssuesSummarySchema,
  labels: LabelsSummarySchema,
  type: t.ReadonlyOptional(JobTypeSchema),
  organization: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  target_storage: t.Optional(t.Union([StorageSchema, t.Null()])),
  source_storage: t.Optional(t.Union([StorageSchema, t.Null()])),
  assignee_updated_date: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  parent_job_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  replicas_count: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
})

export const JobValidationLayoutReadSchema = t.Object({
  honeypot_count: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  honeypot_frames: t.Optional(
    t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
      description: 'The list of frame ids for honeypots in the job\n',
    }),
  ),
  honeypot_real_frames: t.Optional(
    t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
      description: 'The list of real (validation) frame ids for honeypots in the job\n',
    }),
  ),
})

export const ReplicaJobCreateTypeEnumSchema = t.Literal('replica', {
  description: '* `replica` - REPLICA',
})

export const ReplicaJobCreateRequestSchema = t.Object({
  assignee: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  type: ReplicaJobCreateTypeEnumSchema,
  task_id: t.Integer({ maximum: 9007199254740991 }),
  parent_job_id: t.Integer({ maximum: 9007199254740991 }),
})

export const JobWriteRequestSchema = t.Union([
  GroundTruthJobCreateRequestSchema,
  ReplicaJobCreateRequestSchema,
])

export const JobsSummarySchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  completed: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  validation: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const LabelTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      '* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
    default: undefined,
  },
)

export const SublabelSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 64 }),
  color: t.Optional(
    t.String({
      description:
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
    }),
  ),
  attributes: t.Optional(
    t.Array(AttributeSchema, {
      description:
        'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
      default: [],
    }),
  ),
  type: t.Optional(LabelTypeSchema),
  has_parent: t.Optional(t.Boolean()),
})

export const LabelSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ maxLength: 64 }),
  color: t.Optional(
    t.String({
      description:
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
    }),
  ),
  attributes: t.Optional(
    t.Array(AttributeSchema, {
      description:
        'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
      default: [],
    }),
  ),
  type: t.Optional(LabelTypeSchema),
  svg: t.Optional(t.String()),
  sublabels: t.Optional(t.Array(SublabelSchema)),
  project_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  task_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  parent_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  has_parent: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
})

export const LabeledImageSchema = t.Object({
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  label_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  group: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }), t.Null()]),
  ),
  source: t.Optional(t.String({ default: 'manual' })),
  frame: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  attributes: t.Optional(t.Array(AttributeValSchema, { default: [] })),
})

export const SubLabeledShapeSchema = t.Object({
  type: ShapeTypeSchema,
  occluded: t.Optional(t.Boolean({ default: false })),
  outside: t.Optional(t.Boolean({ default: false })),
  z_order: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  rotation: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 360, default: 0 })),
  points: t.Optional(t.Array(t.Number({ format: 'double' }))),
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  label_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  group: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }), t.Null()]),
  ),
  source: t.Optional(t.String({ default: 'manual' })),
  frame: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  attributes: t.Optional(t.Array(AttributeValSchema, { default: [] })),
  score: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 1, default: 1 })),
})

export const LabeledShapeSchema = t.Object({
  type: ShapeTypeSchema,
  occluded: t.Optional(t.Boolean({ default: false })),
  outside: t.Optional(t.Boolean({ default: false })),
  z_order: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  rotation: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 360, default: 0 })),
  points: t.Optional(t.Array(t.Number({ format: 'double' }))),
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  label_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  group: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }), t.Null()]),
  ),
  source: t.Optional(t.String({ default: 'manual' })),
  frame: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  attributes: t.Optional(t.Array(AttributeValSchema, { default: [] })),
  score: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 1, default: 1 })),
  elements: t.Optional(t.Array(SubLabeledShapeSchema)),
})

export const TrackedShapeSchema = t.Object({
  type: ShapeTypeSchema,
  occluded: t.Optional(t.Boolean({ default: false })),
  outside: t.Optional(t.Boolean({ default: false })),
  z_order: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  rotation: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 360, default: 0 })),
  points: t.Optional(t.Array(t.Number({ format: 'double' }))),
  attributes: t.Optional(t.Array(AttributeValSchema, { default: [] })),
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  frame: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
})

export const SubLabeledTrackSchema = t.Object({
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  label_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  group: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }), t.Null()]),
  ),
  source: t.Optional(t.String({ default: 'manual' })),
  frame: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  attributes: t.Optional(t.Array(AttributeValSchema, { default: [] })),
  shapes: t.Array(TrackedShapeSchema),
})

export const LabeledTrackSchema = t.Object({
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  label_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  group: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }), t.Null()]),
  ),
  source: t.Optional(t.String({ default: 'manual' })),
  frame: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  attributes: t.Optional(t.Array(AttributeValSchema, { default: [] })),
  shapes: t.Array(TrackedShapeSchema),
  elements: t.Optional(t.Array(SubLabeledTrackSchema)),
})

export const LabeledIntervalSchema = t.Object({
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  label_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  group: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }), t.Null()]),
  ),
  source: t.Optional(t.String({ default: 'manual' })),
  attributes: t.Optional(t.Array(AttributeValSchema, { default: [] })),
  score: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 1, default: 1 })),
  start: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Must be within the task frame bounds.',
  }),
  stop: t.Union([
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Exclusive interval end. May be one greater than the task stop frame.',
    }),
    t.Null(),
  ]),
})

export const LabeledDataSchema = t.Object({
  version: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  tags: t.Optional(t.Array(LabeledImageSchema, { default: [] })),
  shapes: t.Optional(t.Array(LabeledShapeSchema, { default: [] })),
  tracks: t.Optional(t.Array(LabeledTrackSchema, { default: [] })),
  intervals: t.Optional(t.Array(LabeledIntervalSchema, { default: [] })),
})

export const LabeledImageRequestSchema = t.Object({
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  label_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  group: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }), t.Null()]),
  ),
  source: t.Optional(t.String({ minLength: 1, default: 'manual' })),
  frame: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  attributes: t.Optional(t.Array(AttributeValRequestSchema, { default: [] })),
})

export const SubLabeledShapeRequestSchema = t.Object({
  type: ShapeTypeSchema,
  occluded: t.Optional(t.Boolean({ default: false })),
  outside: t.Optional(t.Boolean({ default: false })),
  z_order: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  rotation: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 360, default: 0 })),
  points: t.Optional(t.Array(t.Number({ format: 'double' }))),
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  label_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  group: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }), t.Null()]),
  ),
  source: t.Optional(t.String({ minLength: 1, default: 'manual' })),
  frame: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  attributes: t.Optional(t.Array(AttributeValRequestSchema, { default: [] })),
  score: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 1, default: 1 })),
})

export const LabeledShapeRequestSchema = t.Object({
  type: ShapeTypeSchema,
  occluded: t.Optional(t.Boolean({ default: false })),
  outside: t.Optional(t.Boolean({ default: false })),
  z_order: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  rotation: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 360, default: 0 })),
  points: t.Optional(t.Array(t.Number({ format: 'double' }))),
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  label_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  group: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }), t.Null()]),
  ),
  source: t.Optional(t.String({ minLength: 1, default: 'manual' })),
  frame: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  attributes: t.Optional(t.Array(AttributeValRequestSchema, { default: [] })),
  score: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 1, default: 1 })),
  elements: t.Optional(t.Array(SubLabeledShapeRequestSchema)),
})

export const TrackedShapeRequestSchema = t.Object({
  type: ShapeTypeSchema,
  occluded: t.Optional(t.Boolean({ default: false })),
  outside: t.Optional(t.Boolean({ default: false })),
  z_order: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  rotation: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 360, default: 0 })),
  points: t.Optional(t.Array(t.Number({ format: 'double' }))),
  attributes: t.Optional(t.Array(AttributeValRequestSchema, { default: [] })),
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  frame: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
})

export const SubLabeledTrackRequestSchema = t.Object({
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  label_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  group: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }), t.Null()]),
  ),
  source: t.Optional(t.String({ minLength: 1, default: 'manual' })),
  frame: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  attributes: t.Optional(t.Array(AttributeValRequestSchema, { default: [] })),
  shapes: t.Array(TrackedShapeRequestSchema),
})

export const LabeledTrackRequestSchema = t.Object({
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  label_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  group: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }), t.Null()]),
  ),
  source: t.Optional(t.String({ minLength: 1, default: 'manual' })),
  frame: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  attributes: t.Optional(t.Array(AttributeValRequestSchema, { default: [] })),
  shapes: t.Array(TrackedShapeRequestSchema),
  elements: t.Optional(t.Array(SubLabeledTrackRequestSchema)),
})

export const LabeledIntervalRequestSchema = t.Object({
  id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  label_id: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  group: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 }), t.Null()]),
  ),
  source: t.Optional(t.String({ minLength: 1, default: 'manual' })),
  attributes: t.Optional(t.Array(AttributeValRequestSchema, { default: [] })),
  score: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 1, default: 1 })),
  start: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Must be within the task frame bounds.',
  }),
  stop: t.Union([
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Exclusive interval end. May be one greater than the task stop frame.',
    }),
    t.Null(),
  ]),
})

export const LabeledDataRequestSchema = t.Object({
  version: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  tags: t.Optional(t.Array(LabeledImageRequestSchema, { default: [] })),
  shapes: t.Optional(t.Array(LabeledShapeRequestSchema, { default: [] })),
  tracks: t.Optional(t.Array(LabeledTrackRequestSchema, { default: [] })),
  intervals: t.Optional(t.Array(LabeledIntervalRequestSchema, { default: [] })),
})

export const LoginSerializerExRequestSchema = t.Object({
  username: t.Optional(t.String()),
  email: t.Optional(t.String({ format: 'email' })),
  password: t.String({ minLength: 1 }),
})

export const MembershipReadSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  user: BasicUserSchema,
  organization: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  is_active: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  joined_date: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  role: t.ReadonlyOptional(RoleEnumSchema),
  invitation: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
})

export const PlannedActivitiesEnumSchema = t.UnionEnum(
  [
    'set_up_projects',
    'annotate_data',
    'review_quality',
    'manage_annotators',
    'connect_models',
    'evaluate_for_organization',
  ],
  {
    description:
      '* `set_up_projects` - set_up_projects\n* `annotate_data` - annotate_data\n* `review_quality` - review_quality\n* `manage_annotators` - manage_annotators\n* `connect_models` - connect_models\n* `evaluate_for_organization` - evaluate_for_organization',
    default: undefined,
  },
)

export const UserSchema = t.Object({
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  username: t.String({
    pattern: '^[\\w.@+-]+$',
    maxLength: 150,
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
  first_name: t.Optional(t.String({ maxLength: 150 })),
  last_name: t.Optional(t.String({ maxLength: 150 })),
  email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
  groups: t.Array(t.String()),
  is_staff: t.Optional(
    t.Boolean({
      title: 'Staff status',
      description: 'Designates whether the user can log into this admin site.',
    }),
  ),
  is_superuser: t.Optional(
    t.Boolean({
      title: 'Superuser status',
      description:
        'Designates that this user has all permissions without explicitly assigning them.',
    }),
  ),
  is_active: t.Optional(
    t.Boolean({
      title: 'Active',
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
    }),
  ),
  last_login: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  date_joined: t.ReadonlyOptional(t.Date({ readOnly: true })),
  has_analytics_access: t.ReadonlyOptional(t.Union([t.Boolean({ readOnly: true }), t.Null()])),
  cvat_usage_reason: t.Optional(
    t.Union([CvatUsageReasonEnumSchema, BlankEnumSchema], {
      description:
        'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
    }),
  ),
  primary_role: t.Optional(
    t.String({ maxLength: 255, description: 'A predefined role code or custom role text.' }),
  ),
  planned_activities: t.Optional(
    t.Array(PlannedActivitiesEnumSchema, {
      maxItems: 6,
      description: 'Predefined activity codes selected by the user.',
    }),
  ),
  data_types: t.Optional(
    t.Array(t.String({ maxLength: 255 }), {
      maxItems: 6,
      description: 'Predefined data type codes and optionally one custom value.',
    }),
  ),
  discovery_source: t.Optional(
    t.String({ maxLength: 255, description: 'A predefined discovery source code or custom text.' }),
  ),
  email_verified: t.ReadonlyOptional(t.Union([t.Boolean({ readOnly: true }), t.Null()])),
  created_via: t.ReadonlyOptional(
    t.Union([t.Union([CreatedViaEnumSchema, NullEnumSchema], { readOnly: true }), t.Null()]),
  ),
})

export const MetaUserSchema = t.Union([UserSchema, BasicUserSchema])

export const OnlineFunctionCallRequestSchema = t.Object({
  job: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  task: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const OrganizationReadSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  slug: t.ReadonlyOptional(t.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true })),
  name: t.ReadonlyOptional(t.String({ readOnly: true })),
  description: t.ReadonlyOptional(t.String({ readOnly: true })),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  contact: t.ReadonlyOptional(t.Unknown()),
  owner: t.Union([BasicUserSchema, t.Null()]),
})

export const OrganizationWriteRequestSchema = t.Object({
  slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 16 }),
  name: t.Optional(t.String({ maxLength: 64 })),
  description: t.Optional(t.String()),
  contact: t.Optional(t.Unknown()),
})

export const PaginatedAccessTokenReadListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(AccessTokenReadSchema),
})

export const PaginatedAnnotationConflictListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(AnnotationConflictSchema),
})

export const PaginatedCloudStorageReadListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(CloudStorageReadSchema),
})

export const PaginatedCommentReadListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(CommentReadSchema),
})

export const PaginatedConsensusSettingsListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(ConsensusSettingsSchema),
})

export const PaginatedInvitationReadListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(InvitationReadSchema),
})

export const PaginatedIssueReadListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(IssueReadSchema),
})

export const PaginatedJobReadListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(JobReadSchema),
})

export const PaginatedLabelListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(LabelSchema),
})

export const PaginatedMembershipReadListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(MembershipReadSchema),
})

export const PaginatedMetaUserListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(MetaUserSchema),
})

export const PaginatedOrganizationReadListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(OrganizationReadSchema),
})

export const TasksSummarySchema = t.Object({
  count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
})

export const ProjectReadSchema = t.Object({
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  name: t.ReadonlyOptional(t.String({ readOnly: true })),
  owner: t.ReadonlyOptional(t.Union([BasicUserSchema, t.Null()])),
  assignee: t.ReadonlyOptional(t.Union([BasicUserSchema, t.Null()])),
  guide_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  bug_tracker: t.ReadonlyOptional(t.String({ readOnly: true })),
  task_subsets: t.ReadonlyOptional(t.Array(t.String(), { readOnly: true })),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  status: t.ReadonlyOptional(JobStatusSchema),
  dimension: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  organization: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true, deprecated: true }), t.Null()]),
  ),
  organization_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  target_storage: t.ReadonlyOptional(t.Union([StorageSchema, t.Null()])),
  source_storage: t.ReadonlyOptional(t.Union([StorageSchema, t.Null()])),
  tasks: TasksSummarySchema,
  labels: LabelsSummarySchema,
  assignee_updated_date: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
})

export const PaginatedProjectReadListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(ProjectReadSchema),
})

export const QualityReportTargetSchema = t.UnionEnum(['job', 'task', 'project'], {
  description: '* `job` - JOB\n* `task` - TASK\n* `project` - PROJECT',
  default: undefined,
})

export const QualityReportTasksSummarySchema = t.Object({
  total: t.Integer({ maximum: 9007199254740991, description: 'Total task count' }),
  custom: t.Integer({ maximum: 9007199254740991, description: 'Tasks with individual settings' }),
  not_configured: t.Integer({
    maximum: 9007199254740991,
    description: 'Tasks with validation not configured',
  }),
  excluded: t.Integer({ maximum: 9007199254740991, description: 'Tasks excluded by filters' }),
  included: t.Integer({
    maximum: 9007199254740991,
    description: 'Included task count = total - custom - non_configured - excluded',
  }),
  completed: t.Integer({
    maximum: 9007199254740991,
    description: 'Tasks with all enabled requirements met',
  }),
})

export const QualityReportJobsSummarySchema = t.Object({
  total: t.Integer({ maximum: 9007199254740991, description: 'Non-GT jobs in included tasks' }),
  excluded: t.Integer({ maximum: 9007199254740991, description: 'Jobs excluded by filters' }),
  not_checkable: t.Integer({
    maximum: 9007199254740991,
    description: 'Included jobs without validation frames',
  }),
  included: t.Integer({
    maximum: 9007199254740991,
    description: 'Included job count = total - excluded',
  }),
  completed: t.Integer({
    maximum: 9007199254740991,
    description: 'Jobs with all enabled requirements met',
  }),
})

export const QualityTargetMetricSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      '* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
    default: undefined,
  },
)

export const QualityReportScoreComponentsSchema = t.Object({
  valid_count: t.Integer({ maximum: 9007199254740991 }),
  missing_count: t.Integer({ maximum: 9007199254740991 }),
  extra_count: t.Integer({ maximum: 9007199254740991 }),
})

export const QualityReportRequirementCalculationStatusEnumSchema = t.UnionEnum(
  ['computed', 'not_computed'],
  { description: '* `computed` - computed\n* `not_computed` - not_computed', default: undefined },
)

export const ReasonEnumSchema = t.UnionEnum(
  ['no_annotations', 'filter_no_matches', 'required_attributes_missing'],
  {
    description:
      '* `no_annotations` - no_annotations\n* `filter_no_matches` - filter_no_matches\n* `required_attributes_missing` - required_attributes_missing',
    default: undefined,
  },
)

export const QualityReportRequirementCalculationSchema = t.Object({
  status: QualityReportRequirementCalculationStatusEnumSchema,
  reason: t.Optional(t.Union([t.Union([ReasonEnumSchema, NullEnumSchema]), t.Null()])),
})

export const QualityReportRequirementSummaryItemSchema = t.Object({
  requirement_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  name: t.String(),
  metric: QualityTargetMetricSchema,
  score: t.Union([t.Number({ format: 'double' }), t.Null()]),
  score_components: QualityReportScoreComponentsSchema,
  calculation: QualityReportRequirementCalculationSchema,
  threshold: t.Number({ format: 'double' }),
})

export const QualityReportRequirementsSummarySchema = t.Object({
  total: t.Integer({ maximum: 9007199254740991 }),
  enabled: t.Integer({ maximum: 9007199254740991 }),
  completed: t.Integer({ maximum: 9007199254740991 }),
  not_computed: t.Integer({ maximum: 9007199254740991 }),
  items: t.Array(QualityReportRequirementSummaryItemSchema),
})

export const QualityReportSummarySchema = t.Object({
  total_frames: t.Integer({ maximum: 9007199254740991 }),
  validation_frames: t.Integer({ maximum: 9007199254740991 }),
  validation_frame_share: t.Number({ format: 'double' }),
  conflict_count: t.Integer({ maximum: 9007199254740991 }),
  error_count: t.Integer({ maximum: 9007199254740991 }),
  conflicts_by_type: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 })),
  tasks: t.Optional(QualityReportTasksSummarySchema),
  jobs: t.Optional(QualityReportJobsSummarySchema),
  requirements: t.Optional(QualityReportRequirementsSummarySchema),
})

export const QualityReportSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  job_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  task_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  project_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  parent_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  target: QualityReportTargetSchema,
  summary: QualityReportSummarySchema,
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  target_last_updated: t.ReadonlyOptional(t.Date({ readOnly: true })),
  gt_last_updated: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  assignee: t.ReadonlyOptional(t.Union([BasicUserSchema, t.Null()])),
})

export const PaginatedQualityReportListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(QualityReportSchema),
})

export const SimilarityMetricEnumSchema = t.UnionEnum(['iou', 'oks', 'boundary_f', 'equality'], {
  description: '* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality',
  default: undefined,
})

export const SimilarityThresholdPolicyTypeEnumSchema = t.Literal('iou', {
  description: '* `iou` - iou',
})

export const SimilarityThresholdPolicyModeEnumSchema = t.UnionEnum(['constant', 'linear'], {
  description: '* `constant` - constant\n* `linear` - linear',
  default: undefined,
})

export const ThresholdPolicyPointSchema = t.Object({
  x: t.Number({
    format: 'double',
    minimum: 0,
    description: 'Finite GT shape area in px², strictly greater than zero.',
  }),
  y: t.Number({ format: 'double', minimum: 0, maximum: 1 }),
})

export const SimilarityThresholdPolicySchema = t.Object(
  {
    type: t.Optional(SimilarityThresholdPolicyTypeEnumSchema),
    mode: SimilarityThresholdPolicyModeEnumSchema,
    value: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 1 })),
    input: t.Optional(InputEnumSchema),
    extrapolation: t.Optional(ExtrapolationEnumSchema),
    points: t.Optional(
      t.Array(ThresholdPolicyPointSchema, {
        description: 'Required in linear mode: 2-200 points sorted by unique positive GT area.',
      }),
    ),
  },
  {
    description:
      'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
  },
)

export const QualityPointSizeBaseSchema = t.UnionEnum(['image_size', 'group_bbox_size'], {
  description: '* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
  default: undefined,
})

export const QualityRequirementListItemSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  settings_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  task_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  project_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  name: t.Optional(t.String({ maxLength: 250 })),
  is_base: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  sort_order: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  filter: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  annotation_type: t.Optional(
    t.Union([t.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  metric: t.Optional(
    t.Union([
      t.Union([QualityTargetMetricSchema, NullEnumSchema], {
        description:
          'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
      }),
      t.Null(),
    ]),
  ),
  required_score: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          'Defines the minimal quality requirements in terms of the selected target metric.',
      }),
      t.Null(),
    ]),
  ),
  parent_requirement: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The parent requirement. Child requirements inherit comparison settings from it.',
      }),
      t.Null(),
    ]),
  ),
  similarity_metric: t.Optional(
    t.Union([
      t.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema], {
        description:
          "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
      }),
      t.Null(),
    ]),
  ),
  iou_threshold: t.Optional(
    t.Union([
      t.Union([t.Number({ minimum: 0, maximum: 1 }), SimilarityThresholdPolicySchema], {
        description:
          "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
      }),
      t.Null(),
    ]),
  ),
  oks_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  boundary_f_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  boundary_f_tolerance: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        description:
          "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  point_size: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      }),
      t.Null(),
    ]),
  ),
  point_size_base: t.Optional(
    t.Union([
      t.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema], {
        description:
          'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
      }),
      t.Null(),
    ]),
  ),
  line_thickness: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      }),
      t.Null(),
    ]),
  ),
  match_orientation: t.Optional(
    t.Union([
      t.Boolean({ description: 'Enables or disables polyline orientation comparison' }),
      t.Null(),
    ]),
  ),
  line_orientation_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  match_groups: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      }),
      t.Null(),
    ]),
  ),
  group_match_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  check_covered_annotations: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
      }),
      t.Null(),
    ]),
  ),
  object_visibility_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  panoptic_comparison: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Use only the visible part of the masks and polygons in comparisons\n',
      }),
      t.Null(),
    ]),
  ),
  attribute_comparison: t.Optional(t.Union([AttributeComparisonSchema, t.Null()])),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const PaginatedQualityRequirementListItemListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(QualityRequirementListItemSchema),
})

export const QualitySettingsSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  task_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  project_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  job_filter: t.Optional(
    t.String({
      maxLength: 1024,
      description:
        "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
    }),
  ),
  inherit: t.Optional(
    t.Boolean({
      description:
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
    }),
  ),
  max_validations_per_job: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
    }),
  ),
  requirements: t.Optional(t.Array(QualityRequirementListItemSchema)),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const PaginatedQualitySettingsListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(QualitySettingsSchema),
})

export const RequestStatusSchema = t.UnionEnum(['queued', 'started', 'failed', 'finished'], {
  description:
    '* `queued` - Queued\n* `started` - Started\n* `failed` - Failed\n* `finished` - Finished',
  default: undefined,
})

export const RequestDataOperationSchema = t.Object({
  type: t.String(),
  target: t.String(),
  project_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  task_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  job_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  org_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  format: t.Optional(t.Union([t.String(), t.Null()])),
  function_id: t.Optional(t.Union([t.String(), t.Null()])),
  lightweight: t.Optional(t.Union([t.Boolean(), t.Null()])),
})

export const UserIdentifiersSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  username: t.String({
    pattern: '^[\\w.@+-]+$',
    maxLength: 150,
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
})

export const RequestSchema = t.Object({
  status: RequestStatusSchema,
  message: t.ReadonlyOptional(t.String({ readOnly: true })),
  id: t.String(),
  operation: RequestDataOperationSchema,
  progress: t.ReadonlyOptional(
    t.Union([t.Number({ format: 'double', minimum: 0, maximum: 1, readOnly: true }), t.Null()]),
  ),
  created_date: t.Date(),
  started_date: t.Optional(t.Union([t.Date(), t.Null()])),
  finished_date: t.Optional(t.Union([t.Date(), t.Null()])),
  expiry_date: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  owner: t.ReadonlyOptional(UserIdentifiersSchema),
  result_url: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
  result_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const PaginatedRequestListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(RequestSchema),
})

export const TaskReadSchema = t.Object({
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  name: t.ReadonlyOptional(t.String({ readOnly: true })),
  project_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  project_name: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  owner: t.Optional(t.Union([BasicUserSchema, t.Null()])),
  assignee: t.Optional(t.Union([BasicUserSchema, t.Null()])),
  bug_tracker: t.ReadonlyOptional(t.String({ readOnly: true })),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  overlap: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  segment_size: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  initial_replicas: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  status: t.ReadonlyOptional(JobStatusSchema),
  data_chunk_size: t.ReadonlyOptional(
    t.Union([t.Integer({ minimum: 0, maximum: 2147483647, readOnly: true }), t.Null()]),
  ),
  data_original_chunk_type: t.ReadonlyOptional(ChunkTypeSchema),
  data_compressed_chunk_type: t.ReadonlyOptional(ChunkTypeSchema),
  data_cloud_storage_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  guide_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  size: t.ReadonlyOptional(t.Integer({ minimum: 0, maximum: 2147483647, readOnly: true })),
  image_quality: t.ReadonlyOptional(t.Integer({ minimum: 0, maximum: 32767, readOnly: true })),
  data: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  dimension: t.ReadonlyOptional(t.String({ readOnly: true })),
  mode: t.ReadonlyOptional(t.String({ readOnly: true })),
  media_type: t.ReadonlyOptional(t.String({ readOnly: true })),
  subset: t.ReadonlyOptional(t.String({ readOnly: true })),
  organization_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  organization: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true, deprecated: true }), t.Null()]),
  ),
  target_storage: t.Optional(t.Union([StorageSchema, t.Null()])),
  source_storage: t.Optional(t.Union([StorageSchema, t.Null()])),
  jobs: JobsSummarySchema,
  labels: LabelsSummarySchema,
  assignee_updated_date: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
  validation_mode: t.Optional(
    t.Union([
      t.String({
        description: 'Describes how the task validation is performed. Configured at task creation',
      }),
      t.Null(),
    ]),
  ),
})

export const PaginatedTaskReadListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(TaskReadSchema),
})

export const UserGrowthDataSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  owner: t.ReadonlyOptional(BasicUserSchema),
  github_prompt_shown: t.Optional(t.Boolean()),
  github_prompt_support_clicked: t.Optional(t.Boolean()),
  github_prompt_enabled: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  promotion_notifications_allowed: t.Optional(t.Boolean()),
})

export const PaginatedUserGrowthDataListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(UserGrowthDataSchema),
})

export const WebhookDeliveryReadSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  webhook_id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  event: t.ReadonlyOptional(t.String({ readOnly: true })),
  status_code: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  redelivery: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  attempt: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  request_duration: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  changed_fields: t.ReadonlyOptional(t.String({ readOnly: true, deprecated: true })),
  request: t.ReadonlyOptional(t.Unknown()),
  response: t.ReadonlyOptional(t.Unknown()),
})

export const PaginatedWebhookDeliveryReadListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(WebhookDeliveryReadSchema),
})

export const WebhookTypeSchema = t.UnionEnum(['organization', 'project', 'server'], {
  description: '* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER',
  default: undefined,
})

export const WebhookContentTypeSchema = t.Literal('application/json', {
  description: '* `application/json` - JSON',
})

export const WebhookReadSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  target_url: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  description: t.ReadonlyOptional(t.String({ readOnly: true })),
  type: WebhookTypeSchema,
  content_type: WebhookContentTypeSchema,
  is_active: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  enable_ssl: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  owner: t.ReadonlyOptional(t.Union([BasicUserSchema, t.Null()])),
  project_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  organization: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  events: t.ReadonlyOptional(t.Array(EventsEnumSchema, { readOnly: true })),
  last_status: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  last_delivery_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const PaginatedWebhookReadListSchema = t.Object({
  count: t.Integer({ maximum: 9007199254740991, example: 123 }),
  next: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=4' }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({ format: 'uri', example: 'http://api.example.org/accounts/?page=2' }),
      t.Null(),
    ]),
  ),
  results: t.Array(WebhookReadSchema),
})

export const PasswordChangeRequestSchema = t.Object({
  old_password: t.String({ minLength: 1, writeOnly: true }),
  new_password1: t.String({ minLength: 8, maxLength: 256, writeOnly: true }),
  new_password2: t.String({ minLength: 8, maxLength: 256, writeOnly: true }),
})

export const PasswordResetConfirmRequestSchema = t.Object(
  {
    new_password1: t.String({ minLength: 8, maxLength: 256, writeOnly: true }),
    new_password2: t.String({ minLength: 8, maxLength: 256, writeOnly: true }),
    uid: t.String({ minLength: 1 }),
    token: t.String({ minLength: 1 }),
  },
  { description: 'Serializer for confirming a password reset attempt.' },
)

export const PasswordResetSerializerExRequestSchema = t.Object(
  { email: t.String({ format: 'email', minLength: 1 }) },
  { description: 'Serializer for requesting a password reset e-mail.' },
)

export const PatchedAccessTokenWriteRequestSchema = t.Object({
  name: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 50,
      description: "A free-form name for the token. Doesn't have to be unique",
    }),
  ),
  expiry_date: t.Optional(
    t.Union([
      t.Date({
        title: 'Expires',
        description:
          'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
      }),
      t.Null(),
    ]),
  ),
  read_only: t.Optional(t.Boolean()),
})

export const PatchedAnnotationGuideWriteRequestSchema = t.Object({
  task_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  project_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  markdown: t.Optional(t.String()),
})

export const PatchedCloudStorageWriteRequestSchema = t.Object({
  provider_type: t.Optional(ProviderTypeEnumSchema),
  resource: t.Optional(t.String({ minLength: 1, maxLength: 222 })),
  display_name: t.Optional(t.String({ minLength: 1, maxLength: 63 })),
  owner: t.Optional(BasicUserRequestSchema),
  credentials_type: t.Optional(CredentialsTypeEnumSchema),
  session_token: t.Optional(t.String({ maxLength: 440 })),
  account_name: t.Optional(t.String({ maxLength: 24 })),
  key: t.Optional(t.String({ maxLength: 40 })),
  secret_key: t.Optional(t.String({ maxLength: 64 })),
  connection_string: t.Optional(t.String({ maxLength: 1024 })),
  key_file: t.Optional(t.File()),
  specific_attributes: t.Optional(t.String({ maxLength: 1024 })),
  description: t.Optional(t.String()),
  manifests: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 1024 }), { default: [] })),
})

export const PatchedCommentWriteRequestSchema = t.Object({
  message: t.Optional(t.String({ minLength: 1 })),
})

export const PatchedConsensusSettingsRequestSchema = t.Object({
  iou_threshold: t.Optional(
    t.Number({
      format: 'double',
      minimum: 0,
      maximum: 1,
      description: 'Pairwise annotation matching IoU threshold',
    }),
  ),
})

export const PatchedDataMetaWriteRequestSchema = t.Object({
  deleted_frames: t.Optional(t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }))),
  cloud_storage_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const PatchedIssueWriteRequestSchema = t.Object({
  position: t.Optional(t.Array(t.Number({ format: 'double' }))),
  assignee: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  resolved: t.Optional(t.Boolean()),
})

export const PatchedJobDataMetaWriteRequestSchema = t.Object({
  deleted_frames: t.Optional(t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }))),
})

export const PatchedJobValidationLayoutWriteRequestSchema = t.Object({
  frame_selection_method: t.Optional(FrameSelectionMethodSchema),
  honeypot_real_frames: t.Optional(
    t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
      description:
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
    }),
  ),
})

export const PatchedJobWriteRequestSchema = t.Object({
  assignee: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  stage: t.Optional(JobStageSchema),
  state: t.Optional(OperationStatusSchema),
})

export const SublabelRequestSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ minLength: 1, maxLength: 64 }),
  color: t.Optional(
    t.String({
      description:
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
    }),
  ),
  attributes: t.Optional(
    t.Array(AttributeRequestSchema, {
      description:
        'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
      default: [],
    }),
  ),
  type: t.Optional(LabelTypeSchema),
  has_parent: t.Optional(t.Boolean()),
})

export const PatchedLabelRequestSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  color: t.Optional(
    t.String({
      description:
        'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
    }),
  ),
  attributes: t.Optional(
    t.Array(AttributeRequestSchema, {
      description:
        'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
      default: [],
    }),
  ),
  deleted: t.Optional(
    t.Boolean({
      description: 'Delete the label. Only applicable in the PATCH methods of a project or a task.',
      writeOnly: true,
    }),
  ),
  type: t.Optional(LabelTypeSchema),
  svg: t.Optional(t.String()),
  sublabels: t.Optional(t.Array(SublabelRequestSchema)),
})

export const PatchedLabeledDataRequestSchema = t.Object({
  version: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  tags: t.Optional(t.Array(LabeledImageRequestSchema, { default: [] })),
  shapes: t.Optional(t.Array(LabeledShapeRequestSchema, { default: [] })),
  tracks: t.Optional(t.Array(LabeledTrackRequestSchema, { default: [] })),
  intervals: t.Optional(t.Array(LabeledIntervalRequestSchema, { default: [] })),
})

export const PatchedMembershipWriteRequestSchema = t.Object({ role: t.Optional(RoleEnumSchema) })

export const PatchedOrganizationWriteRequestSchema = t.Object({
  slug: t.Optional(t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 16 })),
  name: t.Optional(t.String({ maxLength: 64 })),
  description: t.Optional(t.String()),
  contact: t.Optional(t.Unknown()),
})

export const StorageRequestSchema = t.Object({
  location: t.Optional(LocationEnumSchema),
  cloud_storage_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const PatchedProjectWriteRequestSchema = t.Object({
  name: t.Optional(t.String({ minLength: 1, maxLength: 256 })),
  labels: t.Optional(t.Array(PatchedLabelRequestSchema, { default: [], writeOnly: true })),
  owner_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, writeOnly: true }), t.Null()]),
  ),
  assignee_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, writeOnly: true }), t.Null()]),
  ),
  bug_tracker: t.Optional(t.String({ maxLength: 2000 })),
  target_storage: t.Optional(StorageRequestSchema),
  source_storage: t.Optional(StorageRequestSchema),
  organization_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, writeOnly: true }), t.Null()]),
  ),
})

export const ThresholdPolicyPointRequestSchema = t.Object({
  x: t.Number({
    format: 'double',
    minimum: 0,
    description: 'Finite GT shape area in px², strictly greater than zero.',
  }),
  y: t.Number({ format: 'double', minimum: 0, maximum: 1 }),
})

export const SimilarityThresholdPolicyRequestSchema = t.Object(
  {
    type: t.Optional(SimilarityThresholdPolicyTypeEnumSchema),
    mode: SimilarityThresholdPolicyModeEnumSchema,
    value: t.Optional(t.Number({ format: 'double', minimum: 0, maximum: 1 })),
    input: t.Optional(InputEnumSchema),
    extrapolation: t.Optional(ExtrapolationEnumSchema),
    points: t.Optional(
      t.Array(ThresholdPolicyPointRequestSchema, {
        description: 'Required in linear mode: 2-200 points sorted by unique positive GT area.',
      }),
    ),
  },
  {
    description:
      'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
  },
)

export const PatchedQualityRequirementRequestSchema = t.Object({
  settings_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String({ minLength: 1, maxLength: 250 })),
  sort_order: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  filter: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  annotation_type: t.Optional(
    t.Union([t.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  metric: t.Optional(
    t.Union([
      t.Union([QualityTargetMetricSchema, NullEnumSchema], {
        description:
          'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
      }),
      t.Null(),
    ]),
  ),
  required_score: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          'Defines the minimal quality requirements in terms of the selected target metric.',
      }),
      t.Null(),
    ]),
  ),
  parent_requirement: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The parent requirement. Child requirements inherit comparison settings from it.',
      }),
      t.Null(),
    ]),
  ),
  similarity_metric: t.Optional(
    t.Union([
      t.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema], {
        description:
          "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
      }),
      t.Null(),
    ]),
  ),
  iou_threshold: t.Optional(
    t.Union([
      t.Union([t.Number({ minimum: 0, maximum: 1 }), SimilarityThresholdPolicyRequestSchema], {
        description:
          "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
      }),
      t.Null(),
    ]),
  ),
  oks_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  boundary_f_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  boundary_f_tolerance: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        description:
          "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  point_size: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      }),
      t.Null(),
    ]),
  ),
  point_size_base: t.Optional(
    t.Union([
      t.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema], {
        description:
          'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
      }),
      t.Null(),
    ]),
  ),
  line_thickness: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      }),
      t.Null(),
    ]),
  ),
  match_orientation: t.Optional(
    t.Union([
      t.Boolean({ description: 'Enables or disables polyline orientation comparison' }),
      t.Null(),
    ]),
  ),
  line_orientation_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  match_groups: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      }),
      t.Null(),
    ]),
  ),
  group_match_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  check_covered_annotations: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
      }),
      t.Null(),
    ]),
  ),
  object_visibility_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  panoptic_comparison: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Use only the visible part of the masks and polygons in comparisons\n',
      }),
      t.Null(),
    ]),
  ),
  attribute_comparison: t.Optional(t.Union([AttributeComparisonRequestSchema, t.Null()])),
})

export const QualityRequirementListItemRequestSchema = t.Object({
  settings_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String({ minLength: 1, maxLength: 250 })),
  sort_order: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  filter: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  annotation_type: t.Optional(
    t.Union([t.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  metric: t.Optional(
    t.Union([
      t.Union([QualityTargetMetricSchema, NullEnumSchema], {
        description:
          'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
      }),
      t.Null(),
    ]),
  ),
  required_score: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          'Defines the minimal quality requirements in terms of the selected target metric.',
      }),
      t.Null(),
    ]),
  ),
  parent_requirement: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The parent requirement. Child requirements inherit comparison settings from it.',
      }),
      t.Null(),
    ]),
  ),
  similarity_metric: t.Optional(
    t.Union([
      t.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema], {
        description:
          "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
      }),
      t.Null(),
    ]),
  ),
  iou_threshold: t.Optional(
    t.Union([
      t.Union([t.Number({ minimum: 0, maximum: 1 }), SimilarityThresholdPolicyRequestSchema], {
        description:
          "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
      }),
      t.Null(),
    ]),
  ),
  oks_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  boundary_f_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  boundary_f_tolerance: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        description:
          "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  point_size: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      }),
      t.Null(),
    ]),
  ),
  point_size_base: t.Optional(
    t.Union([
      t.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema], {
        description:
          'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
      }),
      t.Null(),
    ]),
  ),
  line_thickness: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      }),
      t.Null(),
    ]),
  ),
  match_orientation: t.Optional(
    t.Union([
      t.Boolean({ description: 'Enables or disables polyline orientation comparison' }),
      t.Null(),
    ]),
  ),
  line_orientation_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  match_groups: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      }),
      t.Null(),
    ]),
  ),
  group_match_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  check_covered_annotations: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
      }),
      t.Null(),
    ]),
  ),
  object_visibility_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  panoptic_comparison: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Use only the visible part of the masks and polygons in comparisons\n',
      }),
      t.Null(),
    ]),
  ),
  attribute_comparison: t.Optional(t.Union([AttributeComparisonRequestSchema, t.Null()])),
})

export const PatchedQualitySettingsRequestSchema = t.Object({
  job_filter: t.Optional(
    t.String({
      maxLength: 1024,
      description:
        "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
    }),
  ),
  inherit: t.Optional(
    t.Boolean({
      description:
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
    }),
  ),
  max_validations_per_job: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
    }),
  ),
  requirements: t.Optional(t.Array(QualityRequirementListItemRequestSchema)),
})

export const PatchedTaskValidationLayoutWriteRequestSchema = t.Object({
  disabled_frames: t.Optional(
    t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
      description: 'The list of frame ids to be excluded from validation\n',
    }),
  ),
  frame_selection_method: t.Optional(FrameSelectionMethodSchema),
  honeypot_real_frames: t.Optional(
    t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
      description:
        'The list of frame ids. Applicable only to the "manual" frame selection method\n',
    }),
  ),
})

export const PatchedTaskWriteRequestSchema = t.Object({
  name: t.Optional(t.String({ minLength: 1, maxLength: 256 })),
  project_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  owner_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, writeOnly: true }), t.Null()]),
  ),
  assignee_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, writeOnly: true }), t.Null()]),
  ),
  bug_tracker: t.Optional(t.String({ maxLength: 2000 })),
  labels: t.Optional(t.Array(PatchedLabelRequestSchema)),
  subset: t.Optional(t.String({ maxLength: 64 })),
  target_storage: t.Optional(StorageRequestSchema),
  source_storage: t.Optional(StorageRequestSchema),
  organization_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, writeOnly: true }), t.Null()]),
  ),
})

export const PatchedUserGrowthDataRequestSchema = t.Object({
  github_prompt_shown: t.Optional(t.Boolean()),
  github_prompt_support_clicked: t.Optional(t.Boolean()),
  promotion_notifications_allowed: t.Optional(t.Boolean()),
})

export const PatchedUserRequestSchema = t.Object({
  username: t.Optional(
    t.String({
      pattern: '^[\\w.@+-]+$',
      minLength: 1,
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
  ),
  first_name: t.Optional(t.String({ maxLength: 150 })),
  last_name: t.Optional(t.String({ maxLength: 150 })),
  email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
  groups: t.Optional(t.Array(t.String({ minLength: 1 }))),
  is_staff: t.Optional(
    t.Boolean({
      title: 'Staff status',
      description: 'Designates whether the user can log into this admin site.',
    }),
  ),
  is_superuser: t.Optional(
    t.Boolean({
      title: 'Superuser status',
      description:
        'Designates that this user has all permissions without explicitly assigning them.',
    }),
  ),
  is_active: t.Optional(
    t.Boolean({
      title: 'Active',
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
    }),
  ),
  cvat_usage_reason: t.Optional(
    t.Union([CvatUsageReasonEnumSchema, BlankEnumSchema], {
      description:
        'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
    }),
  ),
  primary_role: t.Optional(
    t.String({ maxLength: 255, description: 'A predefined role code or custom role text.' }),
  ),
  planned_activities: t.Optional(
    t.Array(PlannedActivitiesEnumSchema, {
      maxItems: 6,
      description: 'Predefined activity codes selected by the user.',
    }),
  ),
  data_types: t.Optional(
    t.Array(t.String({ minLength: 1, maxLength: 255 }), {
      maxItems: 6,
      description: 'Predefined data type codes and optionally one custom value.',
    }),
  ),
  discovery_source: t.Optional(
    t.String({ maxLength: 255, description: 'A predefined discovery source code or custom text.' }),
  ),
})

export const PatchedWebhookWriteRequestSchema = t.Object({
  target_url: t.Optional(t.String({ format: 'uri', minLength: 1, maxLength: 8192 })),
  description: t.Optional(t.String({ maxLength: 128 })),
  content_type: t.Optional(WebhookContentTypeSchema),
  secret: t.Optional(t.String({ maxLength: 64 })),
  is_active: t.Optional(t.Boolean()),
  enable_ssl: t.Optional(t.Boolean()),
  events: t.Optional(t.Array(EventsEnumSchema, { writeOnly: true })),
})

export const PluginsSchema = t.Object({ ANALYTICS: t.Boolean(), MODELS: t.Boolean() })

export const ProjectFileRequestSchema = t.Object({ project_file: t.File() })

export const ProjectWriteRequestSchema = t.Object({
  name: t.String({ minLength: 1, maxLength: 256 }),
  labels: t.Optional(t.Array(PatchedLabelRequestSchema, { default: [], writeOnly: true })),
  owner_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, writeOnly: true }), t.Null()]),
  ),
  assignee_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, writeOnly: true }), t.Null()]),
  ),
  bug_tracker: t.Optional(t.String({ maxLength: 2000 })),
  target_storage: t.Optional(StorageRequestSchema),
  source_storage: t.Optional(StorageRequestSchema),
})

export const QualityReportConfusionMatrixAxesSchema = t.Object({
  cols: t.String(),
  rows: t.String(),
})

export const QualityReportTargetMetricSummaryMetricEnumSchema = t.UnionEnum(
  ['accuracy', 'precision', 'recall', 'jaccard_index', 'dice'],
  {
    description:
      '* `accuracy` - accuracy\n* `precision` - precision\n* `recall` - recall\n* `jaccard_index` - jaccard_index\n* `dice` - dice',
    default: undefined,
  },
)

export const QualityReportTargetMetricValuesSchema = t.Object({
  micro: t.Union([t.Number({ format: 'double' }), t.Null()]),
  mean: t.Union([t.Number({ format: 'double' }), t.Null()]),
  label: t.Union([t.Number({ format: 'double' }), t.Null()]),
})

export const QualityReportTargetMetricSummarySchema = t.Object({
  metric: QualityReportTargetMetricSummaryMetricEnumSchema,
  aggregation: AggregationEnumSchema,
  values: QualityReportTargetMetricValuesSchema,
  worst_labels: t.Array(t.String()),
})

export const QualityReportConfusionMatrixSchema = t.Object({
  labels: t.Array(t.String()),
  rows: t.Array(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  axes: QualityReportConfusionMatrixAxesSchema,
  precision: t.Union([t.Array(t.Number({ format: 'double' })), t.Null()]),
  recall: t.Union([t.Array(t.Number({ format: 'double' })), t.Null()]),
  accuracy: t.Union([t.Array(t.Number({ format: 'double' })), t.Null()]),
  jaccard_index: t.Union([t.Array(t.Number({ format: 'double' })), t.Null()]),
  dice: t.Union([t.Array(t.Number({ format: 'double' })), t.Null()]),
  target_metric_summary: QualityReportTargetMetricSummarySchema,
})

export const QualityReportCreateRequestSchema = t.Object({
  task_id: t.Optional(t.Integer({ maximum: 9007199254740991, writeOnly: true })),
  project_id: t.Optional(t.Integer({ maximum: 9007199254740991, writeOnly: true })),
})

export const QualityRequirementSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  settings_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  task_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  project_id: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  name: t.Optional(t.String({ maxLength: 250 })),
  is_base: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  sort_order: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  filter: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  annotation_type: t.Optional(
    t.Union([t.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  metric: t.Optional(
    t.Union([
      t.Union([QualityTargetMetricSchema, NullEnumSchema], {
        description:
          'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
      }),
      t.Null(),
    ]),
  ),
  required_score: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          'Defines the minimal quality requirements in terms of the selected target metric.',
      }),
      t.Null(),
    ]),
  ),
  parent_requirement: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The parent requirement. Child requirements inherit comparison settings from it.',
      }),
      t.Null(),
    ]),
  ),
  effective: t.ReadonlyOptional(t.Object({}, { readOnly: true })),
  similarity_metric: t.Optional(
    t.Union([
      t.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema], {
        description:
          "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
      }),
      t.Null(),
    ]),
  ),
  iou_threshold: t.Optional(
    t.Union([
      t.Union([t.Number({ minimum: 0, maximum: 1 }), SimilarityThresholdPolicySchema], {
        description:
          "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
      }),
      t.Null(),
    ]),
  ),
  oks_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  boundary_f_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  boundary_f_tolerance: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        description:
          "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  point_size: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      }),
      t.Null(),
    ]),
  ),
  point_size_base: t.Optional(
    t.Union([
      t.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema], {
        description:
          'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
      }),
      t.Null(),
    ]),
  ),
  line_thickness: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      }),
      t.Null(),
    ]),
  ),
  match_orientation: t.Optional(
    t.Union([
      t.Boolean({ description: 'Enables or disables polyline orientation comparison' }),
      t.Null(),
    ]),
  ),
  line_orientation_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  match_groups: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      }),
      t.Null(),
    ]),
  ),
  group_match_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  check_covered_annotations: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
      }),
      t.Null(),
    ]),
  ),
  object_visibility_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  panoptic_comparison: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Use only the visible part of the masks and polygons in comparisons\n',
      }),
      t.Null(),
    ]),
  ),
  attribute_comparison: t.Optional(t.Union([AttributeComparisonSchema, t.Null()])),
  created_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updated_date: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const QualityRequirementBulkCreateNodeRequestSchema = t.Recursive((Self) =>
  t.Object({
    name: t.String({ minLength: 1, maxLength: 250 }),
    sort_order: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
    annotation_type: t.Optional(
      t.Union([t.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
    ),
    metric: t.Optional(
      t.Union([
        t.Union([QualityTargetMetricSchema, NullEnumSchema], {
          description:
            'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
        }),
        t.Null(),
      ]),
    ),
    required_score: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 0,
          maximum: 1,
          description:
            'Defines the minimal quality requirements in terms of the selected target metric.',
        }),
        t.Null(),
      ]),
    ),
    parent_requirement: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Required for root requirements and forbidden for nested requirements. Must identify an existing requirement from the selected quality settings.',
        }),
        t.Null(),
      ]),
    ),
    similarity_metric: t.Optional(
      t.Union([
        t.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema], {
          description:
            "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
        }),
        t.Null(),
      ]),
    ),
    iou_threshold: t.Optional(
      t.Union([
        t.Union([t.Number({ minimum: 0, maximum: 1 }), SimilarityThresholdPolicyRequestSchema], {
          description:
            "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
        }),
        t.Null(),
      ]),
    ),
    oks_threshold: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 0,
          maximum: 1,
          description:
            "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
        }),
        t.Null(),
      ]),
    ),
    boundary_f_threshold: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 0,
          maximum: 1,
          description:
            "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
        }),
        t.Null(),
      ]),
    ),
    boundary_f_tolerance: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 0,
          description:
            "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
        }),
        t.Null(),
      ]),
    ),
    point_size: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 0,
          maximum: 1,
          description:
            'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
        }),
        t.Null(),
      ]),
    ),
    point_size_base: t.Optional(
      t.Union([
        t.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema], {
          description:
            'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
        }),
        t.Null(),
      ]),
    ),
    line_thickness: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 0,
          maximum: 1,
          description:
            "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
        }),
        t.Null(),
      ]),
    ),
    match_orientation: t.Optional(
      t.Union([
        t.Boolean({ description: 'Enables or disables polyline orientation comparison' }),
        t.Null(),
      ]),
    ),
    line_orientation_threshold: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 0,
          maximum: 1,
          description:
            "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
        }),
        t.Null(),
      ]),
    ),
    match_groups: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
        }),
        t.Null(),
      ]),
    ),
    group_match_threshold: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 0,
          maximum: 1,
          description:
            "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
        }),
        t.Null(),
      ]),
    ),
    check_covered_annotations: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
        }),
        t.Null(),
      ]),
    ),
    object_visibility_threshold: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 0,
          maximum: 1,
          description:
            "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
        }),
        t.Null(),
      ]),
    ),
    panoptic_comparison: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Use only the visible part of the masks and polygons in comparisons\n',
        }),
        t.Null(),
      ]),
    ),
    attribute_comparison: t.Optional(t.Union([AttributeComparisonRequestSchema, t.Null()])),
    children: t.Optional(
      t.Array(Self, {
        description:
          'Nested requirements to create. Their parent is determined by their position in the hierarchy.',
      }),
    ),
  }),
)

export const QualityRequirementBulkCreateRequestSchema = t.Object({
  settings_id: t.Integer({ maximum: 9007199254740991 }),
  requirements: t.Array(QualityRequirementBulkCreateNodeRequestSchema),
})

export const QualityRequirementRequestSchema = t.Object({
  settings_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String({ minLength: 1, maxLength: 250 })),
  sort_order: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  filter: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  annotation_type: t.Optional(
    t.Union([t.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]), t.Null()]),
  ),
  metric: t.Optional(
    t.Union([
      t.Union([QualityTargetMetricSchema, NullEnumSchema], {
        description:
          'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
      }),
      t.Null(),
    ]),
  ),
  required_score: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          'Defines the minimal quality requirements in terms of the selected target metric.',
      }),
      t.Null(),
    ]),
  ),
  parent_requirement: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The parent requirement. Child requirements inherit comparison settings from it.',
      }),
      t.Null(),
    ]),
  ),
  similarity_metric: t.Optional(
    t.Union([
      t.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema], {
        description:
          "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
      }),
      t.Null(),
    ]),
  ),
  iou_threshold: t.Optional(
    t.Union([
      t.Union([t.Number({ minimum: 0, maximum: 1 }), SimilarityThresholdPolicyRequestSchema], {
        description:
          "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
      }),
      t.Null(),
    ]),
  ),
  oks_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  boundary_f_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  boundary_f_tolerance: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        description:
          "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
      }),
      t.Null(),
    ]),
  ),
  point_size: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
      }),
      t.Null(),
    ]),
  ),
  point_size_base: t.Optional(
    t.Union([
      t.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema], {
        description:
          'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
      }),
      t.Null(),
    ]),
  ),
  line_thickness: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
      }),
      t.Null(),
    ]),
  ),
  match_orientation: t.Optional(
    t.Union([
      t.Boolean({ description: 'Enables or disables polyline orientation comparison' }),
      t.Null(),
    ]),
  ),
  line_orientation_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  match_groups: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
      }),
      t.Null(),
    ]),
  ),
  group_match_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  check_covered_annotations: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
      }),
      t.Null(),
    ]),
  ),
  object_visibility_threshold: t.Optional(
    t.Union([
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
      }),
      t.Null(),
    ]),
  ),
  panoptic_comparison: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Use only the visible part of the masks and polygons in comparisons\n',
      }),
      t.Null(),
    ]),
  ),
  attribute_comparison: t.Optional(t.Union([AttributeComparisonRequestSchema, t.Null()])),
})

export const QualitySettingsRequestSchema = t.Object({
  job_filter: t.Optional(
    t.String({
      maxLength: 1024,
      description:
        "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
    }),
  ),
  inherit: t.Optional(
    t.Boolean({
      description:
        'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
    }),
  ),
  max_validations_per_job: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
    }),
  ),
  requirements: t.Optional(t.Array(QualityRequirementListItemRequestSchema)),
})

export const RegisterSerializerExSchema = t.Object({
  username: t.String({ minLength: 5, maxLength: 150 }),
  email: t.Optional(t.String({ format: 'email', maxLength: 254 })),
  first_name: t.Optional(t.String({ maxLength: 150 })),
  last_name: t.Optional(t.String({ maxLength: 150 })),
  email_verification_required: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  key: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
})

export const RegisterSerializerExRequestSchema = t.Object({
  username: t.String({ minLength: 5, maxLength: 150 }),
  email: t.Optional(t.String({ format: 'email', minLength: 1, maxLength: 254 })),
  password1: t.String({ minLength: 8, maxLength: 256, writeOnly: true }),
  password2: t.String({ minLength: 8, maxLength: 256, writeOnly: true }),
  first_name: t.Optional(t.String({ minLength: 1, maxLength: 150 })),
  last_name: t.Optional(t.String({ minLength: 1, maxLength: 150 })),
})

export const RestAuthDetailSchema = t.Object({
  detail: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const RqStatusStateEnumSchema = t.UnionEnum(['Queued', 'Started', 'Finished', 'Failed'], {
  description:
    '* `Queued` - Queued\n* `Started` - Started\n* `Finished` - Finished\n* `Failed` - Failed',
  default: undefined,
})

export const RqStatusSchema = t.Object({
  state: RqStatusStateEnumSchema,
  message: t.Optional(t.String({ default: '' })),
  progress: t.Optional(t.Number({ format: 'double', maximum: 100, default: 0 })),
})

export const TaskFileRequestSchema = t.Object({ task_file: t.File() })

export const TaskValidationLayoutReadSchema = t.Object({
  mode: t.ReadonlyOptional(
    t.Union([t.Union([ValidationModeSchema, NullEnumSchema], { readOnly: true }), t.Null()]),
  ),
  frames_per_job_count: t.ReadonlyOptional(
    t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
  ),
  validation_frames: t.Optional(
    t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
      description: 'The list of frame ids to be used for validation\n',
    }),
  ),
  disabled_frames: t.Optional(
    t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
      description: 'The list of frame ids excluded from validation\n',
    }),
  ),
  honeypot_count: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  honeypot_frames: t.Optional(
    t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
      description: 'The list of frame ids for all honeypots in the task\n',
    }),
  ),
  honeypot_real_frames: t.Optional(
    t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
      description: 'The list of real (validation) frame ids for all honeypots in the task\n',
    }),
  ),
})

export const TaskWriteRequestSchema = t.Object({
  name: t.String({ minLength: 1, maxLength: 256 }),
  project_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  owner_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, writeOnly: true }), t.Null()]),
  ),
  assignee_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, writeOnly: true }), t.Null()]),
  ),
  bug_tracker: t.Optional(t.String({ maxLength: 2000 })),
  overlap: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()])),
  segment_size: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  labels: t.Optional(t.Array(PatchedLabelRequestSchema)),
  subset: t.Optional(t.String({ maxLength: 64 })),
  target_storage: t.Optional(StorageRequestSchema),
  source_storage: t.Optional(StorageRequestSchema),
  initial_replicas: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 2147483647,
      description:
        'The number of replica jobs for each annotation job. Configured at task creation',
    }),
  ),
  consensus_replicas: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
      writeOnly: true,
      deprecated: true,
    }),
  ),
})

export const TokenSchema = t.Object(
  { key: t.String({ maxLength: 40 }) },
  { description: 'Serializer for Token model.' },
)

export const WebhookWriteRequestSchema = t.Object({
  target_url: t.String({ format: 'uri', minLength: 1, maxLength: 8192 }),
  description: t.Optional(t.String({ maxLength: 128 })),
  type: WebhookTypeSchema,
  content_type: t.Optional(WebhookContentTypeSchema),
  secret: t.Optional(t.String({ maxLength: 64 })),
  is_active: t.Optional(t.Boolean()),
  enable_ssl: t.Optional(t.Boolean()),
  project_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, writeOnly: true }), t.Null()]),
  ),
  events: t.Array(EventsEnumSchema, { writeOnly: true }),
})
