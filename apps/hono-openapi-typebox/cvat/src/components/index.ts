import { Type, type Static } from 'typebox'

export const AboutSchema = Type.Object(
  {
    name: Type.String({ maxLength: 128 }),
    description: Type.String({ maxLength: 2048 }),
    version: Type.String({ maxLength: 64 }),
    logo_url: Type.String(),
    subtitle: Type.String({ maxLength: 1024 }),
  },
  { ref: 'About' },
)

export type About = Static<typeof AboutSchema>

export const AcceptInvitationReadSchema = Type.Object(
  { organization_slug: Type.String() },
  { ref: 'AcceptInvitationRead' },
)

export type AcceptInvitationRead = Static<typeof AcceptInvitationReadSchema>

export const BasicUserSchema = Type.Object(
  {
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    username: Type.String({
      pattern: '^[\\w.@+-]+$',
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
    first_name: Type.Optional(Type.String({ maxLength: 150 })),
    last_name: Type.Optional(Type.String({ maxLength: 150 })),
  },
  { ref: 'BasicUser' },
)

export type BasicUser = Static<typeof BasicUserSchema>

export const AccessTokenReadSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.Optional(
      Type.String({ description: 'A free-form name for the token.', readOnly: true }),
    ),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    expiry_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Once the token expires, clients cannot use it anymore.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    last_used_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The last use date of the token. This field is NOT updated after each\nuser request. The minimum expected resolution should be 1 day.\n',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    read_only: Type.Optional(Type.Boolean({ readOnly: true })),
    owner: Type.Optional(BasicUserSchema),
    value: Type.Optional(
      Type.String({
        description: 'The raw value of the token. Must be saved by the user, returned only once',
      }),
    ),
  },
  { ref: 'AccessTokenRead' },
)

export type AccessTokenRead = Static<typeof AccessTokenReadSchema>

export const AccessTokenWriteRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 50,
      description: "A free-form name for the token. Doesn't have to be unique",
    }),
    expiry_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
        }),
        Type.Null(),
      ]),
    ),
    read_only: Type.Optional(Type.Boolean()),
  },
  { ref: 'AccessTokenWriteRequest' },
)

export type AccessTokenWriteRequest = Static<typeof AccessTokenWriteRequestSchema>

export const AggregationEnumSchema = Type.Union(
  [Type.Literal('micro'), Type.Literal('mean'), Type.Literal('label')],
  { ref: 'AggregationEnum', description: '* `micro` - micro\n* `mean` - mean\n* `label` - label' },
)

export type AggregationEnum = Static<typeof AggregationEnumSchema>

export const AllWebhookTypeSchema = Type.Union(
  [
    Type.Literal('organization'),
    Type.Literal('project'),
    Type.Literal('server'),
    Type.Literal('all'),
  ],
  {
    ref: 'AllWebhookType',
    description:
      '* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER\n* `all` - ALL',
  },
)

export type AllWebhookType = Static<typeof AllWebhookTypeSchema>

export const AnnotationConflictTypeSchema = Type.Union(
  [
    Type.Literal('missing_annotation'),
    Type.Literal('extra_annotation'),
    Type.Literal('mismatching_label'),
    Type.Literal('mismatching_direction'),
    Type.Literal('mismatching_attributes'),
    Type.Literal('mismatching_groups'),
    Type.Literal('covered_annotation'),
  ],
  {
    ref: 'AnnotationConflictType',
    description:
      '* `missing_annotation` - MISSING_ANNOTATION\n* `extra_annotation` - EXTRA_ANNOTATION\n* `mismatching_label` - MISMATCHING_LABEL\n* `mismatching_direction` - MISMATCHING_DIRECTION\n* `mismatching_attributes` - MISMATCHING_ATTRIBUTES\n* `mismatching_groups` - MISMATCHING_GROUPS\n* `covered_annotation` - COVERED_ANNOTATION',
  },
)

export type AnnotationConflictType = Static<typeof AnnotationConflictTypeSchema>

export const AnnotationConflictAnnotationTypeSchema = Type.Union(
  [Type.Literal('tag'), Type.Literal('shape'), Type.Literal('track')],
  {
    ref: 'AnnotationConflictAnnotationType',
    description: '* `tag` - TAG\n* `shape` - SHAPE\n* `track` - TRACK',
  },
)

export type AnnotationConflictAnnotationType = Static<typeof AnnotationConflictAnnotationTypeSchema>

export const ShapeTypeSchema = Type.Union(
  [
    Type.Literal('rectangle'),
    Type.Literal('polygon'),
    Type.Literal('polyline'),
    Type.Literal('points'),
    Type.Literal('ellipse'),
    Type.Literal('cuboid'),
    Type.Literal('mask'),
    Type.Literal('skeleton'),
  ],
  {
    ref: 'ShapeType',
    description:
      '* `rectangle` - RECTANGLE\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `points` - POINTS\n* `ellipse` - ELLIPSE\n* `cuboid` - CUBOID\n* `mask` - MASK\n* `skeleton` - SKELETON',
  },
)

export type ShapeType = Static<typeof ShapeTypeSchema>

export const NullEnumSchema = Type.Null({ ref: 'NullEnum' })

export type NullEnum = Static<typeof NullEnumSchema>

export const AnnotationIdSchema = Type.Object(
  {
    obj_id: Type.Optional(Type.Integer({ readOnly: true })),
    job_id: Type.Optional(Type.Integer({ readOnly: true })),
    type: Type.Optional(AnnotationConflictAnnotationTypeSchema),
    shape_type: Type.Optional(
      Type.Union([Type.Union([ShapeTypeSchema, NullEnumSchema], { readOnly: true }), Type.Null()]),
    ),
  },
  { ref: 'AnnotationId' },
)

export type AnnotationId = Static<typeof AnnotationIdSchema>

export const AnnotationConflictSeveritySchema = Type.Literal('error', {
  ref: 'AnnotationConflictSeverity',
  description: '* `error` - ERROR',
})

export type AnnotationConflictSeverity = Static<typeof AnnotationConflictSeveritySchema>

export const AnnotationConflictRequirementSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'AnnotationConflictRequirement' },
)

export type AnnotationConflictRequirement = Static<typeof AnnotationConflictRequirementSchema>

export const AnnotationConflictSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    frame: Type.Optional(Type.Integer({ readOnly: true })),
    type: Type.Optional(AnnotationConflictTypeSchema),
    annotation_ids: Type.Array(AnnotationIdSchema),
    report_id: Type.Optional(Type.Integer({ readOnly: true })),
    severity: Type.Optional(AnnotationConflictSeveritySchema),
    attribute_names: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
    requirements: Type.Optional(
      Type.Array(AnnotationConflictRequirementSchema, { readOnly: true }),
    ),
  },
  { ref: 'AnnotationConflict' },
)

export type AnnotationConflict = Static<typeof AnnotationConflictSchema>

export const AnnotationFileRequestSchema = Type.Object(
  { annotation_file: Type.String() },
  { ref: 'AnnotationFileRequest' },
)

export type AnnotationFileRequest = Static<typeof AnnotationFileRequestSchema>

export const AnnotationGuideReadSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    task_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    project_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    markdown: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'AnnotationGuideRead' },
)

export type AnnotationGuideRead = Static<typeof AnnotationGuideReadSchema>

export const AnnotationGuideWriteRequestSchema = Type.Object(
  {
    task_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    project_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    markdown: Type.Optional(Type.String()),
  },
  { ref: 'AnnotationGuideWriteRequest' },
)

export type AnnotationGuideWriteRequest = Static<typeof AnnotationGuideWriteRequestSchema>

export const AnnotationTypeEnumSchema = Type.Union(
  [
    Type.Literal('tag'),
    Type.Literal('rectangle'),
    Type.Literal('skeleton'),
    Type.Literal('skeleton_keypoint'),
    Type.Literal('points'),
    Type.Literal('polyline'),
    Type.Literal('mask'),
    Type.Literal('polygon'),
    Type.Literal('ellipse'),
  ],
  {
    ref: 'AnnotationTypeEnum',
    description:
      '* `tag` - Tag\n* `rectangle` - Rectangle\n* `skeleton` - Skeleton\n* `skeleton_keypoint` - Skeleton Keypoint\n* `points` - Points\n* `polyline` - Polyline\n* `mask` - Mask\n* `polygon` - Polygon\n* `ellipse` - Ellipse',
  },
)

export type AnnotationTypeEnum = Static<typeof AnnotationTypeEnumSchema>

export const AssetReadSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid', readOnly: true })),
    filename: Type.String({ maxLength: 1024 }),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    owner: Type.Optional(BasicUserSchema),
    guide_id: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'AssetRead' },
)

export type AssetRead = Static<typeof AssetReadSchema>

export const AssetWriteRequestSchema = Type.Object(
  { guide_id: Type.Integer(), file: Type.String({ writeOnly: true }) },
  { ref: 'AssetWriteRequest' },
)

export type AssetWriteRequest = Static<typeof AssetWriteRequestSchema>

export const InputTypeEnumSchema = Type.Union(
  [
    Type.Literal('checkbox'),
    Type.Literal('radio'),
    Type.Literal('number'),
    Type.Literal('text'),
    Type.Literal('select'),
  ],
  {
    ref: 'InputTypeEnum',
    description:
      '* `checkbox` - CHECKBOX\n* `radio` - RADIO\n* `number` - NUMBER\n* `text` - TEXT\n* `select` - SELECT',
  },
)

export type InputTypeEnum = Static<typeof InputTypeEnumSchema>

export const AttributeSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.String({ maxLength: 64 }),
    mutable: Type.Boolean(),
    input_type: InputTypeEnumSchema,
    default_value: Type.Optional(Type.String({ maxLength: 128 })),
    values: Type.Array(Type.String({ maxLength: 200 })),
  },
  { ref: 'Attribute' },
)

export type Attribute = Static<typeof AttributeSchema>

export const ComparatorEnumSchema = Type.Union(
  [Type.Literal('exact'), Type.Literal('levenshtein')],
  { ref: 'ComparatorEnum', description: '* `exact` - exact\n* `levenshtein` - levenshtein' },
)

export type ComparatorEnum = Static<typeof ComparatorEnumSchema>

export const AttributeComparisonDefaultRuleSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    comparator: Type.Optional(
      Type.Union([Type.Union([ComparatorEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    threshold: Type.Optional(Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()])),
  },
  { ref: 'AttributeComparisonDefaultRule' },
)

export type AttributeComparisonDefaultRule = Static<typeof AttributeComparisonDefaultRuleSchema>

export const AttributeComparisonRuleSchema = Type.Object(
  {
    spec_id: Type.Integer({ description: 'AttributeSpec id to override.' }),
    enabled: Type.Boolean(),
    comparator: Type.Optional(
      Type.Union([Type.Union([ComparatorEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    threshold: Type.Optional(Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()])),
  },
  { ref: 'AttributeComparisonRule' },
)

export type AttributeComparisonRule = Static<typeof AttributeComparisonRuleSchema>

export const AttributeComparisonSchema = Type.Object(
  {
    default: Type.Optional(Type.Union([AttributeComparisonDefaultRuleSchema, Type.Null()])),
    rules: Type.Optional(Type.Array(AttributeComparisonRuleSchema)),
  },
  { ref: 'AttributeComparison' },
)

export type AttributeComparison = Static<typeof AttributeComparisonSchema>

export const AttributeComparisonDefaultRuleRequestSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    comparator: Type.Optional(
      Type.Union([Type.Union([ComparatorEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    threshold: Type.Optional(Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()])),
  },
  { ref: 'AttributeComparisonDefaultRuleRequest' },
)

export type AttributeComparisonDefaultRuleRequest = Static<
  typeof AttributeComparisonDefaultRuleRequestSchema
>

export const AttributeComparisonRuleRequestSchema = Type.Object(
  {
    spec_id: Type.Integer({ description: 'AttributeSpec id to override.' }),
    enabled: Type.Boolean(),
    comparator: Type.Optional(
      Type.Union([Type.Union([ComparatorEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
    threshold: Type.Optional(Type.Union([Type.Number({ minimum: 0, maximum: 1 }), Type.Null()])),
  },
  { ref: 'AttributeComparisonRuleRequest' },
)

export type AttributeComparisonRuleRequest = Static<typeof AttributeComparisonRuleRequestSchema>

export const AttributeComparisonRequestSchema = Type.Object(
  {
    default: Type.Optional(Type.Union([AttributeComparisonDefaultRuleRequestSchema, Type.Null()])),
    rules: Type.Optional(Type.Array(AttributeComparisonRuleRequestSchema)),
  },
  { ref: 'AttributeComparisonRequest' },
)

export type AttributeComparisonRequest = Static<typeof AttributeComparisonRequestSchema>

export const AttributeRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    mutable: Type.Boolean(),
    input_type: InputTypeEnumSchema,
    default_value: Type.Optional(Type.String({ maxLength: 128 })),
    values: Type.Array(Type.String({ maxLength: 200 })),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Delete the attribute and all related annotation values.',
        writeOnly: true,
      }),
    ),
  },
  { ref: 'AttributeRequest' },
)

export type AttributeRequest = Static<typeof AttributeRequestSchema>

export const AttributeValSchema = Type.Object(
  { spec_id: Type.Integer(), value: Type.String({ maxLength: 4096 }) },
  { ref: 'AttributeVal' },
)

export type AttributeVal = Static<typeof AttributeValSchema>

export const AttributeValRequestSchema = Type.Object(
  { spec_id: Type.Integer(), value: Type.String({ maxLength: 4096 }) },
  { ref: 'AttributeValRequest' },
)

export type AttributeValRequest = Static<typeof AttributeValRequestSchema>

export const BasicOrganizationSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true })),
  },
  { ref: 'BasicOrganization' },
)

export type BasicOrganization = Static<typeof BasicOrganizationSchema>

export const BasicUserRequestSchema = Type.Object(
  {
    username: Type.String({
      pattern: '^[\\w.@+-]+$',
      minLength: 1,
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
    first_name: Type.Optional(Type.String({ maxLength: 150 })),
    last_name: Type.Optional(Type.String({ maxLength: 150 })),
  },
  { ref: 'BasicUserRequest' },
)

export type BasicUserRequest = Static<typeof BasicUserRequestSchema>

export const BlankEnumSchema = Type.Literal('', { ref: 'BlankEnum' })

export type BlankEnum = Static<typeof BlankEnumSchema>

export const ChapterMetadataSchema = Type.Object(
  { title: Type.Optional(Type.String()) },
  { ref: 'ChapterMetadata' },
)

export type ChapterMetadata = Static<typeof ChapterMetadataSchema>

export const ChapterSchema = Type.Object(
  {
    id: Type.Integer(),
    start: Type.Integer(),
    stop: Type.Integer(),
    metadata: ChapterMetadataSchema,
  },
  { ref: 'Chapter' },
)

export type Chapter = Static<typeof ChapterSchema>

export const ChunkTypeSchema = Type.Union(
  [Type.Literal('video'), Type.Literal('imageset'), Type.Literal('audio_mp3')],
  {
    ref: 'ChunkType',
    description: '* `video` - VIDEO\n* `imageset` - IMAGESET\n* `audio_mp3` - AUDIO_MP3',
  },
)

export type ChunkType = Static<typeof ChunkTypeSchema>

export const EventSchema = Type.Object(
  {
    scope: Type.String(),
    obj_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    obj_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    obj_val: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timestamp: Type.String({ format: 'date-time' }),
    count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    duration: Type.Optional(Type.Integer({ default: 0 })),
    project_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    task_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    job_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    user_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    user_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    user_email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    org_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    org_slug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    payload: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const ClientEventsSchema = Type.Object(
  {
    events: Type.Optional(Type.Array(EventSchema, { default: [] })),
    timestamp: Type.String({ format: 'date-time' }),
  },
  { ref: 'ClientEvents' },
)

export type ClientEvents = Static<typeof ClientEventsSchema>

export const EventRequestSchema = Type.Object(
  {
    scope: Type.String({ minLength: 1 }),
    obj_name: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    obj_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    obj_val: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    source: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    timestamp: Type.String({ format: 'date-time' }),
    count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    duration: Type.Optional(Type.Integer({ default: 0 })),
    project_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    task_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    job_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    user_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    user_name: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    user_email: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    org_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    org_slug: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    payload: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
  },
  { ref: 'EventRequest' },
)

export type EventRequest = Static<typeof EventRequestSchema>

export const ClientEventsRequestSchema = Type.Object(
  {
    events: Type.Optional(Type.Array(EventRequestSchema, { default: [] })),
    previous_event: Type.Optional(Type.Union([EventRequestSchema, Type.Null()])),
    timestamp: Type.String({ format: 'date-time' }),
  },
  { ref: 'ClientEventsRequest' },
)

export type ClientEventsRequest = Static<typeof ClientEventsRequestSchema>

export const FileInfoTypeEnumSchema = Type.Union([Type.Literal('REG'), Type.Literal('DIR')], {
  ref: 'FileInfoTypeEnum',
  description: '* `REG` - REG\n* `DIR` - DIR',
})

export type FileInfoTypeEnum = Static<typeof FileInfoTypeEnumSchema>

export const FileInfoSchema = Type.Object(
  {
    name: Type.String({ maxLength: 1024 }),
    type: FileInfoTypeEnumSchema,
    mime_type: Type.String({ maxLength: 255 }),
  },
  { ref: 'FileInfo' },
)

export type FileInfo = Static<typeof FileInfoSchema>

export const CloudStorageContentSchema = Type.Object(
  {
    next: Type.Optional(
      Type.Union([
        Type.String({ description: 'This token is used to continue listing files in the bucket.' }),
        Type.Null(),
      ]),
    ),
    content: Type.Array(FileInfoSchema),
  },
  { ref: 'CloudStorageContent' },
)

export type CloudStorageContent = Static<typeof CloudStorageContentSchema>

export const ProviderTypeEnumSchema = Type.Union(
  [
    Type.Literal('AWS_S3_BUCKET'),
    Type.Literal('AZURE_CONTAINER'),
    Type.Literal('GOOGLE_CLOUD_STORAGE'),
  ],
  {
    ref: 'ProviderTypeEnum',
    description:
      '* `AWS_S3_BUCKET` - Amazon S3\n* `AZURE_CONTAINER` - Azure Blob Storage\n* `GOOGLE_CLOUD_STORAGE` - Google Cloud Storage',
  },
)

export type ProviderTypeEnum = Static<typeof ProviderTypeEnumSchema>

export const CredentialsTypeEnumSchema = Type.Union(
  [
    Type.Literal('KEY_SECRET_KEY_PAIR'),
    Type.Literal('ACCOUNT_NAME_TOKEN_PAIR'),
    Type.Literal('KEY_FILE_PATH'),
    Type.Literal('ANONYMOUS_ACCESS'),
    Type.Literal('CONNECTION_STRING'),
  ],
  {
    ref: 'CredentialsTypeEnum',
    description:
      '* `KEY_SECRET_KEY_PAIR` - KEY_SECRET_KEY_PAIR\n* `ACCOUNT_NAME_TOKEN_PAIR` - ACCOUNT_NAME_TOKEN_PAIR\n* `KEY_FILE_PATH` - KEY_FILE_PATH\n* `ANONYMOUS_ACCESS` - ANONYMOUS_ACCESS\n* `CONNECTION_STRING` - CONNECTION_STRING',
  },
)

export type CredentialsTypeEnum = Static<typeof CredentialsTypeEnumSchema>

export const CloudStorageReadSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    owner: Type.Optional(Type.Union([BasicUserSchema, Type.Null()])),
    manifests: Type.Optional(Type.Array(Type.String({ maxLength: 1024 }), { default: [] })),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    provider_type: ProviderTypeEnumSchema,
    resource: Type.String({ maxLength: 222 }),
    display_name: Type.String({ maxLength: 63 }),
    credentials_type: CredentialsTypeEnumSchema,
    specific_attributes: Type.Optional(Type.String({ maxLength: 1024 })),
    description: Type.Optional(Type.String()),
    organization: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
  },
  { ref: 'CloudStorageRead' },
)

export type CloudStorageRead = Static<typeof CloudStorageReadSchema>

export const CloudStorageWriteRequestSchema = Type.Object(
  {
    provider_type: ProviderTypeEnumSchema,
    resource: Type.String({ minLength: 1, maxLength: 222 }),
    display_name: Type.String({ minLength: 1, maxLength: 63 }),
    owner: Type.Optional(BasicUserRequestSchema),
    credentials_type: CredentialsTypeEnumSchema,
    session_token: Type.Optional(Type.String({ maxLength: 440 })),
    account_name: Type.Optional(Type.String({ maxLength: 24 })),
    key: Type.Optional(Type.String({ maxLength: 40 })),
    secret_key: Type.Optional(Type.String({ maxLength: 64 })),
    connection_string: Type.Optional(Type.String({ maxLength: 1024 })),
    key_file: Type.Optional(Type.String()),
    specific_attributes: Type.Optional(Type.String({ maxLength: 1024 })),
    description: Type.Optional(Type.String()),
    manifests: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), { default: [] }),
    ),
  },
  { ref: 'CloudStorageWriteRequest' },
)

export type CloudStorageWriteRequest = Static<typeof CloudStorageWriteRequestSchema>

export const CommentReadSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    issue: Type.Optional(Type.Integer({ readOnly: true })),
    owner: Type.Optional(Type.Union([BasicUserSchema, Type.Null()])),
    message: Type.Optional(Type.String({ readOnly: true })),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'CommentRead' },
)

export type CommentRead = Static<typeof CommentReadSchema>

export const CommentWriteRequestSchema = Type.Object(
  { issue: Type.Integer(), message: Type.Optional(Type.String({ minLength: 1 })) },
  { ref: 'CommentWriteRequest' },
)

export type CommentWriteRequest = Static<typeof CommentWriteRequestSchema>

export const CommentsSummarySchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ default: 0 })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'CommentsSummary' },
)

export type CommentsSummary = Static<typeof CommentsSummarySchema>

export const ConsensusMergeCreateRequestSchema = Type.Object(
  {
    task_id: Type.Optional(Type.Integer({ writeOnly: true })),
    job_id: Type.Optional(Type.Integer({ writeOnly: true })),
  },
  { ref: 'ConsensusMergeCreateRequest' },
)

export type ConsensusMergeCreateRequest = Static<typeof ConsensusMergeCreateRequestSchema>

export const ConsensusSettingsSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    task_id: Type.Optional(Type.Integer({ readOnly: true })),
    iou_threshold: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description: 'Pairwise annotation matching IoU threshold',
      }),
    ),
  },
  { ref: 'ConsensusSettings' },
)

export type ConsensusSettings = Static<typeof ConsensusSettingsSchema>

export const CreatedViaEnumSchema = Type.Union(
  [
    Type.Literal('registration'),
    Type.Literal('social'),
    Type.Literal('sso'),
    Type.Literal('ldap'),
    Type.Literal('invitation'),
  ],
  {
    ref: 'CreatedViaEnum',
    description:
      '* `registration` - Registration\n* `social` - Social\n* `sso` - SSO\n* `ldap` - LDAP\n* `invitation` - Invitation',
  },
)

export type CreatedViaEnum = Static<typeof CreatedViaEnumSchema>

export const CvatUsageReasonEnumSchema = Type.Union(
  [
    Type.Literal('work_project'),
    Type.Literal('academic_research'),
    Type.Literal('teaching_or_coursework'),
    Type.Literal('personal_project'),
  ],
  {
    ref: 'CvatUsageReasonEnum',
    description:
      '* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
  },
)

export type CvatUsageReasonEnum = Static<typeof CvatUsageReasonEnumSchema>

export const FileMetadataTypeEnumSchema = Type.Literal('file', {
  ref: 'FileMetadataTypeEnum',
  description: '* `file` - file',
})

export type FileMetadataTypeEnum = Static<typeof FileMetadataTypeEnumSchema>

export const FileMetadataSchema = Type.Object(
  {
    name: Type.String({ maxLength: 1024 }),
    type: Type.Optional(Type.Intersect([FileMetadataTypeEnumSchema], { default: 'file' })),
  },
  { ref: 'FileMetadata' },
)

export type FileMetadata = Static<typeof FileMetadataSchema>

export const RelatedImageMetadataTypeEnumSchema = Type.Literal('related_image', {
  ref: 'RelatedImageMetadataTypeEnum',
  description: '* `related_image` - related_image',
})

export type RelatedImageMetadataTypeEnum = Static<typeof RelatedImageMetadataTypeEnumSchema>

export const RelatedImageMetadataSchema = Type.Object(
  {
    name: Type.String({ maxLength: 1024 }),
    type: Type.Optional(
      Type.Intersect([RelatedImageMetadataTypeEnumSchema], { default: 'related_image' }),
    ),
    intrinsic_matrix: Type.Optional(
      Type.Array(Type.Array(Type.Number(), { minItems: 3, maxItems: 3 }), {
        minItems: 3,
        maxItems: 3,
      }),
    ),
    extrinsic_matrix: Type.Optional(
      Type.Array(Type.Array(Type.Number(), { minItems: 4, maxItems: 4 }), {
        minItems: 3,
        maxItems: 3,
      }),
    ),
  },
  { ref: 'RelatedImageMetadata' },
)

export type RelatedImageMetadata = Static<typeof RelatedImageMetadataSchema>

export const RelatedFileMetadataSchema = Type.Union(
  [
    Type.Intersect([FileMetadataSchema, Type.Object({ type: Type.Literal('file') })]),
    Type.Intersect([
      RelatedImageMetadataSchema,
      Type.Object({ type: Type.Literal('related_image') }),
    ]),
  ],
  { ref: 'RelatedFileMetadata' },
)

export type RelatedFileMetadata = Static<typeof RelatedFileMetadataSchema>

export const FrameMetaSchema = Type.Object(
  {
    width: Type.Optional(Type.Integer()),
    height: Type.Optional(Type.Integer()),
    name: Type.String({ maxLength: 1024 }),
    related_files: Type.Integer(),
    related_files_metadata: Type.Optional(
      Type.Array(RelatedFileMetadataSchema, {
        description: 'It is only included in job "meta" responses.',
      }),
    ),
    has_related_context: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'FrameMeta' },
)

export type FrameMeta = Static<typeof FrameMetaSchema>

export const StorageTypeSchema = Type.Union(
  [Type.Literal('cloud_storage'), Type.Literal('local'), Type.Literal('share')],
  {
    ref: 'StorageType',
    description: '* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL\n* `share` - SHARE',
  },
)

export type StorageType = Static<typeof StorageTypeSchema>

export const DataMetaReadSchema = Type.Object(
  {
    chapters: Type.Optional(Type.Union([Type.Array(ChapterSchema), Type.Null()])),
    chunks_updated_date: Type.String({ format: 'date-time' }),
    chunk_size: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    size: Type.Optional(
      Type.Integer({
        description: 'The number of frames included. Deleted frames do not affect this value.\n',
        readOnly: true,
      }),
    ),
    image_quality: Type.Optional(Type.Integer({ minimum: 0, maximum: 100 })),
    start_frame: Type.Optional(Type.Integer({ readOnly: true })),
    stop_frame: Type.Optional(Type.Integer({ readOnly: true })),
    frame_filter: Type.Optional(Type.String({ readOnly: true })),
    frames: Type.Union([Type.Array(FrameMetaSchema), Type.Null()]),
    deleted_frames: Type.Array(Type.Integer({ minimum: 0 })),
    included_frames: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer({ minimum: 0 }), {
          description: 'A list of valid frame ids. The None value means all frames are included.\n',
        }),
        Type.Null(),
      ]),
    ),
    storage: Type.Optional(StorageTypeSchema),
    cloud_storage_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
  },
  { ref: 'DataMetaRead' },
)

export type DataMetaRead = Static<typeof DataMetaReadSchema>

export const StorageMethodSchema = Type.Union(
  [Type.Literal('cache'), Type.Literal('file_system')],
  { ref: 'StorageMethod', description: '* `cache` - CACHE\n* `file_system` - FILE_SYSTEM' },
)

export type StorageMethod = Static<typeof StorageMethodSchema>

export const SortingMethodSchema = Type.Union(
  [
    Type.Literal('lexicographical'),
    Type.Literal('natural'),
    Type.Literal('predefined'),
    Type.Literal('random'),
  ],
  {
    ref: 'SortingMethod',
    description:
      '* `lexicographical` - LEXICOGRAPHICAL\n* `natural` - NATURAL\n* `predefined` - PREDEFINED\n* `random` - RANDOM',
  },
)

export type SortingMethod = Static<typeof SortingMethodSchema>

export const ValidationModeSchema = Type.Union([Type.Literal('gt'), Type.Literal('gt_pool')], {
  ref: 'ValidationMode',
  description: '* `gt` - GT\n* `gt_pool` - GT_POOL',
})

export type ValidationMode = Static<typeof ValidationModeSchema>

export const FrameSelectionMethodSchema = Type.Union(
  [Type.Literal('random_uniform'), Type.Literal('random_per_job'), Type.Literal('manual')],
  {
    ref: 'FrameSelectionMethod',
    description:
      '* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
  },
)

export type FrameSelectionMethod = Static<typeof FrameSelectionMethodSchema>

export const ValidationParamsRequestSchema = Type.Object(
  {
    mode: ValidationModeSchema,
    frame_selection_method: Type.Optional(FrameSelectionMethodSchema),
    random_seed: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
      }),
    ),
    frames: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), {
        description:
          'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
        writeOnly: true,
      }),
    ),
    frame_count: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
      }),
    ),
    frame_share: Type.Optional(
      Type.Number({
        description:
          'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
      }),
    ),
    frames_per_job_count: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
      }),
    ),
    frames_per_job_share: Type.Optional(
      Type.Number({
        description:
          'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
      }),
    ),
  },
  { ref: 'ValidationParamsRequest' },
)

export type ValidationParamsRequest = Static<typeof ValidationParamsRequestSchema>

export const DataRequestSchema = Type.Object(
  {
    chunk_size: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: 'Maximum number of frames per chunk',
        }),
        Type.Null(),
      ]),
    ),
    image_quality: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Image quality to use during annotation, required for image and video-based tasks',
      }),
    ),
    start_frame: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: 'First frame index' }),
    ),
    stop_frame: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: 'Last frame index' }),
    ),
    frame_filter: Type.Optional(
      Type.String({
        maxLength: 256,
        description: "Frame filter. The only supported syntax is: 'step=N'",
      }),
    ),
    client_files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        default: [],
      }),
    ),
    server_files: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), {
        description:
          '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        default: [],
      }),
    ),
    remote_files: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), {
        description:
          '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
        default: [],
      }),
    ),
    use_zip_chunks: Type.Optional(
      Type.Boolean({
        description:
          'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
        default: false,
      }),
    ),
    server_files_exclude: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), {
        description:
          "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
        default: [],
      }),
    ),
    cloud_storage_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    use_cache: Type.Optional(
      Type.Boolean({
        description:
          'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
        default: false,
      }),
    ),
    copy_data: Type.Optional(
      Type.Boolean({
        description:
          'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
        default: false,
      }),
    ),
    storage_method: Type.Optional(StorageMethodSchema),
    sorting_method: Type.Optional(SortingMethodSchema),
    filename_pattern: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
        }),
        Type.Null(),
      ]),
    ),
    job_file_mapping: Type.Optional(
      Type.Array(Type.Array(Type.String({ minLength: 1, maxLength: 1024 })), {
        description:
          '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
        writeOnly: true,
      }),
    ),
    upload_file_order: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), {
        description:
          'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
        writeOnly: true,
      }),
    ),
    validation_params: Type.Optional(Type.Union([ValidationParamsRequestSchema, Type.Null()])),
  },
  {
    ref: 'DataRequest',
    description:
      'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
  },
)

export type DataRequest = Static<typeof DataRequestSchema>

export const RqIdSchema = Type.Object(
  { rq_id: Type.String({ description: 'Request id' }) },
  { ref: 'RqId' },
)

export type RqId = Static<typeof RqIdSchema>

export const DataResponseSchema = Type.Union([RqIdSchema, Type.String()], { ref: 'DataResponse' })

export type DataResponse = Static<typeof DataResponseSchema>

export const DatasetFileRequestSchema = Type.Object(
  { dataset_file: Type.String() },
  { ref: 'DatasetFileRequest' },
)

export type DatasetFileRequest = Static<typeof DatasetFileRequestSchema>

export const DatasetFormatSchema = Type.Object(
  {
    name: Type.String({ maxLength: 64 }),
    ext: Type.String({ maxLength: 64 }),
    version: Type.String({ maxLength: 64 }),
    enabled: Type.Boolean(),
    dimension: Type.String({ maxLength: 2 }),
  },
  { ref: 'DatasetFormat' },
)

export type DatasetFormat = Static<typeof DatasetFormatSchema>

export const DatasetFormatsSchema = Type.Object(
  { importers: Type.Array(DatasetFormatSchema), exporters: Type.Array(DatasetFormatSchema) },
  { ref: 'DatasetFormats' },
)

export type DatasetFormats = Static<typeof DatasetFormatsSchema>

export const EventGroupSchema = Type.Object(
  { display_name: Type.Optional(Type.String({ readOnly: true })) },
  { ref: 'EventGroup' },
)

export type EventGroup = Static<typeof EventGroupSchema>

export const WebhooksEventSchema = Type.Object(
  { key: Type.Optional(Type.String({ readOnly: true })), group: Type.Optional(EventGroupSchema) },
  { ref: 'WebhooksEvent' },
)

export type WebhooksEvent = Static<typeof WebhooksEventSchema>

export const EventsSchema = Type.Object(
  {
    webhook_type: AllWebhookTypeSchema,
    events: Type.Optional(Type.Array(WebhooksEventSchema, { readOnly: true })),
  },
  { ref: 'Events' },
)

export type Events = Static<typeof EventsSchema>

export const EventsEnumSchema = Type.Union(
  [
    Type.Literal('completed:request[calculate:quality]'),
    Type.Literal('completed:request[create:task]'),
    Type.Literal('completed:request[export:annotations]'),
    Type.Literal('completed:request[export:backup]'),
    Type.Literal('completed:request[export:dataset]'),
    Type.Literal('completed:request[merge:job]'),
    Type.Literal('completed:request[merge:task]'),
    Type.Literal('create:comment'),
    Type.Literal('create:invitation'),
    Type.Literal('create:issue'),
    Type.Literal('create:job'),
    Type.Literal('create:membership'),
    Type.Literal('create:organization'),
    Type.Literal('create:project'),
    Type.Literal('create:task'),
    Type.Literal('create:user'),
    Type.Literal('delete:comment'),
    Type.Literal('delete:invitation'),
    Type.Literal('delete:issue'),
    Type.Literal('delete:job'),
    Type.Literal('delete:membership'),
    Type.Literal('delete:organization'),
    Type.Literal('delete:project'),
    Type.Literal('delete:task'),
    Type.Literal('delete:user'),
    Type.Literal('update:comment'),
    Type.Literal('update:issue'),
    Type.Literal('update:job'),
    Type.Literal('update:membership'),
    Type.Literal('update:organization'),
    Type.Literal('update:project'),
    Type.Literal('update:task'),
    Type.Literal('update:user'),
  ],
  {
    ref: 'EventsEnum',
    description:
      '* `completed:request[calculate:quality]` - COMPLETED:REQUEST[CALCULATE:QUALITY]\n* `completed:request[create:task]` - COMPLETED:REQUEST[CREATE:TASK]\n* `completed:request[export:annotations]` - COMPLETED:REQUEST[EXPORT:ANNOTATIONS]\n* `completed:request[export:backup]` - COMPLETED:REQUEST[EXPORT:BACKUP]\n* `completed:request[export:dataset]` - COMPLETED:REQUEST[EXPORT:DATASET]\n* `completed:request[merge:job]` - COMPLETED:REQUEST[MERGE:JOB]\n* `completed:request[merge:task]` - COMPLETED:REQUEST[MERGE:TASK]\n* `create:comment` - CREATE:COMMENT\n* `create:invitation` - CREATE:INVITATION\n* `create:issue` - CREATE:ISSUE\n* `create:job` - CREATE:JOB\n* `create:membership` - CREATE:MEMBERSHIP\n* `create:organization` - CREATE:ORGANIZATION\n* `create:project` - CREATE:PROJECT\n* `create:task` - CREATE:TASK\n* `create:user` - CREATE:USER\n* `delete:comment` - DELETE:COMMENT\n* `delete:invitation` - DELETE:INVITATION\n* `delete:issue` - DELETE:ISSUE\n* `delete:job` - DELETE:JOB\n* `delete:membership` - DELETE:MEMBERSHIP\n* `delete:organization` - DELETE:ORGANIZATION\n* `delete:project` - DELETE:PROJECT\n* `delete:task` - DELETE:TASK\n* `delete:user` - DELETE:USER\n* `update:comment` - UPDATE:COMMENT\n* `update:issue` - UPDATE:ISSUE\n* `update:job` - UPDATE:JOB\n* `update:membership` - UPDATE:MEMBERSHIP\n* `update:organization` - UPDATE:ORGANIZATION\n* `update:project` - UPDATE:PROJECT\n* `update:task` - UPDATE:TASK\n* `update:user` - UPDATE:USER',
  },
)

export type EventsEnum = Static<typeof EventsEnumSchema>

export const ExtrapolationEnumSchema = Type.Literal('clamp', {
  ref: 'ExtrapolationEnum',
  description: '* `clamp` - clamp',
})

export type ExtrapolationEnum = Static<typeof ExtrapolationEnumSchema>

export const FunctionCallParamsSchema = Type.Object(
  {
    id: Type.Union([Type.String({ description: 'The name of the function' }), Type.Null()]),
    task: Type.Union([Type.Integer({ description: 'The id of the task' }), Type.Null()]),
    job: Type.Optional(Type.Integer({ description: 'The id of the job' })),
    threshold: Type.Union([Type.Number(), Type.Null()]),
  },
  { ref: 'FunctionCallParams' },
)

export type FunctionCallParams = Static<typeof FunctionCallParamsSchema>

export const FunctionCallSchema = Type.Object(
  {
    id: Type.String({ description: 'Request id' }),
    function: FunctionCallParamsSchema,
    status: Type.Union([Type.String(), Type.Null()]),
    progress: Type.Optional(Type.Union([Type.Integer({ default: 0 }), Type.Null()])),
    enqueued: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    started: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ended: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    exc_info: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'FunctionCall' },
)

export type FunctionCall = Static<typeof FunctionCallSchema>

export const SublabelMappingEntryRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    attributes: Type.Optional(
      Type.Record(Type.String(), Type.String({ minLength: 1, maxLength: 64 })),
    ),
  },
  { ref: 'SublabelMappingEntryRequest' },
)

export type SublabelMappingEntryRequest = Static<typeof SublabelMappingEntryRequestSchema>

export const LabelMappingEntryRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    attributes: Type.Optional(Type.Record(Type.String(), Type.String({ minLength: 1 }))),
    sublabels: Type.Optional(
      Type.Record(Type.String(), SublabelMappingEntryRequestSchema, {
        description: 'Label mapping for from the model to the task sublabels within a parent label',
      }),
    ),
  },
  { ref: 'LabelMappingEntryRequest' },
)

export type LabelMappingEntryRequest = Static<typeof LabelMappingEntryRequestSchema>

export const FunctionCallRequestSchema = Type.Object(
  {
    function: Type.String({ minLength: 1, description: 'The name of the function to execute' }),
    task: Type.Integer({ description: 'The id of the task to be annotated' }),
    job: Type.Optional(Type.Integer({ description: 'The id of the job to be annotated' })),
    max_distance: Type.Optional(Type.Integer()),
    threshold: Type.Optional(Type.Number()),
    cleanup: Type.Optional(
      Type.Boolean({
        description: 'Whether existing annotations should be removed',
        default: false,
      }),
    ),
    convMaskToPoly: Type.Optional(
      Type.Boolean({ description: 'Deprecated; use conv_mask_to_poly instead', writeOnly: true }),
    ),
    conv_mask_to_poly: Type.Optional(
      Type.Boolean({ description: 'Convert mask shapes to polygons' }),
    ),
    mapping: Type.Optional(
      Type.Record(Type.String(), LabelMappingEntryRequestSchema, {
        description: 'Label mapping from the model to the task labels',
      }),
    ),
    roi: Type.Optional(
      Type.Array(Type.Integer(), {
        minItems: 4,
        maxItems: 4,
        description: 'Region of interest as [xtl, ytl, xbr, ybr]',
      }),
    ),
  },
  { ref: 'FunctionCallRequest' },
)

export type FunctionCallRequest = Static<typeof FunctionCallRequestSchema>

export const GroundTruthJobCreateTypeEnumSchema = Type.Literal('ground_truth', {
  ref: 'GroundTruthJobCreateTypeEnum',
  description: '* `ground_truth` - GROUND_TRUTH',
})

export type GroundTruthJobCreateTypeEnum = Static<typeof GroundTruthJobCreateTypeEnumSchema>

export const GroundTruthJobCreateRequestSchema = Type.Object(
  {
    assignee: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    type: GroundTruthJobCreateTypeEnumSchema,
    task_id: Type.Integer(),
    frame_selection_method: Type.Optional(FrameSelectionMethodSchema),
    frames: Type.Optional(
      Type.Array(Type.Integer({ minimum: 0 }), {
        description:
          'The list of frame ids. Applicable only to the "manual" frame selection method\n',
      }),
    ),
    frame_count: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The number of frames included in the GT job.\nApplicable only to the "random_uniform" frame selection method\n',
      }),
    ),
    frame_share: Type.Optional(
      Type.Number({
        description:
          'The share of frames included in the GT job.\nApplicable only to the "random_uniform" frame selection method\n',
      }),
    ),
    frames_per_job_count: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The number of frames included in the GT job from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
      }),
    ),
    frames_per_job_share: Type.Optional(
      Type.Number({
        description:
          'The share of frames included in the GT job from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
      }),
    ),
    random_seed: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
      }),
    ),
  },
  { ref: 'GroundTruthJobCreateRequest' },
)

export type GroundTruthJobCreateRequest = Static<typeof GroundTruthJobCreateRequestSchema>

export const InputEnumSchema = Type.Literal('gt.shape_area', {
  ref: 'InputEnum',
  description: '* `gt.shape_area` - gt.shape_area',
})

export type InputEnum = Static<typeof InputEnumSchema>

export const RoleEnumSchema = Type.Union(
  [
    Type.Literal('worker'),
    Type.Literal('supervisor'),
    Type.Literal('maintainer'),
    Type.Literal('owner'),
  ],
  {
    ref: 'RoleEnum',
    description:
      '* `worker` - Worker\n* `supervisor` - Supervisor\n* `maintainer` - Maintainer\n* `owner` - Owner',
  },
)

export type RoleEnum = Static<typeof RoleEnumSchema>

export const InvitationReadSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ readOnly: true })),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    owner: Type.Union([BasicUserSchema, Type.Null()]),
    role: RoleEnumSchema,
    user: BasicUserSchema,
    organization: Type.Integer(),
    expired: Type.Optional(Type.Union([Type.Boolean({ readOnly: true }), Type.Null()])),
    accepted: Type.Optional(Type.Boolean({ readOnly: true })),
    organization_info: BasicOrganizationSchema,
  },
  { ref: 'InvitationRead' },
)

export type InvitationRead = Static<typeof InvitationReadSchema>

export const InvitationWriteRequestSchema = Type.Object(
  { role: RoleEnumSchema, email: Type.String({ format: 'email', minLength: 1 }) },
  { ref: 'InvitationWriteRequest' },
)

export type InvitationWriteRequest = Static<typeof InvitationWriteRequestSchema>

export const IssueReadSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    frame: Type.Optional(Type.Integer({ readOnly: true })),
    position: Type.Array(Type.Number()),
    job: Type.Optional(Type.Integer({ readOnly: true })),
    owner: Type.Optional(Type.Union([BasicUserSchema, Type.Null()])),
    assignee: Type.Optional(Type.Union([BasicUserSchema, Type.Null()])),
    created_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    updated_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    resolved: Type.Optional(Type.Boolean({ readOnly: true })),
    comments: CommentsSummarySchema,
  },
  { ref: 'IssueRead' },
)

export type IssueRead = Static<typeof IssueReadSchema>

export const IssueWriteRequestSchema = Type.Object(
  {
    frame: Type.Integer({ minimum: 0, maximum: 2147483647 }),
    position: Type.Array(Type.Number()),
    job: Type.Integer(),
    assignee: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    message: Type.String({ minLength: 1 }),
    resolved: Type.Optional(Type.Boolean()),
  },
  { ref: 'IssueWriteRequest' },
)

export type IssueWriteRequest = Static<typeof IssueWriteRequestSchema>

export const IssuesSummarySchema = Type.Object(
  {
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'IssuesSummary' },
)

export type IssuesSummary = Static<typeof IssuesSummarySchema>

export const JobStatusSchema = Type.Union(
  [Type.Literal('annotation'), Type.Literal('validation'), Type.Literal('completed')],
  {
    ref: 'JobStatus',
    description:
      '* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `completed` - COMPLETED',
  },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const JobStageSchema = Type.Union(
  [Type.Literal('annotation'), Type.Literal('validation'), Type.Literal('acceptance')],
  {
    ref: 'JobStage',
    description:
      '* `annotation` - ANNOTATION\n* `validation` - VALIDATION\n* `acceptance` - ACCEPTANCE',
  },
)

export type JobStage = Static<typeof JobStageSchema>

export const OperationStatusSchema = Type.Union(
  [
    Type.Literal('new'),
    Type.Literal('in progress'),
    Type.Literal('completed'),
    Type.Literal('rejected'),
  ],
  {
    ref: 'OperationStatus',
    description:
      '* `new` - NEW\n* `in progress` - IN_PROGRESS\n* `completed` - COMPLETED\n* `rejected` - REJECTED',
  },
)

export type OperationStatus = Static<typeof OperationStatusSchema>

export const LabelsSummarySchema = Type.Object(
  { url: Type.Optional(Type.String({ format: 'uri', readOnly: true })) },
  { ref: 'LabelsSummary' },
)

export type LabelsSummary = Static<typeof LabelsSummarySchema>

export const JobTypeSchema = Type.Union(
  [Type.Literal('annotation'), Type.Literal('ground_truth'), Type.Literal('replica')],
  {
    ref: 'JobType',
    description:
      '* `annotation` - ANNOTATION\n* `ground_truth` - GROUND_TRUTH\n* `replica` - REPLICA',
  },
)

export type JobType = Static<typeof JobTypeSchema>

export const LocationEnumSchema = Type.Union(
  [Type.Literal('cloud_storage'), Type.Literal('local')],
  { ref: 'LocationEnum', description: '* `cloud_storage` - CLOUD_STORAGE\n* `local` - LOCAL' },
)

export type LocationEnum = Static<typeof LocationEnumSchema>

export const StorageSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    location: Type.Optional(LocationEnumSchema),
    cloud_storage_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Storage' },
)

export type Storage = Static<typeof StorageSchema>

export const JobReadSchema = Type.Object(
  {
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    task_id: Type.Optional(Type.Integer({ readOnly: true })),
    task_name: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    project_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    project_name: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    assignee: Type.Optional(Type.Union([BasicUserSchema, Type.Null()])),
    guide_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    dimension: Type.Optional(Type.String({ readOnly: true })),
    mode: Type.Optional(Type.String({ readOnly: true })),
    media_type: Type.Optional(Type.String({ readOnly: true })),
    bug_tracker: Type.Optional(
      Type.Union([Type.String({ maxLength: 2000, readOnly: true }), Type.Null()]),
    ),
    status: Type.Optional(JobStatusSchema),
    stage: Type.Optional(JobStageSchema),
    state: Type.Optional(OperationStatusSchema),
    frame_count: Type.Optional(Type.Integer({ readOnly: true })),
    start_frame: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    stop_frame: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    data_chunk_size: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647, readOnly: true }), Type.Null()]),
    ),
    data_compressed_chunk_type: Type.Optional(ChunkTypeSchema),
    data_original_chunk_type: Type.Optional(ChunkTypeSchema),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    issues: IssuesSummarySchema,
    labels: LabelsSummarySchema,
    type: Type.Optional(JobTypeSchema),
    organization: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    target_storage: Type.Optional(Type.Union([StorageSchema, Type.Null()])),
    source_storage: Type.Optional(Type.Union([StorageSchema, Type.Null()])),
    assignee_updated_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    parent_job_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    replicas_count: Type.Optional(Type.Integer({ readOnly: true })),
  },
  { ref: 'JobRead' },
)

export type JobRead = Static<typeof JobReadSchema>

export const JobValidationLayoutReadSchema = Type.Object(
  {
    honeypot_count: Type.Optional(Type.Integer({ minimum: 0 })),
    honeypot_frames: Type.Optional(
      Type.Array(Type.Integer({ minimum: 0 }), {
        description: 'The list of frame ids for honeypots in the job\n',
      }),
    ),
    honeypot_real_frames: Type.Optional(
      Type.Array(Type.Integer({ minimum: 0 }), {
        description: 'The list of real (validation) frame ids for honeypots in the job\n',
      }),
    ),
  },
  { ref: 'JobValidationLayoutRead' },
)

export type JobValidationLayoutRead = Static<typeof JobValidationLayoutReadSchema>

export const ReplicaJobCreateTypeEnumSchema = Type.Literal('replica', {
  ref: 'ReplicaJobCreateTypeEnum',
  description: '* `replica` - REPLICA',
})

export type ReplicaJobCreateTypeEnum = Static<typeof ReplicaJobCreateTypeEnumSchema>

export const ReplicaJobCreateRequestSchema = Type.Object(
  {
    assignee: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    type: ReplicaJobCreateTypeEnumSchema,
    task_id: Type.Integer(),
    parent_job_id: Type.Integer(),
  },
  { ref: 'ReplicaJobCreateRequest' },
)

export type ReplicaJobCreateRequest = Static<typeof ReplicaJobCreateRequestSchema>

export const JobWriteRequestSchema = Type.Union(
  [
    Type.Intersect([
      GroundTruthJobCreateRequestSchema,
      Type.Object({ type: Type.Literal('ground_truth') }),
    ]),
    Type.Intersect([ReplicaJobCreateRequestSchema, Type.Object({ type: Type.Literal('replica') })]),
  ],
  { ref: 'JobWriteRequest' },
)

export type JobWriteRequest = Static<typeof JobWriteRequestSchema>

export const JobsSummarySchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ default: 0 })),
    completed: Type.Union([Type.Integer(), Type.Null()]),
    validation: Type.Union([Type.Integer(), Type.Null()]),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'JobsSummary' },
)

export type JobsSummary = Static<typeof JobsSummarySchema>

export const LabelTypeSchema = Type.Union(
  [
    Type.Literal('any'),
    Type.Literal('cuboid'),
    Type.Literal('ellipse'),
    Type.Literal('mask'),
    Type.Literal('points'),
    Type.Literal('polygon'),
    Type.Literal('polyline'),
    Type.Literal('rectangle'),
    Type.Literal('skeleton'),
    Type.Literal('interval'),
    Type.Literal('tag'),
  ],
  {
    ref: 'LabelType',
    description:
      '* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
  },
)

export type LabelType = Static<typeof LabelTypeSchema>

export const SublabelSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.String({ maxLength: 64 }),
    color: Type.Optional(
      Type.String({
        description:
          'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
      }),
    ),
    attributes: Type.Optional(
      Type.Array(AttributeSchema, {
        description:
          'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
        default: [],
      }),
    ),
    type: Type.Optional(LabelTypeSchema),
    has_parent: Type.Optional(Type.Boolean()),
  },
  { ref: 'Sublabel' },
)

export type Sublabel = Static<typeof SublabelSchema>

export const LabelSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.String({ maxLength: 64 }),
    color: Type.Optional(
      Type.String({
        description:
          'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
      }),
    ),
    attributes: Type.Optional(
      Type.Array(AttributeSchema, {
        description:
          'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
        default: [],
      }),
    ),
    type: Type.Optional(LabelTypeSchema),
    svg: Type.Optional(Type.String()),
    sublabels: Type.Optional(Type.Array(SublabelSchema)),
    project_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    task_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    parent_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    has_parent: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'Label' },
)

export type Label = Static<typeof LabelSchema>

export const LabeledImageSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label_id: Type.Integer({ minimum: 0 }),
    group: Type.Optional(Type.Union([Type.Integer({ minimum: 0, default: 0 }), Type.Null()])),
    source: Type.Optional(Type.String({ default: 'manual' })),
    frame: Type.Integer({ minimum: 0 }),
    attributes: Type.Optional(Type.Array(AttributeValSchema, { default: [] })),
  },
  { ref: 'LabeledImage' },
)

export type LabeledImage = Static<typeof LabeledImageSchema>

export const SubLabeledShapeSchema = Type.Object(
  {
    type: ShapeTypeSchema,
    occluded: Type.Optional(Type.Boolean({ default: false })),
    outside: Type.Optional(Type.Boolean({ default: false })),
    z_order: Type.Optional(Type.Integer({ default: 0 })),
    rotation: Type.Optional(Type.Number({ minimum: 0, maximum: 360, default: 0 })),
    points: Type.Optional(Type.Array(Type.Number())),
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label_id: Type.Integer({ minimum: 0 }),
    group: Type.Optional(Type.Union([Type.Integer({ minimum: 0, default: 0 }), Type.Null()])),
    source: Type.Optional(Type.String({ default: 'manual' })),
    frame: Type.Integer({ minimum: 0 }),
    attributes: Type.Optional(Type.Array(AttributeValSchema, { default: [] })),
    score: Type.Optional(Type.Number({ minimum: 0, maximum: 1, default: 1 })),
  },
  { ref: 'SubLabeledShape' },
)

export type SubLabeledShape = Static<typeof SubLabeledShapeSchema>

export const LabeledShapeSchema = Type.Object(
  {
    type: ShapeTypeSchema,
    occluded: Type.Optional(Type.Boolean({ default: false })),
    outside: Type.Optional(Type.Boolean({ default: false })),
    z_order: Type.Optional(Type.Integer({ default: 0 })),
    rotation: Type.Optional(Type.Number({ minimum: 0, maximum: 360, default: 0 })),
    points: Type.Optional(Type.Array(Type.Number())),
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label_id: Type.Integer({ minimum: 0 }),
    group: Type.Optional(Type.Union([Type.Integer({ minimum: 0, default: 0 }), Type.Null()])),
    source: Type.Optional(Type.String({ default: 'manual' })),
    frame: Type.Integer({ minimum: 0 }),
    attributes: Type.Optional(Type.Array(AttributeValSchema, { default: [] })),
    score: Type.Optional(Type.Number({ minimum: 0, maximum: 1, default: 1 })),
    elements: Type.Optional(Type.Array(SubLabeledShapeSchema)),
  },
  { ref: 'LabeledShape' },
)

export type LabeledShape = Static<typeof LabeledShapeSchema>

export const TrackedShapeSchema = Type.Object(
  {
    type: ShapeTypeSchema,
    occluded: Type.Optional(Type.Boolean({ default: false })),
    outside: Type.Optional(Type.Boolean({ default: false })),
    z_order: Type.Optional(Type.Integer({ default: 0 })),
    rotation: Type.Optional(Type.Number({ minimum: 0, maximum: 360, default: 0 })),
    points: Type.Optional(Type.Array(Type.Number())),
    attributes: Type.Optional(Type.Array(AttributeValSchema, { default: [] })),
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    frame: Type.Integer({ minimum: 0 }),
  },
  { ref: 'TrackedShape' },
)

export type TrackedShape = Static<typeof TrackedShapeSchema>

export const SubLabeledTrackSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label_id: Type.Integer({ minimum: 0 }),
    group: Type.Optional(Type.Union([Type.Integer({ minimum: 0, default: 0 }), Type.Null()])),
    source: Type.Optional(Type.String({ default: 'manual' })),
    frame: Type.Integer({ minimum: 0 }),
    attributes: Type.Optional(Type.Array(AttributeValSchema, { default: [] })),
    shapes: Type.Array(TrackedShapeSchema),
  },
  { ref: 'SubLabeledTrack' },
)

export type SubLabeledTrack = Static<typeof SubLabeledTrackSchema>

export const LabeledTrackSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label_id: Type.Integer({ minimum: 0 }),
    group: Type.Optional(Type.Union([Type.Integer({ minimum: 0, default: 0 }), Type.Null()])),
    source: Type.Optional(Type.String({ default: 'manual' })),
    frame: Type.Integer({ minimum: 0 }),
    attributes: Type.Optional(Type.Array(AttributeValSchema, { default: [] })),
    shapes: Type.Array(TrackedShapeSchema),
    elements: Type.Optional(Type.Array(SubLabeledTrackSchema)),
  },
  { ref: 'LabeledTrack' },
)

export type LabeledTrack = Static<typeof LabeledTrackSchema>

export const LabeledIntervalSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label_id: Type.Integer({ minimum: 0 }),
    group: Type.Optional(Type.Union([Type.Integer({ minimum: 0, default: 0 }), Type.Null()])),
    source: Type.Optional(Type.String({ default: 'manual' })),
    attributes: Type.Optional(Type.Array(AttributeValSchema, { default: [] })),
    score: Type.Optional(Type.Number({ minimum: 0, maximum: 1, default: 1 })),
    start: Type.Integer({ minimum: 0, description: 'Must be within the task frame bounds.' }),
    stop: Type.Union([
      Type.Integer({
        minimum: 0,
        description: 'Exclusive interval end. May be one greater than the task stop frame.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'LabeledInterval' },
)

export type LabeledInterval = Static<typeof LabeledIntervalSchema>

export const LabeledDataSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer({ default: 0 })),
    tags: Type.Optional(Type.Array(LabeledImageSchema, { default: [] })),
    shapes: Type.Optional(Type.Array(LabeledShapeSchema, { default: [] })),
    tracks: Type.Optional(Type.Array(LabeledTrackSchema, { default: [] })),
    intervals: Type.Optional(Type.Array(LabeledIntervalSchema, { default: [] })),
  },
  { ref: 'LabeledData' },
)

export type LabeledData = Static<typeof LabeledDataSchema>

export const LabeledImageRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label_id: Type.Integer({ minimum: 0 }),
    group: Type.Optional(Type.Union([Type.Integer({ minimum: 0, default: 0 }), Type.Null()])),
    source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
    frame: Type.Integer({ minimum: 0 }),
    attributes: Type.Optional(Type.Array(AttributeValRequestSchema, { default: [] })),
  },
  { ref: 'LabeledImageRequest' },
)

export type LabeledImageRequest = Static<typeof LabeledImageRequestSchema>

export const SubLabeledShapeRequestSchema = Type.Object(
  {
    type: ShapeTypeSchema,
    occluded: Type.Optional(Type.Boolean({ default: false })),
    outside: Type.Optional(Type.Boolean({ default: false })),
    z_order: Type.Optional(Type.Integer({ default: 0 })),
    rotation: Type.Optional(Type.Number({ minimum: 0, maximum: 360, default: 0 })),
    points: Type.Optional(Type.Array(Type.Number())),
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label_id: Type.Integer({ minimum: 0 }),
    group: Type.Optional(Type.Union([Type.Integer({ minimum: 0, default: 0 }), Type.Null()])),
    source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
    frame: Type.Integer({ minimum: 0 }),
    attributes: Type.Optional(Type.Array(AttributeValRequestSchema, { default: [] })),
    score: Type.Optional(Type.Number({ minimum: 0, maximum: 1, default: 1 })),
  },
  { ref: 'SubLabeledShapeRequest' },
)

export type SubLabeledShapeRequest = Static<typeof SubLabeledShapeRequestSchema>

export const LabeledShapeRequestSchema = Type.Object(
  {
    type: ShapeTypeSchema,
    occluded: Type.Optional(Type.Boolean({ default: false })),
    outside: Type.Optional(Type.Boolean({ default: false })),
    z_order: Type.Optional(Type.Integer({ default: 0 })),
    rotation: Type.Optional(Type.Number({ minimum: 0, maximum: 360, default: 0 })),
    points: Type.Optional(Type.Array(Type.Number())),
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label_id: Type.Integer({ minimum: 0 }),
    group: Type.Optional(Type.Union([Type.Integer({ minimum: 0, default: 0 }), Type.Null()])),
    source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
    frame: Type.Integer({ minimum: 0 }),
    attributes: Type.Optional(Type.Array(AttributeValRequestSchema, { default: [] })),
    score: Type.Optional(Type.Number({ minimum: 0, maximum: 1, default: 1 })),
    elements: Type.Optional(Type.Array(SubLabeledShapeRequestSchema)),
  },
  { ref: 'LabeledShapeRequest' },
)

export type LabeledShapeRequest = Static<typeof LabeledShapeRequestSchema>

export const TrackedShapeRequestSchema = Type.Object(
  {
    type: ShapeTypeSchema,
    occluded: Type.Optional(Type.Boolean({ default: false })),
    outside: Type.Optional(Type.Boolean({ default: false })),
    z_order: Type.Optional(Type.Integer({ default: 0 })),
    rotation: Type.Optional(Type.Number({ minimum: 0, maximum: 360, default: 0 })),
    points: Type.Optional(Type.Array(Type.Number())),
    attributes: Type.Optional(Type.Array(AttributeValRequestSchema, { default: [] })),
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    frame: Type.Integer({ minimum: 0 }),
  },
  { ref: 'TrackedShapeRequest' },
)

export type TrackedShapeRequest = Static<typeof TrackedShapeRequestSchema>

export const SubLabeledTrackRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label_id: Type.Integer({ minimum: 0 }),
    group: Type.Optional(Type.Union([Type.Integer({ minimum: 0, default: 0 }), Type.Null()])),
    source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
    frame: Type.Integer({ minimum: 0 }),
    attributes: Type.Optional(Type.Array(AttributeValRequestSchema, { default: [] })),
    shapes: Type.Array(TrackedShapeRequestSchema),
  },
  { ref: 'SubLabeledTrackRequest' },
)

export type SubLabeledTrackRequest = Static<typeof SubLabeledTrackRequestSchema>

export const LabeledTrackRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label_id: Type.Integer({ minimum: 0 }),
    group: Type.Optional(Type.Union([Type.Integer({ minimum: 0, default: 0 }), Type.Null()])),
    source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
    frame: Type.Integer({ minimum: 0 }),
    attributes: Type.Optional(Type.Array(AttributeValRequestSchema, { default: [] })),
    shapes: Type.Array(TrackedShapeRequestSchema),
    elements: Type.Optional(Type.Array(SubLabeledTrackRequestSchema)),
  },
  { ref: 'LabeledTrackRequest' },
)

export type LabeledTrackRequest = Static<typeof LabeledTrackRequestSchema>

export const LabeledIntervalRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label_id: Type.Integer({ minimum: 0 }),
    group: Type.Optional(Type.Union([Type.Integer({ minimum: 0, default: 0 }), Type.Null()])),
    source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
    attributes: Type.Optional(Type.Array(AttributeValRequestSchema, { default: [] })),
    score: Type.Optional(Type.Number({ minimum: 0, maximum: 1, default: 1 })),
    start: Type.Integer({ minimum: 0, description: 'Must be within the task frame bounds.' }),
    stop: Type.Union([
      Type.Integer({
        minimum: 0,
        description: 'Exclusive interval end. May be one greater than the task stop frame.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'LabeledIntervalRequest' },
)

export type LabeledIntervalRequest = Static<typeof LabeledIntervalRequestSchema>

export const LabeledDataRequestSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer({ default: 0 })),
    tags: Type.Optional(Type.Array(LabeledImageRequestSchema, { default: [] })),
    shapes: Type.Optional(Type.Array(LabeledShapeRequestSchema, { default: [] })),
    tracks: Type.Optional(Type.Array(LabeledTrackRequestSchema, { default: [] })),
    intervals: Type.Optional(Type.Array(LabeledIntervalRequestSchema, { default: [] })),
  },
  { ref: 'LabeledDataRequest' },
)

export type LabeledDataRequest = Static<typeof LabeledDataRequestSchema>

export const LoginSerializerExRequestSchema = Type.Object(
  {
    username: Type.Optional(Type.String()),
    email: Type.Optional(Type.String({ format: 'email' })),
    password: Type.String({ minLength: 1 }),
  },
  { ref: 'LoginSerializerExRequest' },
)

export type LoginSerializerExRequest = Static<typeof LoginSerializerExRequestSchema>

export const MembershipReadSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    user: BasicUserSchema,
    organization: Type.Optional(Type.Integer({ readOnly: true })),
    is_active: Type.Optional(Type.Boolean({ readOnly: true })),
    joined_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    role: Type.Optional(RoleEnumSchema),
    invitation: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'MembershipRead' },
)

export type MembershipRead = Static<typeof MembershipReadSchema>

export const PlannedActivitiesEnumSchema = Type.Union(
  [
    Type.Literal('set_up_projects'),
    Type.Literal('annotate_data'),
    Type.Literal('review_quality'),
    Type.Literal('manage_annotators'),
    Type.Literal('connect_models'),
    Type.Literal('evaluate_for_organization'),
  ],
  {
    ref: 'PlannedActivitiesEnum',
    description:
      '* `set_up_projects` - set_up_projects\n* `annotate_data` - annotate_data\n* `review_quality` - review_quality\n* `manage_annotators` - manage_annotators\n* `connect_models` - connect_models\n* `evaluate_for_organization` - evaluate_for_organization',
  },
)

export type PlannedActivitiesEnum = Static<typeof PlannedActivitiesEnumSchema>

export const UserSchema = Type.Object(
  {
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    username: Type.String({
      pattern: '^[\\w.@+-]+$',
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
    first_name: Type.Optional(Type.String({ maxLength: 150 })),
    last_name: Type.Optional(Type.String({ maxLength: 150 })),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    groups: Type.Array(Type.String()),
    is_staff: Type.Optional(
      Type.Boolean({ description: 'Designates whether the user can log into this admin site.' }),
    ),
    is_superuser: Type.Optional(
      Type.Boolean({
        description:
          'Designates that this user has all permissions without explicitly assigning them.',
      }),
    ),
    is_active: Type.Optional(
      Type.Boolean({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    date_joined: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    has_analytics_access: Type.Optional(
      Type.Union([Type.Boolean({ readOnly: true }), Type.Null()]),
    ),
    cvat_usage_reason: Type.Optional(
      Type.Union([CvatUsageReasonEnumSchema, BlankEnumSchema], {
        description:
          'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
      }),
    ),
    primary_role: Type.Optional(
      Type.String({ maxLength: 255, description: 'A predefined role code or custom role text.' }),
    ),
    planned_activities: Type.Optional(
      Type.Array(PlannedActivitiesEnumSchema, {
        maxItems: 6,
        description: 'Predefined activity codes selected by the user.',
      }),
    ),
    data_types: Type.Optional(
      Type.Array(Type.String({ maxLength: 255 }), {
        maxItems: 6,
        description: 'Predefined data type codes and optionally one custom value.',
      }),
    ),
    discovery_source: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'A predefined discovery source code or custom text.',
      }),
    ),
    email_verified: Type.Optional(Type.Union([Type.Boolean({ readOnly: true }), Type.Null()])),
    created_via: Type.Optional(
      Type.Union([
        Type.Union([CreatedViaEnumSchema, NullEnumSchema], { readOnly: true }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const MetaUserSchema = Type.Union([UserSchema, BasicUserSchema], { ref: 'MetaUser' })

export type MetaUser = Static<typeof MetaUserSchema>

export const OnlineFunctionCallRequestSchema = Type.Object(
  { job: Type.Optional(Type.Integer()), task: Type.Optional(Type.Integer()) },
  { ref: 'OnlineFunctionCallRequest' },
)

export type OnlineFunctionCallRequest = Static<typeof OnlineFunctionCallRequestSchema>

export const OrganizationReadSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', readOnly: true })),
    name: Type.Optional(Type.String({ readOnly: true })),
    description: Type.Optional(Type.String({ readOnly: true })),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    contact: Type.Optional(Type.Any({ readOnly: true })),
    owner: Type.Union([BasicUserSchema, Type.Null()]),
  },
  { ref: 'OrganizationRead' },
)

export type OrganizationRead = Static<typeof OrganizationReadSchema>

export const OrganizationWriteRequestSchema = Type.Object(
  {
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 16 }),
    name: Type.Optional(Type.String({ maxLength: 64 })),
    description: Type.Optional(Type.String()),
    contact: Type.Optional(Type.Any()),
  },
  { ref: 'OrganizationWriteRequest' },
)

export type OrganizationWriteRequest = Static<typeof OrganizationWriteRequestSchema>

export const PaginatedAccessTokenReadListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(AccessTokenReadSchema),
  },
  { ref: 'PaginatedAccessTokenReadList' },
)

export type PaginatedAccessTokenReadList = Static<typeof PaginatedAccessTokenReadListSchema>

export const PaginatedAnnotationConflictListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(AnnotationConflictSchema),
  },
  { ref: 'PaginatedAnnotationConflictList' },
)

export type PaginatedAnnotationConflictList = Static<typeof PaginatedAnnotationConflictListSchema>

export const PaginatedCloudStorageReadListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(CloudStorageReadSchema),
  },
  { ref: 'PaginatedCloudStorageReadList' },
)

export type PaginatedCloudStorageReadList = Static<typeof PaginatedCloudStorageReadListSchema>

export const PaginatedCommentReadListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(CommentReadSchema),
  },
  { ref: 'PaginatedCommentReadList' },
)

export type PaginatedCommentReadList = Static<typeof PaginatedCommentReadListSchema>

export const PaginatedConsensusSettingsListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(ConsensusSettingsSchema),
  },
  { ref: 'PaginatedConsensusSettingsList' },
)

export type PaginatedConsensusSettingsList = Static<typeof PaginatedConsensusSettingsListSchema>

export const PaginatedInvitationReadListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(InvitationReadSchema),
  },
  { ref: 'PaginatedInvitationReadList' },
)

export type PaginatedInvitationReadList = Static<typeof PaginatedInvitationReadListSchema>

export const PaginatedIssueReadListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(IssueReadSchema),
  },
  { ref: 'PaginatedIssueReadList' },
)

export type PaginatedIssueReadList = Static<typeof PaginatedIssueReadListSchema>

export const PaginatedJobReadListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(JobReadSchema),
  },
  { ref: 'PaginatedJobReadList' },
)

export type PaginatedJobReadList = Static<typeof PaginatedJobReadListSchema>

export const PaginatedLabelListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(LabelSchema),
  },
  { ref: 'PaginatedLabelList' },
)

export type PaginatedLabelList = Static<typeof PaginatedLabelListSchema>

export const PaginatedMembershipReadListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(MembershipReadSchema),
  },
  { ref: 'PaginatedMembershipReadList' },
)

export type PaginatedMembershipReadList = Static<typeof PaginatedMembershipReadListSchema>

export const PaginatedMetaUserListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(MetaUserSchema),
  },
  { ref: 'PaginatedMetaUserList' },
)

export type PaginatedMetaUserList = Static<typeof PaginatedMetaUserListSchema>

export const PaginatedOrganizationReadListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(OrganizationReadSchema),
  },
  { ref: 'PaginatedOrganizationReadList' },
)

export type PaginatedOrganizationReadList = Static<typeof PaginatedOrganizationReadListSchema>

export const TasksSummarySchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ default: 0 })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
  },
  { ref: 'TasksSummary' },
)

export type TasksSummary = Static<typeof TasksSummarySchema>

export const ProjectReadSchema = Type.Object(
  {
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.Optional(Type.String({ readOnly: true })),
    owner: Type.Optional(Type.Union([BasicUserSchema, Type.Null()])),
    assignee: Type.Optional(Type.Union([BasicUserSchema, Type.Null()])),
    guide_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bug_tracker: Type.Optional(Type.String({ readOnly: true })),
    task_subsets: Type.Optional(Type.Array(Type.String(), { readOnly: true })),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    status: Type.Optional(JobStatusSchema),
    dimension: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    organization: Type.Optional(
      Type.Union([Type.Integer({ deprecated: true, readOnly: true }), Type.Null()]),
    ),
    organization_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    target_storage: Type.Optional(Type.Union([StorageSchema, Type.Null()])),
    source_storage: Type.Optional(Type.Union([StorageSchema, Type.Null()])),
    tasks: TasksSummarySchema,
    labels: LabelsSummarySchema,
    assignee_updated_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
  },
  { ref: 'ProjectRead' },
)

export type ProjectRead = Static<typeof ProjectReadSchema>

export const PaginatedProjectReadListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(ProjectReadSchema),
  },
  { ref: 'PaginatedProjectReadList' },
)

export type PaginatedProjectReadList = Static<typeof PaginatedProjectReadListSchema>

export const QualityReportTargetSchema = Type.Union(
  [Type.Literal('job'), Type.Literal('task'), Type.Literal('project')],
  {
    ref: 'QualityReportTarget',
    description: '* `job` - JOB\n* `task` - TASK\n* `project` - PROJECT',
  },
)

export type QualityReportTarget = Static<typeof QualityReportTargetSchema>

export const QualityReportTasksSummarySchema = Type.Object(
  {
    total: Type.Integer({ description: 'Total task count' }),
    custom: Type.Integer({ description: 'Tasks with individual settings' }),
    not_configured: Type.Integer({ description: 'Tasks with validation not configured' }),
    excluded: Type.Integer({ description: 'Tasks excluded by filters' }),
    included: Type.Integer({
      description: 'Included task count = total - custom - non_configured - excluded',
    }),
    completed: Type.Integer({ description: 'Tasks with all enabled requirements met' }),
  },
  { ref: 'QualityReportTasksSummary' },
)

export type QualityReportTasksSummary = Static<typeof QualityReportTasksSummarySchema>

export const QualityReportJobsSummarySchema = Type.Object(
  {
    total: Type.Integer({ description: 'Non-GT jobs in included tasks' }),
    excluded: Type.Integer({ description: 'Jobs excluded by filters' }),
    not_checkable: Type.Integer({ description: 'Included jobs without validation frames' }),
    included: Type.Integer({ description: 'Included job count = total - excluded' }),
    completed: Type.Integer({ description: 'Jobs with all enabled requirements met' }),
  },
  { ref: 'QualityReportJobsSummary' },
)

export type QualityReportJobsSummary = Static<typeof QualityReportJobsSummarySchema>

export const QualityTargetMetricSchema = Type.Union(
  [
    Type.Literal('accuracy'),
    Type.Literal('precision'),
    Type.Literal('recall'),
    Type.Literal('jaccard_index'),
    Type.Literal('dice'),
    Type.Literal('mean_accuracy'),
    Type.Literal('mean_precision'),
    Type.Literal('mean_recall'),
    Type.Literal('mean_jaccard_index'),
    Type.Literal('mean_dice'),
    Type.Literal('label_accuracy'),
    Type.Literal('label_precision'),
    Type.Literal('label_recall'),
    Type.Literal('label_jaccard_index'),
    Type.Literal('label_dice'),
  ],
  {
    ref: 'QualityTargetMetric',
    description:
      '* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
  },
)

export type QualityTargetMetric = Static<typeof QualityTargetMetricSchema>

export const QualityReportScoreComponentsSchema = Type.Object(
  { valid_count: Type.Integer(), missing_count: Type.Integer(), extra_count: Type.Integer() },
  { ref: 'QualityReportScoreComponents' },
)

export type QualityReportScoreComponents = Static<typeof QualityReportScoreComponentsSchema>

export const QualityReportRequirementCalculationStatusEnumSchema = Type.Union(
  [Type.Literal('computed'), Type.Literal('not_computed')],
  {
    ref: 'QualityReportRequirementCalculationStatusEnum',
    description: '* `computed` - computed\n* `not_computed` - not_computed',
  },
)

export type QualityReportRequirementCalculationStatusEnum = Static<
  typeof QualityReportRequirementCalculationStatusEnumSchema
>

export const ReasonEnumSchema = Type.Union(
  [
    Type.Literal('no_annotations'),
    Type.Literal('filter_no_matches'),
    Type.Literal('required_attributes_missing'),
  ],
  {
    ref: 'ReasonEnum',
    description:
      '* `no_annotations` - no_annotations\n* `filter_no_matches` - filter_no_matches\n* `required_attributes_missing` - required_attributes_missing',
  },
)

export type ReasonEnum = Static<typeof ReasonEnumSchema>

export const QualityReportRequirementCalculationSchema = Type.Object(
  {
    status: QualityReportRequirementCalculationStatusEnumSchema,
    reason: Type.Optional(
      Type.Union([Type.Union([ReasonEnumSchema, NullEnumSchema]), Type.Null()]),
    ),
  },
  { ref: 'QualityReportRequirementCalculation' },
)

export type QualityReportRequirementCalculation = Static<
  typeof QualityReportRequirementCalculationSchema
>

export const QualityReportRequirementSummaryItemSchema = Type.Object(
  {
    requirement_id: Type.Union([Type.Integer(), Type.Null()]),
    name: Type.String(),
    metric: QualityTargetMetricSchema,
    score: Type.Union([Type.Number(), Type.Null()]),
    score_components: QualityReportScoreComponentsSchema,
    calculation: QualityReportRequirementCalculationSchema,
    threshold: Type.Number(),
  },
  { ref: 'QualityReportRequirementSummaryItem' },
)

export type QualityReportRequirementSummaryItem = Static<
  typeof QualityReportRequirementSummaryItemSchema
>

export const QualityReportRequirementsSummarySchema = Type.Object(
  {
    total: Type.Integer(),
    enabled: Type.Integer(),
    completed: Type.Integer(),
    not_computed: Type.Integer(),
    items: Type.Array(QualityReportRequirementSummaryItemSchema),
  },
  { ref: 'QualityReportRequirementsSummary' },
)

export type QualityReportRequirementsSummary = Static<typeof QualityReportRequirementsSummarySchema>

export const QualityReportSummarySchema = Type.Object(
  {
    total_frames: Type.Integer(),
    validation_frames: Type.Integer(),
    validation_frame_share: Type.Number(),
    conflict_count: Type.Integer(),
    error_count: Type.Integer(),
    conflicts_by_type: Type.Record(Type.String(), Type.Integer()),
    tasks: Type.Optional(QualityReportTasksSummarySchema),
    jobs: Type.Optional(QualityReportJobsSummarySchema),
    requirements: Type.Optional(QualityReportRequirementsSummarySchema),
  },
  { ref: 'QualityReportSummary' },
)

export type QualityReportSummary = Static<typeof QualityReportSummarySchema>

export const QualityReportSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    job_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    task_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    project_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    parent_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    target: QualityReportTargetSchema,
    summary: QualityReportSummarySchema,
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    target_last_updated: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    gt_last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    assignee: Type.Optional(Type.Union([BasicUserSchema, Type.Null()])),
  },
  { ref: 'QualityReport' },
)

export type QualityReport = Static<typeof QualityReportSchema>

export const PaginatedQualityReportListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(QualityReportSchema),
  },
  { ref: 'PaginatedQualityReportList' },
)

export type PaginatedQualityReportList = Static<typeof PaginatedQualityReportListSchema>

export const SimilarityMetricEnumSchema = Type.Union(
  [Type.Literal('iou'), Type.Literal('oks'), Type.Literal('boundary_f'), Type.Literal('equality')],
  {
    ref: 'SimilarityMetricEnum',
    description:
      '* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality',
  },
)

export type SimilarityMetricEnum = Static<typeof SimilarityMetricEnumSchema>

export const SimilarityThresholdPolicyTypeEnumSchema = Type.Literal('iou', {
  ref: 'SimilarityThresholdPolicyTypeEnum',
  description: '* `iou` - iou',
})

export type SimilarityThresholdPolicyTypeEnum = Static<
  typeof SimilarityThresholdPolicyTypeEnumSchema
>

export const SimilarityThresholdPolicyModeEnumSchema = Type.Union(
  [Type.Literal('constant'), Type.Literal('linear')],
  {
    ref: 'SimilarityThresholdPolicyModeEnum',
    description: '* `constant` - constant\n* `linear` - linear',
  },
)

export type SimilarityThresholdPolicyModeEnum = Static<
  typeof SimilarityThresholdPolicyModeEnumSchema
>

export const ThresholdPolicyPointSchema = Type.Object(
  {
    x: Type.Number({
      minimum: 0,
      description: 'Finite GT shape area in px², strictly greater than zero.',
    }),
    y: Type.Number({ minimum: 0, maximum: 1 }),
  },
  { ref: 'ThresholdPolicyPoint' },
)

export type ThresholdPolicyPoint = Static<typeof ThresholdPolicyPointSchema>

export const SimilarityThresholdPolicySchema = Type.Object(
  {
    type: Type.Optional(SimilarityThresholdPolicyTypeEnumSchema),
    mode: SimilarityThresholdPolicyModeEnumSchema,
    value: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
    input: Type.Optional(InputEnumSchema),
    extrapolation: Type.Optional(ExtrapolationEnumSchema),
    points: Type.Optional(
      Type.Array(ThresholdPolicyPointSchema, {
        description: 'Required in linear mode: 2-200 points sorted by unique positive GT area.',
      }),
    ),
  },
  {
    ref: 'SimilarityThresholdPolicy',
    description:
      'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
  },
)

export type SimilarityThresholdPolicy = Static<typeof SimilarityThresholdPolicySchema>

export const QualityPointSizeBaseSchema = Type.Union(
  [Type.Literal('image_size'), Type.Literal('group_bbox_size')],
  {
    ref: 'QualityPointSizeBase',
    description: '* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
  },
)

export type QualityPointSizeBase = Static<typeof QualityPointSizeBaseSchema>

export const QualityRequirementListItemSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    settings_id: Type.Optional(Type.Integer()),
    task_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    project_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    name: Type.Optional(Type.String({ maxLength: 250 })),
    is_base: Type.Optional(Type.Boolean({ readOnly: true })),
    sort_order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    filter: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    annotation_type: Type.Optional(
      Type.Union([
        Type.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
        Type.Null(),
      ]),
    ),
    metric: Type.Optional(
      Type.Union([
        Type.Union([QualityTargetMetricSchema, NullEnumSchema], {
          description:
            'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
        }),
        Type.Null(),
      ]),
    ),
    required_score: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'Defines the minimal quality requirements in terms of the selected target metric.',
        }),
        Type.Null(),
      ]),
    ),
    parent_requirement: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The parent requirement. Child requirements inherit comparison settings from it.',
        }),
        Type.Null(),
      ]),
    ),
    similarity_metric: Type.Optional(
      Type.Union([
        Type.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema], {
          description:
            "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
        }),
        Type.Null(),
      ]),
    ),
    iou_threshold: Type.Optional(
      Type.Union([
        Type.Union([Type.Number({ minimum: 0, maximum: 1 }), SimilarityThresholdPolicySchema], {
          description:
            "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
        }),
        Type.Null(),
      ]),
    ),
    oks_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    boundary_f_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    boundary_f_tolerance: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          description:
            "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    point_size: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
        }),
        Type.Null(),
      ]),
    ),
    point_size_base: Type.Optional(
      Type.Union([
        Type.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema], {
          description:
            'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
        }),
        Type.Null(),
      ]),
    ),
    line_thickness: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
        }),
        Type.Null(),
      ]),
    ),
    match_orientation: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Enables or disables polyline orientation comparison' }),
        Type.Null(),
      ]),
    ),
    line_orientation_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    match_groups: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
        }),
        Type.Null(),
      ]),
    ),
    group_match_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    check_covered_annotations: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
        }),
        Type.Null(),
      ]),
    ),
    object_visibility_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    panoptic_comparison: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Use only the visible part of the masks and polygons in comparisons\n',
        }),
        Type.Null(),
      ]),
    ),
    attribute_comparison: Type.Optional(Type.Union([AttributeComparisonSchema, Type.Null()])),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'QualityRequirementListItem' },
)

export type QualityRequirementListItem = Static<typeof QualityRequirementListItemSchema>

export const PaginatedQualityRequirementListItemListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(QualityRequirementListItemSchema),
  },
  { ref: 'PaginatedQualityRequirementListItemList' },
)

export type PaginatedQualityRequirementListItemList = Static<
  typeof PaginatedQualityRequirementListItemListSchema
>

export const QualitySettingsSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    task_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    project_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    job_filter: Type.Optional(
      Type.String({
        maxLength: 1024,
        description:
          "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
      }),
    ),
    inherit: Type.Optional(
      Type.Boolean({
        description:
          'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
      }),
    ),
    max_validations_per_job: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
      }),
    ),
    requirements: Type.Optional(Type.Array(QualityRequirementListItemSchema)),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'QualitySettings' },
)

export type QualitySettings = Static<typeof QualitySettingsSchema>

export const PaginatedQualitySettingsListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(QualitySettingsSchema),
  },
  { ref: 'PaginatedQualitySettingsList' },
)

export type PaginatedQualitySettingsList = Static<typeof PaginatedQualitySettingsListSchema>

export const RequestStatusSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('started'),
    Type.Literal('failed'),
    Type.Literal('finished'),
  ],
  {
    ref: 'RequestStatus',
    description:
      '* `queued` - Queued\n* `started` - Started\n* `failed` - Failed\n* `finished` - Finished',
  },
)

export type RequestStatus = Static<typeof RequestStatusSchema>

export const RequestDataOperationSchema = Type.Object(
  {
    type: Type.String(),
    target: Type.String(),
    project_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    task_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    job_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    org_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    function_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lightweight: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'RequestDataOperation' },
)

export type RequestDataOperation = Static<typeof RequestDataOperationSchema>

export const UserIdentifiersSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    username: Type.String({
      pattern: '^[\\w.@+-]+$',
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
  },
  { ref: 'UserIdentifiers' },
)

export type UserIdentifiers = Static<typeof UserIdentifiersSchema>

export const RequestSchema = Type.Object(
  {
    status: RequestStatusSchema,
    message: Type.Optional(Type.String({ readOnly: true })),
    id: Type.String(),
    operation: RequestDataOperationSchema,
    progress: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 1, readOnly: true }), Type.Null()]),
    ),
    created_date: Type.String({ format: 'date-time' }),
    started_date: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    finished_date: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    expiry_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    owner: Type.Optional(UserIdentifiersSchema),
    result_url: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    result_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Request' },
)

export type Request = Static<typeof RequestSchema>

export const PaginatedRequestListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(RequestSchema),
  },
  { ref: 'PaginatedRequestList' },
)

export type PaginatedRequestList = Static<typeof PaginatedRequestListSchema>

export const TaskReadSchema = Type.Object(
  {
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.Optional(Type.String({ readOnly: true })),
    project_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    project_name: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    owner: Type.Optional(Type.Union([BasicUserSchema, Type.Null()])),
    assignee: Type.Optional(Type.Union([BasicUserSchema, Type.Null()])),
    bug_tracker: Type.Optional(Type.String({ readOnly: true })),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    overlap: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    segment_size: Type.Optional(Type.Integer({ readOnly: true })),
    initial_replicas: Type.Optional(Type.Integer({ readOnly: true })),
    status: Type.Optional(JobStatusSchema),
    data_chunk_size: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647, readOnly: true }), Type.Null()]),
    ),
    data_original_chunk_type: Type.Optional(ChunkTypeSchema),
    data_compressed_chunk_type: Type.Optional(ChunkTypeSchema),
    data_cloud_storage_id: Type.Optional(
      Type.Union([Type.Integer({ readOnly: true }), Type.Null()]),
    ),
    guide_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    size: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647, readOnly: true })),
    image_quality: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767, readOnly: true })),
    data: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    dimension: Type.Optional(Type.String({ readOnly: true })),
    mode: Type.Optional(Type.String({ readOnly: true })),
    media_type: Type.Optional(Type.String({ readOnly: true })),
    subset: Type.Optional(Type.String({ readOnly: true })),
    organization_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    organization: Type.Optional(
      Type.Union([Type.Integer({ deprecated: true, readOnly: true }), Type.Null()]),
    ),
    target_storage: Type.Optional(Type.Union([StorageSchema, Type.Null()])),
    source_storage: Type.Optional(Type.Union([StorageSchema, Type.Null()])),
    jobs: JobsSummarySchema,
    labels: LabelsSummarySchema,
    assignee_updated_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    ),
    validation_mode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Describes how the task validation is performed. Configured at task creation',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TaskRead' },
)

export type TaskRead = Static<typeof TaskReadSchema>

export const PaginatedTaskReadListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(TaskReadSchema),
  },
  { ref: 'PaginatedTaskReadList' },
)

export type PaginatedTaskReadList = Static<typeof PaginatedTaskReadListSchema>

export const UserGrowthDataSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    owner: Type.Optional(BasicUserSchema),
    github_prompt_shown: Type.Optional(Type.Boolean()),
    github_prompt_support_clicked: Type.Optional(Type.Boolean()),
    github_prompt_enabled: Type.Optional(Type.Boolean({ readOnly: true })),
    promotion_notifications_allowed: Type.Optional(Type.Boolean()),
  },
  { ref: 'UserGrowthData' },
)

export type UserGrowthData = Static<typeof UserGrowthDataSchema>

export const PaginatedUserGrowthDataListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(UserGrowthDataSchema),
  },
  { ref: 'PaginatedUserGrowthDataList' },
)

export type PaginatedUserGrowthDataList = Static<typeof PaginatedUserGrowthDataListSchema>

export const WebhookDeliveryReadSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    webhook_id: Type.Optional(Type.Integer({ readOnly: true })),
    event: Type.Optional(Type.String({ readOnly: true })),
    status_code: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    redelivery: Type.Optional(Type.Boolean({ readOnly: true })),
    attempt: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    request_duration: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    changed_fields: Type.Optional(Type.String({ deprecated: true, readOnly: true })),
    request: Type.Optional(Type.Any({ readOnly: true })),
    response: Type.Optional(Type.Any({ readOnly: true })),
  },
  { ref: 'WebhookDeliveryRead' },
)

export type WebhookDeliveryRead = Static<typeof WebhookDeliveryReadSchema>

export const PaginatedWebhookDeliveryReadListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(WebhookDeliveryReadSchema),
  },
  { ref: 'PaginatedWebhookDeliveryReadList' },
)

export type PaginatedWebhookDeliveryReadList = Static<typeof PaginatedWebhookDeliveryReadListSchema>

export const WebhookTypeSchema = Type.Union(
  [Type.Literal('organization'), Type.Literal('project'), Type.Literal('server')],
  {
    ref: 'WebhookType',
    description: '* `organization` - ORGANIZATION\n* `project` - PROJECT\n* `server` - SERVER',
  },
)

export type WebhookType = Static<typeof WebhookTypeSchema>

export const WebhookContentTypeSchema = Type.Literal('application/json', {
  ref: 'WebhookContentType',
  description: '* `application/json` - JSON',
})

export type WebhookContentType = Static<typeof WebhookContentTypeSchema>

export const WebhookReadSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    target_url: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    description: Type.Optional(Type.String({ readOnly: true })),
    type: WebhookTypeSchema,
    content_type: WebhookContentTypeSchema,
    is_active: Type.Optional(Type.Boolean({ readOnly: true })),
    enable_ssl: Type.Optional(Type.Boolean({ readOnly: true })),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    owner: Type.Optional(Type.Union([BasicUserSchema, Type.Null()])),
    project_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    organization: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    events: Type.Optional(Type.Array(EventsEnumSchema, { readOnly: true })),
    last_status: Type.Optional(Type.Integer({ readOnly: true })),
    last_delivery_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'WebhookRead' },
)

export type WebhookRead = Static<typeof WebhookReadSchema>

export const PaginatedWebhookReadListSchema = Type.Object(
  {
    count: Type.Integer({ examples: [123] }),
    next: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=4'] }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', examples: ['http://api.example.org/accounts/?page=2'] }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(WebhookReadSchema),
  },
  { ref: 'PaginatedWebhookReadList' },
)

export type PaginatedWebhookReadList = Static<typeof PaginatedWebhookReadListSchema>

export const PasswordChangeRequestSchema = Type.Object(
  {
    old_password: Type.String({ minLength: 1, writeOnly: true }),
    new_password1: Type.String({ minLength: 8, maxLength: 256, writeOnly: true }),
    new_password2: Type.String({ minLength: 8, maxLength: 256, writeOnly: true }),
  },
  { ref: 'PasswordChangeRequest' },
)

export type PasswordChangeRequest = Static<typeof PasswordChangeRequestSchema>

export const PasswordResetConfirmRequestSchema = Type.Object(
  {
    new_password1: Type.String({ minLength: 8, maxLength: 256, writeOnly: true }),
    new_password2: Type.String({ minLength: 8, maxLength: 256, writeOnly: true }),
    uid: Type.String({ minLength: 1 }),
    token: Type.String({ minLength: 1 }),
  },
  {
    ref: 'PasswordResetConfirmRequest',
    description: 'Serializer for confirming a password reset attempt.',
  },
)

export type PasswordResetConfirmRequest = Static<typeof PasswordResetConfirmRequestSchema>

export const PasswordResetSerializerExRequestSchema = Type.Object(
  { email: Type.String({ format: 'email', minLength: 1 }) },
  {
    ref: 'PasswordResetSerializerExRequest',
    description: 'Serializer for requesting a password reset e-mail.',
  },
)

export type PasswordResetSerializerExRequest = Static<typeof PasswordResetSerializerExRequestSchema>

export const PatchedAccessTokenWriteRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description: "A free-form name for the token. Doesn't have to be unique",
      }),
    ),
    expiry_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
        }),
        Type.Null(),
      ]),
    ),
    read_only: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedAccessTokenWriteRequest' },
)

export type PatchedAccessTokenWriteRequest = Static<typeof PatchedAccessTokenWriteRequestSchema>

export const PatchedAnnotationGuideWriteRequestSchema = Type.Object(
  {
    task_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    project_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    markdown: Type.Optional(Type.String()),
  },
  { ref: 'PatchedAnnotationGuideWriteRequest' },
)

export type PatchedAnnotationGuideWriteRequest = Static<
  typeof PatchedAnnotationGuideWriteRequestSchema
>

export const PatchedCloudStorageWriteRequestSchema = Type.Object(
  {
    provider_type: Type.Optional(ProviderTypeEnumSchema),
    resource: Type.Optional(Type.String({ minLength: 1, maxLength: 222 })),
    display_name: Type.Optional(Type.String({ minLength: 1, maxLength: 63 })),
    owner: Type.Optional(BasicUserRequestSchema),
    credentials_type: Type.Optional(CredentialsTypeEnumSchema),
    session_token: Type.Optional(Type.String({ maxLength: 440 })),
    account_name: Type.Optional(Type.String({ maxLength: 24 })),
    key: Type.Optional(Type.String({ maxLength: 40 })),
    secret_key: Type.Optional(Type.String({ maxLength: 64 })),
    connection_string: Type.Optional(Type.String({ maxLength: 1024 })),
    key_file: Type.Optional(Type.String()),
    specific_attributes: Type.Optional(Type.String({ maxLength: 1024 })),
    description: Type.Optional(Type.String()),
    manifests: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), { default: [] }),
    ),
  },
  { ref: 'PatchedCloudStorageWriteRequest' },
)

export type PatchedCloudStorageWriteRequest = Static<typeof PatchedCloudStorageWriteRequestSchema>

export const PatchedCommentWriteRequestSchema = Type.Object(
  { message: Type.Optional(Type.String({ minLength: 1 })) },
  { ref: 'PatchedCommentWriteRequest' },
)

export type PatchedCommentWriteRequest = Static<typeof PatchedCommentWriteRequestSchema>

export const PatchedConsensusSettingsRequestSchema = Type.Object(
  {
    iou_threshold: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description: 'Pairwise annotation matching IoU threshold',
      }),
    ),
  },
  { ref: 'PatchedConsensusSettingsRequest' },
)

export type PatchedConsensusSettingsRequest = Static<typeof PatchedConsensusSettingsRequestSchema>

export const PatchedDataMetaWriteRequestSchema = Type.Object(
  {
    deleted_frames: Type.Optional(Type.Array(Type.Integer({ minimum: 0 }))),
    cloud_storage_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'PatchedDataMetaWriteRequest' },
)

export type PatchedDataMetaWriteRequest = Static<typeof PatchedDataMetaWriteRequestSchema>

export const PatchedIssueWriteRequestSchema = Type.Object(
  {
    position: Type.Optional(Type.Array(Type.Number())),
    assignee: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    resolved: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedIssueWriteRequest' },
)

export type PatchedIssueWriteRequest = Static<typeof PatchedIssueWriteRequestSchema>

export const PatchedJobDataMetaWriteRequestSchema = Type.Object(
  { deleted_frames: Type.Optional(Type.Array(Type.Integer({ minimum: 0 }))) },
  { ref: 'PatchedJobDataMetaWriteRequest' },
)

export type PatchedJobDataMetaWriteRequest = Static<typeof PatchedJobDataMetaWriteRequestSchema>

export const PatchedJobValidationLayoutWriteRequestSchema = Type.Object(
  {
    frame_selection_method: Type.Optional(FrameSelectionMethodSchema),
    honeypot_real_frames: Type.Optional(
      Type.Array(Type.Integer({ minimum: 0 }), {
        description:
          'The list of frame ids. Applicable only to the "manual" frame selection method\n',
      }),
    ),
  },
  { ref: 'PatchedJobValidationLayoutWriteRequest' },
)

export type PatchedJobValidationLayoutWriteRequest = Static<
  typeof PatchedJobValidationLayoutWriteRequestSchema
>

export const PatchedJobWriteRequestSchema = Type.Object(
  {
    assignee: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    stage: Type.Optional(JobStageSchema),
    state: Type.Optional(OperationStatusSchema),
  },
  { ref: 'PatchedJobWriteRequest' },
)

export type PatchedJobWriteRequest = Static<typeof PatchedJobWriteRequestSchema>

export const SublabelRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.String({ minLength: 1, maxLength: 64 }),
    color: Type.Optional(
      Type.String({
        description:
          'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
      }),
    ),
    attributes: Type.Optional(
      Type.Array(AttributeRequestSchema, {
        description:
          'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
        default: [],
      }),
    ),
    type: Type.Optional(LabelTypeSchema),
    has_parent: Type.Optional(Type.Boolean()),
  },
  { ref: 'SublabelRequest' },
)

export type SublabelRequest = Static<typeof SublabelRequestSchema>

export const PatchedLabelRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
    color: Type.Optional(
      Type.String({
        description:
          'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
      }),
    ),
    attributes: Type.Optional(
      Type.Array(AttributeRequestSchema, {
        description:
          'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
        default: [],
      }),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description:
          'Delete the label. Only applicable in the PATCH methods of a project or a task.',
        writeOnly: true,
      }),
    ),
    type: Type.Optional(LabelTypeSchema),
    svg: Type.Optional(Type.String()),
    sublabels: Type.Optional(Type.Array(SublabelRequestSchema)),
  },
  { ref: 'PatchedLabelRequest' },
)

export type PatchedLabelRequest = Static<typeof PatchedLabelRequestSchema>

export const PatchedLabeledDataRequestSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer({ default: 0 })),
    tags: Type.Optional(Type.Array(LabeledImageRequestSchema, { default: [] })),
    shapes: Type.Optional(Type.Array(LabeledShapeRequestSchema, { default: [] })),
    tracks: Type.Optional(Type.Array(LabeledTrackRequestSchema, { default: [] })),
    intervals: Type.Optional(Type.Array(LabeledIntervalRequestSchema, { default: [] })),
  },
  { ref: 'PatchedLabeledDataRequest' },
)

export type PatchedLabeledDataRequest = Static<typeof PatchedLabeledDataRequestSchema>

export const PatchedMembershipWriteRequestSchema = Type.Object(
  { role: Type.Optional(RoleEnumSchema) },
  { ref: 'PatchedMembershipWriteRequest' },
)

export type PatchedMembershipWriteRequest = Static<typeof PatchedMembershipWriteRequestSchema>

export const PatchedOrganizationWriteRequestSchema = Type.Object(
  {
    slug: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 16 })),
    name: Type.Optional(Type.String({ maxLength: 64 })),
    description: Type.Optional(Type.String()),
    contact: Type.Optional(Type.Any()),
  },
  { ref: 'PatchedOrganizationWriteRequest' },
)

export type PatchedOrganizationWriteRequest = Static<typeof PatchedOrganizationWriteRequestSchema>

export const StorageRequestSchema = Type.Object(
  {
    location: Type.Optional(LocationEnumSchema),
    cloud_storage_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'StorageRequest' },
)

export type StorageRequest = Static<typeof StorageRequestSchema>

export const PatchedProjectWriteRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
    labels: Type.Optional(Type.Array(PatchedLabelRequestSchema, { writeOnly: true, default: [] })),
    owner_id: Type.Optional(Type.Union([Type.Integer({ writeOnly: true }), Type.Null()])),
    assignee_id: Type.Optional(Type.Union([Type.Integer({ writeOnly: true }), Type.Null()])),
    bug_tracker: Type.Optional(Type.String({ maxLength: 2000 })),
    target_storage: Type.Optional(StorageRequestSchema),
    source_storage: Type.Optional(StorageRequestSchema),
    organization_id: Type.Optional(Type.Union([Type.Integer({ writeOnly: true }), Type.Null()])),
  },
  { ref: 'PatchedProjectWriteRequest' },
)

export type PatchedProjectWriteRequest = Static<typeof PatchedProjectWriteRequestSchema>

export const ThresholdPolicyPointRequestSchema = Type.Object(
  {
    x: Type.Number({
      minimum: 0,
      description: 'Finite GT shape area in px², strictly greater than zero.',
    }),
    y: Type.Number({ minimum: 0, maximum: 1 }),
  },
  { ref: 'ThresholdPolicyPointRequest' },
)

export type ThresholdPolicyPointRequest = Static<typeof ThresholdPolicyPointRequestSchema>

export const SimilarityThresholdPolicyRequestSchema = Type.Object(
  {
    type: Type.Optional(SimilarityThresholdPolicyTypeEnumSchema),
    mode: SimilarityThresholdPolicyModeEnumSchema,
    value: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
    input: Type.Optional(InputEnumSchema),
    extrapolation: Type.Optional(ExtrapolationEnumSchema),
    points: Type.Optional(
      Type.Array(ThresholdPolicyPointRequestSchema, {
        description: 'Required in linear mode: 2-200 points sorted by unique positive GT area.',
      }),
    ),
  },
  {
    ref: 'SimilarityThresholdPolicyRequest',
    description:
      'An IoU threshold policy for rectangle, polygon, mask, and ellipse requirements.\n\nThe `iou_threshold` field also accepts a finite number between 0 and 1, such as `0.7`.\nExisting numeric thresholds are returned as numbers.\n\nA constant policy uses one threshold for all shapes:\n\n```json\n{"type": "iou", "mode": "constant", "value": 0.7}\n```\n\nA linear policy chooses a threshold from the GT shape area in px²:\n\n```json\n{\n  "type": "iou",\n  "mode": "linear",\n  "input": "gt.shape_area",\n  "extrapolation": "clamp",\n  "points": [{"x": 100, "y": 0.4}, {"x": 1000, "y": 0.9}]\n}\n```\n\nLinear policies require 2-200 points with unique positive areas sorted in ascending order\nand thresholds between 0 and 1. Outside the curve, the nearest endpoint applies.\nPolicies without `type` are accepted as IoU for compatibility; responses include it.\nOther threshold types are not supported.\n\nSetting a child\'s threshold to `null` restores inheritance of the whole threshold.\nRoot requirements cannot inherit their threshold.',
  },
)

export type SimilarityThresholdPolicyRequest = Static<typeof SimilarityThresholdPolicyRequestSchema>

export const PatchedQualityRequirementRequestSchema = Type.Object(
  {
    settings_id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 250 })),
    sort_order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    filter: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    annotation_type: Type.Optional(
      Type.Union([
        Type.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
        Type.Null(),
      ]),
    ),
    metric: Type.Optional(
      Type.Union([
        Type.Union([QualityTargetMetricSchema, NullEnumSchema], {
          description:
            'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
        }),
        Type.Null(),
      ]),
    ),
    required_score: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'Defines the minimal quality requirements in terms of the selected target metric.',
        }),
        Type.Null(),
      ]),
    ),
    parent_requirement: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The parent requirement. Child requirements inherit comparison settings from it.',
        }),
        Type.Null(),
      ]),
    ),
    similarity_metric: Type.Optional(
      Type.Union([
        Type.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema], {
          description:
            "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
        }),
        Type.Null(),
      ]),
    ),
    iou_threshold: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Number({ minimum: 0, maximum: 1 }), SimilarityThresholdPolicyRequestSchema],
          {
            description:
              "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
          },
        ),
        Type.Null(),
      ]),
    ),
    oks_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    boundary_f_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    boundary_f_tolerance: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          description:
            "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    point_size: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
        }),
        Type.Null(),
      ]),
    ),
    point_size_base: Type.Optional(
      Type.Union([
        Type.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema], {
          description:
            'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
        }),
        Type.Null(),
      ]),
    ),
    line_thickness: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
        }),
        Type.Null(),
      ]),
    ),
    match_orientation: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Enables or disables polyline orientation comparison' }),
        Type.Null(),
      ]),
    ),
    line_orientation_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    match_groups: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
        }),
        Type.Null(),
      ]),
    ),
    group_match_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    check_covered_annotations: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
        }),
        Type.Null(),
      ]),
    ),
    object_visibility_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    panoptic_comparison: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Use only the visible part of the masks and polygons in comparisons\n',
        }),
        Type.Null(),
      ]),
    ),
    attribute_comparison: Type.Optional(
      Type.Union([AttributeComparisonRequestSchema, Type.Null()]),
    ),
  },
  { ref: 'PatchedQualityRequirementRequest' },
)

export type PatchedQualityRequirementRequest = Static<typeof PatchedQualityRequirementRequestSchema>

export const QualityRequirementListItemRequestSchema = Type.Object(
  {
    settings_id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 250 })),
    sort_order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    filter: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    annotation_type: Type.Optional(
      Type.Union([
        Type.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
        Type.Null(),
      ]),
    ),
    metric: Type.Optional(
      Type.Union([
        Type.Union([QualityTargetMetricSchema, NullEnumSchema], {
          description:
            'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
        }),
        Type.Null(),
      ]),
    ),
    required_score: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'Defines the minimal quality requirements in terms of the selected target metric.',
        }),
        Type.Null(),
      ]),
    ),
    parent_requirement: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The parent requirement. Child requirements inherit comparison settings from it.',
        }),
        Type.Null(),
      ]),
    ),
    similarity_metric: Type.Optional(
      Type.Union([
        Type.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema], {
          description:
            "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
        }),
        Type.Null(),
      ]),
    ),
    iou_threshold: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Number({ minimum: 0, maximum: 1 }), SimilarityThresholdPolicyRequestSchema],
          {
            description:
              "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
          },
        ),
        Type.Null(),
      ]),
    ),
    oks_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    boundary_f_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    boundary_f_tolerance: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          description:
            "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    point_size: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
        }),
        Type.Null(),
      ]),
    ),
    point_size_base: Type.Optional(
      Type.Union([
        Type.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema], {
          description:
            'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
        }),
        Type.Null(),
      ]),
    ),
    line_thickness: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
        }),
        Type.Null(),
      ]),
    ),
    match_orientation: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Enables or disables polyline orientation comparison' }),
        Type.Null(),
      ]),
    ),
    line_orientation_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    match_groups: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
        }),
        Type.Null(),
      ]),
    ),
    group_match_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    check_covered_annotations: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
        }),
        Type.Null(),
      ]),
    ),
    object_visibility_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    panoptic_comparison: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Use only the visible part of the masks and polygons in comparisons\n',
        }),
        Type.Null(),
      ]),
    ),
    attribute_comparison: Type.Optional(
      Type.Union([AttributeComparisonRequestSchema, Type.Null()]),
    ),
  },
  { ref: 'QualityRequirementListItemRequest' },
)

export type QualityRequirementListItemRequest = Static<
  typeof QualityRequirementListItemRequestSchema
>

export const PatchedQualitySettingsRequestSchema = Type.Object(
  {
    job_filter: Type.Optional(
      Type.String({
        maxLength: 1024,
        description:
          "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
      }),
    ),
    inherit: Type.Optional(
      Type.Boolean({
        description:
          'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
      }),
    ),
    max_validations_per_job: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
      }),
    ),
    requirements: Type.Optional(Type.Array(QualityRequirementListItemRequestSchema)),
  },
  { ref: 'PatchedQualitySettingsRequest' },
)

export type PatchedQualitySettingsRequest = Static<typeof PatchedQualitySettingsRequestSchema>

export const PatchedTaskValidationLayoutWriteRequestSchema = Type.Object(
  {
    disabled_frames: Type.Optional(
      Type.Array(Type.Integer({ minimum: 0 }), {
        description: 'The list of frame ids to be excluded from validation\n',
      }),
    ),
    frame_selection_method: Type.Optional(FrameSelectionMethodSchema),
    honeypot_real_frames: Type.Optional(
      Type.Array(Type.Integer({ minimum: 0 }), {
        description:
          'The list of frame ids. Applicable only to the "manual" frame selection method\n',
      }),
    ),
  },
  { ref: 'PatchedTaskValidationLayoutWriteRequest' },
)

export type PatchedTaskValidationLayoutWriteRequest = Static<
  typeof PatchedTaskValidationLayoutWriteRequestSchema
>

export const PatchedTaskWriteRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
    project_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    owner_id: Type.Optional(Type.Union([Type.Integer({ writeOnly: true }), Type.Null()])),
    assignee_id: Type.Optional(Type.Union([Type.Integer({ writeOnly: true }), Type.Null()])),
    bug_tracker: Type.Optional(Type.String({ maxLength: 2000 })),
    labels: Type.Optional(Type.Array(PatchedLabelRequestSchema)),
    subset: Type.Optional(Type.String({ maxLength: 64 })),
    target_storage: Type.Optional(StorageRequestSchema),
    source_storage: Type.Optional(StorageRequestSchema),
    organization_id: Type.Optional(Type.Union([Type.Integer({ writeOnly: true }), Type.Null()])),
  },
  { ref: 'PatchedTaskWriteRequest' },
)

export type PatchedTaskWriteRequest = Static<typeof PatchedTaskWriteRequestSchema>

export const PatchedUserGrowthDataRequestSchema = Type.Object(
  {
    github_prompt_shown: Type.Optional(Type.Boolean()),
    github_prompt_support_clicked: Type.Optional(Type.Boolean()),
    promotion_notifications_allowed: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedUserGrowthDataRequest' },
)

export type PatchedUserGrowthDataRequest = Static<typeof PatchedUserGrowthDataRequestSchema>

export const PatchedUserRequestSchema = Type.Object(
  {
    username: Type.Optional(
      Type.String({
        pattern: '^[\\w.@+-]+$',
        minLength: 1,
        maxLength: 150,
        description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
      }),
    ),
    first_name: Type.Optional(Type.String({ maxLength: 150 })),
    last_name: Type.Optional(Type.String({ maxLength: 150 })),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    groups: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
    is_staff: Type.Optional(
      Type.Boolean({ description: 'Designates whether the user can log into this admin site.' }),
    ),
    is_superuser: Type.Optional(
      Type.Boolean({
        description:
          'Designates that this user has all permissions without explicitly assigning them.',
      }),
    ),
    is_active: Type.Optional(
      Type.Boolean({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    cvat_usage_reason: Type.Optional(
      Type.Union([CvatUsageReasonEnumSchema, BlankEnumSchema], {
        description:
          'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
      }),
    ),
    primary_role: Type.Optional(
      Type.String({ maxLength: 255, description: 'A predefined role code or custom role text.' }),
    ),
    planned_activities: Type.Optional(
      Type.Array(PlannedActivitiesEnumSchema, {
        maxItems: 6,
        description: 'Predefined activity codes selected by the user.',
      }),
    ),
    data_types: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 255 }), {
        maxItems: 6,
        description: 'Predefined data type codes and optionally one custom value.',
      }),
    ),
    discovery_source: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'A predefined discovery source code or custom text.',
      }),
    ),
  },
  { ref: 'PatchedUserRequest' },
)

export type PatchedUserRequest = Static<typeof PatchedUserRequestSchema>

export const PatchedWebhookWriteRequestSchema = Type.Object(
  {
    target_url: Type.Optional(Type.String({ format: 'uri', minLength: 1, maxLength: 8192 })),
    description: Type.Optional(Type.String({ maxLength: 128 })),
    content_type: Type.Optional(WebhookContentTypeSchema),
    secret: Type.Optional(Type.String({ maxLength: 64 })),
    is_active: Type.Optional(Type.Boolean()),
    enable_ssl: Type.Optional(Type.Boolean()),
    events: Type.Optional(Type.Array(EventsEnumSchema, { writeOnly: true })),
  },
  { ref: 'PatchedWebhookWriteRequest' },
)

export type PatchedWebhookWriteRequest = Static<typeof PatchedWebhookWriteRequestSchema>

export const PluginsSchema = Type.Object(
  { ANALYTICS: Type.Boolean(), MODELS: Type.Boolean() },
  { ref: 'Plugins' },
)

export type Plugins = Static<typeof PluginsSchema>

export const ProjectFileRequestSchema = Type.Object(
  { project_file: Type.String() },
  { ref: 'ProjectFileRequest' },
)

export type ProjectFileRequest = Static<typeof ProjectFileRequestSchema>

export const ProjectWriteRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 256 }),
    labels: Type.Optional(Type.Array(PatchedLabelRequestSchema, { writeOnly: true, default: [] })),
    owner_id: Type.Optional(Type.Union([Type.Integer({ writeOnly: true }), Type.Null()])),
    assignee_id: Type.Optional(Type.Union([Type.Integer({ writeOnly: true }), Type.Null()])),
    bug_tracker: Type.Optional(Type.String({ maxLength: 2000 })),
    target_storage: Type.Optional(StorageRequestSchema),
    source_storage: Type.Optional(StorageRequestSchema),
  },
  { ref: 'ProjectWriteRequest' },
)

export type ProjectWriteRequest = Static<typeof ProjectWriteRequestSchema>

export const QualityReportConfusionMatrixAxesSchema = Type.Object(
  { cols: Type.String(), rows: Type.String() },
  { ref: 'QualityReportConfusionMatrixAxes' },
)

export type QualityReportConfusionMatrixAxes = Static<typeof QualityReportConfusionMatrixAxesSchema>

export const QualityReportTargetMetricSummaryMetricEnumSchema = Type.Union(
  [
    Type.Literal('accuracy'),
    Type.Literal('precision'),
    Type.Literal('recall'),
    Type.Literal('jaccard_index'),
    Type.Literal('dice'),
  ],
  {
    ref: 'QualityReportTargetMetricSummaryMetricEnum',
    description:
      '* `accuracy` - accuracy\n* `precision` - precision\n* `recall` - recall\n* `jaccard_index` - jaccard_index\n* `dice` - dice',
  },
)

export type QualityReportTargetMetricSummaryMetricEnum = Static<
  typeof QualityReportTargetMetricSummaryMetricEnumSchema
>

export const QualityReportTargetMetricValuesSchema = Type.Object(
  {
    micro: Type.Union([Type.Number(), Type.Null()]),
    mean: Type.Union([Type.Number(), Type.Null()]),
    label: Type.Union([Type.Number(), Type.Null()]),
  },
  { ref: 'QualityReportTargetMetricValues' },
)

export type QualityReportTargetMetricValues = Static<typeof QualityReportTargetMetricValuesSchema>

export const QualityReportTargetMetricSummarySchema = Type.Object(
  {
    metric: QualityReportTargetMetricSummaryMetricEnumSchema,
    aggregation: AggregationEnumSchema,
    values: QualityReportTargetMetricValuesSchema,
    worst_labels: Type.Array(Type.String()),
  },
  { ref: 'QualityReportTargetMetricSummary' },
)

export type QualityReportTargetMetricSummary = Static<typeof QualityReportTargetMetricSummarySchema>

export const QualityReportConfusionMatrixSchema = Type.Object(
  {
    labels: Type.Array(Type.String()),
    rows: Type.Array(Type.Array(Type.Integer())),
    axes: QualityReportConfusionMatrixAxesSchema,
    precision: Type.Union([Type.Array(Type.Number()), Type.Null()]),
    recall: Type.Union([Type.Array(Type.Number()), Type.Null()]),
    accuracy: Type.Union([Type.Array(Type.Number()), Type.Null()]),
    jaccard_index: Type.Union([Type.Array(Type.Number()), Type.Null()]),
    dice: Type.Union([Type.Array(Type.Number()), Type.Null()]),
    target_metric_summary: QualityReportTargetMetricSummarySchema,
  },
  { ref: 'QualityReportConfusionMatrix' },
)

export type QualityReportConfusionMatrix = Static<typeof QualityReportConfusionMatrixSchema>

export const QualityReportCreateRequestSchema = Type.Object(
  {
    task_id: Type.Optional(Type.Integer({ writeOnly: true })),
    project_id: Type.Optional(Type.Integer({ writeOnly: true })),
  },
  { ref: 'QualityReportCreateRequest' },
)

export type QualityReportCreateRequest = Static<typeof QualityReportCreateRequestSchema>

export const QualityRequirementSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    settings_id: Type.Optional(Type.Integer()),
    task_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    project_id: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    name: Type.Optional(Type.String({ maxLength: 250 })),
    is_base: Type.Optional(Type.Boolean({ readOnly: true })),
    sort_order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    filter: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    annotation_type: Type.Optional(
      Type.Union([
        Type.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
        Type.Null(),
      ]),
    ),
    metric: Type.Optional(
      Type.Union([
        Type.Union([QualityTargetMetricSchema, NullEnumSchema], {
          description:
            'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
        }),
        Type.Null(),
      ]),
    ),
    required_score: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'Defines the minimal quality requirements in terms of the selected target metric.',
        }),
        Type.Null(),
      ]),
    ),
    parent_requirement: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The parent requirement. Child requirements inherit comparison settings from it.',
        }),
        Type.Null(),
      ]),
    ),
    effective: Type.Optional(Type.Object({}, { readOnly: true })),
    similarity_metric: Type.Optional(
      Type.Union([
        Type.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema], {
          description:
            "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
        }),
        Type.Null(),
      ]),
    ),
    iou_threshold: Type.Optional(
      Type.Union([
        Type.Union([Type.Number({ minimum: 0, maximum: 1 }), SimilarityThresholdPolicySchema], {
          description:
            "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
        }),
        Type.Null(),
      ]),
    ),
    oks_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    boundary_f_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    boundary_f_tolerance: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          description:
            "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    point_size: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
        }),
        Type.Null(),
      ]),
    ),
    point_size_base: Type.Optional(
      Type.Union([
        Type.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema], {
          description:
            'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
        }),
        Type.Null(),
      ]),
    ),
    line_thickness: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
        }),
        Type.Null(),
      ]),
    ),
    match_orientation: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Enables or disables polyline orientation comparison' }),
        Type.Null(),
      ]),
    ),
    line_orientation_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    match_groups: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
        }),
        Type.Null(),
      ]),
    ),
    group_match_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    check_covered_annotations: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
        }),
        Type.Null(),
      ]),
    ),
    object_visibility_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    panoptic_comparison: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Use only the visible part of the masks and polygons in comparisons\n',
        }),
        Type.Null(),
      ]),
    ),
    attribute_comparison: Type.Optional(Type.Union([AttributeComparisonSchema, Type.Null()])),
    created_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updated_date: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'QualityRequirement' },
)

export type QualityRequirement = Static<typeof QualityRequirementSchema>

export const QualityRequirementBulkCreateNodeRequestSchema = Type.Cyclic(
  {
    QualityRequirementBulkCreateNodeRequestSchema: Type.Object({
      name: Type.String({ minLength: 1, maxLength: 250 }),
      sort_order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
      filter: Type.Optional(Type.String()),
      enabled: Type.Optional(Type.Boolean()),
      annotation_type: Type.Optional(
        Type.Union([
          Type.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
          Type.Null(),
        ]),
      ),
      metric: Type.Optional(
        Type.Union([
          Type.Union([QualityTargetMetricSchema, NullEnumSchema], {
            description:
              'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
          }),
          Type.Null(),
        ]),
      ),
      required_score: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: 0,
            maximum: 1,
            description:
              'Defines the minimal quality requirements in terms of the selected target metric.',
          }),
          Type.Null(),
        ]),
      ),
      parent_requirement: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Required for root requirements and forbidden for nested requirements. Must identify an existing requirement from the selected quality settings.',
          }),
          Type.Null(),
        ]),
      ),
      similarity_metric: Type.Optional(
        Type.Union([
          Type.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema], {
            description:
              "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
          }),
          Type.Null(),
        ]),
      ),
      iou_threshold: Type.Optional(
        Type.Union([
          Type.Union(
            [Type.Number({ minimum: 0, maximum: 1 }), SimilarityThresholdPolicyRequestSchema],
            {
              description:
                "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
            },
          ),
          Type.Null(),
        ]),
      ),
      oks_threshold: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: 0,
            maximum: 1,
            description:
              "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
          }),
          Type.Null(),
        ]),
      ),
      boundary_f_threshold: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: 0,
            maximum: 1,
            description:
              "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
          }),
          Type.Null(),
        ]),
      ),
      boundary_f_tolerance: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: 0,
            description:
              "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
          }),
          Type.Null(),
        ]),
      ),
      point_size: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
          }),
          Type.Null(),
        ]),
      ),
      point_size_base: Type.Optional(
        Type.Union([
          Type.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema], {
            description:
              'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
          }),
          Type.Null(),
        ]),
      ),
      line_thickness: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: 0,
            maximum: 1,
            description:
              "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
          }),
          Type.Null(),
        ]),
      ),
      match_orientation: Type.Optional(
        Type.Union([
          Type.Boolean({ description: 'Enables or disables polyline orientation comparison' }),
          Type.Null(),
        ]),
      ),
      line_orientation_threshold: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: 0,
            maximum: 1,
            description:
              "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
          }),
          Type.Null(),
        ]),
      ),
      match_groups: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
          }),
          Type.Null(),
        ]),
      ),
      group_match_threshold: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: 0,
            maximum: 1,
            description:
              "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
          }),
          Type.Null(),
        ]),
      ),
      check_covered_annotations: Type.Optional(
        Type.Union([
          Type.Boolean({
            description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
          }),
          Type.Null(),
        ]),
      ),
      object_visibility_threshold: Type.Optional(
        Type.Union([
          Type.Number({
            minimum: 0,
            maximum: 1,
            description:
              "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
          }),
          Type.Null(),
        ]),
      ),
      panoptic_comparison: Type.Optional(
        Type.Union([
          Type.Boolean({
            description: 'Use only the visible part of the masks and polygons in comparisons\n',
          }),
          Type.Null(),
        ]),
      ),
      attribute_comparison: Type.Optional(
        Type.Union([AttributeComparisonRequestSchema, Type.Null()]),
      ),
      children: Type.Optional(
        Type.Array(Type.Ref('QualityRequirementBulkCreateNodeRequestSchema'), {
          description:
            'Nested requirements to create. Their parent is determined by their position in the hierarchy.',
        }),
      ),
    }),
  },
  'QualityRequirementBulkCreateNodeRequestSchema',
  { ref: 'QualityRequirementBulkCreateNodeRequest' },
)

export type QualityRequirementBulkCreateNodeRequest = Static<
  typeof QualityRequirementBulkCreateNodeRequestSchema
>

export const QualityRequirementBulkCreateRequestSchema = Type.Object(
  {
    settings_id: Type.Integer(),
    requirements: Type.Array(QualityRequirementBulkCreateNodeRequestSchema),
  },
  { ref: 'QualityRequirementBulkCreateRequest' },
)

export type QualityRequirementBulkCreateRequest = Static<
  typeof QualityRequirementBulkCreateRequestSchema
>

export const QualityRequirementRequestSchema = Type.Object(
  {
    settings_id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 250 })),
    sort_order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    filter: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    annotation_type: Type.Optional(
      Type.Union([
        Type.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
        Type.Null(),
      ]),
    ),
    metric: Type.Optional(
      Type.Union([
        Type.Union([QualityTargetMetricSchema, NullEnumSchema], {
          description:
            'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
        }),
        Type.Null(),
      ]),
    ),
    required_score: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'Defines the minimal quality requirements in terms of the selected target metric.',
        }),
        Type.Null(),
      ]),
    ),
    parent_requirement: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The parent requirement. Child requirements inherit comparison settings from it.',
        }),
        Type.Null(),
      ]),
    ),
    similarity_metric: Type.Optional(
      Type.Union([
        Type.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema], {
          description:
            "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
        }),
        Type.Null(),
      ]),
    ),
    iou_threshold: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Number({ minimum: 0, maximum: 1 }), SimilarityThresholdPolicyRequestSchema],
          {
            description:
              "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
          },
        ),
        Type.Null(),
      ]),
    ),
    oks_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    boundary_f_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    boundary_f_tolerance: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          description:
            "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
        }),
        Type.Null(),
      ]),
    ),
    point_size: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
        }),
        Type.Null(),
      ]),
    ),
    point_size_base: Type.Optional(
      Type.Union([
        Type.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema], {
          description:
            'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
        }),
        Type.Null(),
      ]),
    ),
    line_thickness: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
        }),
        Type.Null(),
      ]),
    ),
    match_orientation: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Enables or disables polyline orientation comparison' }),
        Type.Null(),
      ]),
    ),
    line_orientation_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    match_groups: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
        }),
        Type.Null(),
      ]),
    ),
    group_match_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    check_covered_annotations: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
        }),
        Type.Null(),
      ]),
    ),
    object_visibility_threshold: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 1,
          description:
            "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
        }),
        Type.Null(),
      ]),
    ),
    panoptic_comparison: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Use only the visible part of the masks and polygons in comparisons\n',
        }),
        Type.Null(),
      ]),
    ),
    attribute_comparison: Type.Optional(
      Type.Union([AttributeComparisonRequestSchema, Type.Null()]),
    ),
  },
  { ref: 'QualityRequirementRequest' },
)

export type QualityRequirementRequest = Static<typeof QualityRequirementRequestSchema>

export const QualitySettingsRequestSchema = Type.Object(
  {
    job_filter: Type.Optional(
      Type.String({
        maxLength: 1024,
        description:
          "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
      }),
    ),
    inherit: Type.Optional(
      Type.Boolean({
        description:
          'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
      }),
    ),
    max_validations_per_job: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
      }),
    ),
    requirements: Type.Optional(Type.Array(QualityRequirementListItemRequestSchema)),
  },
  { ref: 'QualitySettingsRequest' },
)

export type QualitySettingsRequest = Static<typeof QualitySettingsRequestSchema>

export const RegisterSerializerExSchema = Type.Object(
  {
    username: Type.String({ minLength: 5, maxLength: 150 }),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    first_name: Type.Optional(Type.String({ maxLength: 150 })),
    last_name: Type.Optional(Type.String({ maxLength: 150 })),
    email_verification_required: Type.Optional(Type.Boolean({ readOnly: true })),
    key: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'RegisterSerializerEx' },
)

export type RegisterSerializerEx = Static<typeof RegisterSerializerExSchema>

export const RegisterSerializerExRequestSchema = Type.Object(
  {
    username: Type.String({ minLength: 5, maxLength: 150 }),
    email: Type.Optional(Type.String({ format: 'email', minLength: 1, maxLength: 254 })),
    password1: Type.String({ minLength: 8, maxLength: 256, writeOnly: true }),
    password2: Type.String({ minLength: 8, maxLength: 256, writeOnly: true }),
    first_name: Type.Optional(Type.String({ minLength: 1, maxLength: 150 })),
    last_name: Type.Optional(Type.String({ minLength: 1, maxLength: 150 })),
  },
  { ref: 'RegisterSerializerExRequest' },
)

export type RegisterSerializerExRequest = Static<typeof RegisterSerializerExRequestSchema>

export const RestAuthDetailSchema = Type.Object(
  { detail: Type.Optional(Type.String({ readOnly: true })) },
  { ref: 'RestAuthDetail' },
)

export type RestAuthDetail = Static<typeof RestAuthDetailSchema>

export const RqStatusStateEnumSchema = Type.Union(
  [
    Type.Literal('Queued'),
    Type.Literal('Started'),
    Type.Literal('Finished'),
    Type.Literal('Failed'),
  ],
  {
    ref: 'RqStatusStateEnum',
    description:
      '* `Queued` - Queued\n* `Started` - Started\n* `Finished` - Finished\n* `Failed` - Failed',
  },
)

export type RqStatusStateEnum = Static<typeof RqStatusStateEnumSchema>

export const RqStatusSchema = Type.Object(
  {
    state: RqStatusStateEnumSchema,
    message: Type.Optional(Type.String({ default: '' })),
    progress: Type.Optional(Type.Number({ maximum: 100, default: 0 })),
  },
  { ref: 'RqStatus' },
)

export type RqStatus = Static<typeof RqStatusSchema>

export const TaskFileRequestSchema = Type.Object(
  { task_file: Type.String() },
  { ref: 'TaskFileRequest' },
)

export type TaskFileRequest = Static<typeof TaskFileRequestSchema>

export const TaskValidationLayoutReadSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union([
        Type.Union([ValidationModeSchema, NullEnumSchema], { readOnly: true }),
        Type.Null(),
      ]),
    ),
    frames_per_job_count: Type.Optional(
      Type.Union([Type.Integer({ readOnly: true }), Type.Null()]),
    ),
    validation_frames: Type.Optional(
      Type.Array(Type.Integer({ minimum: 0 }), {
        description: 'The list of frame ids to be used for validation\n',
      }),
    ),
    disabled_frames: Type.Optional(
      Type.Array(Type.Integer({ minimum: 0 }), {
        description: 'The list of frame ids excluded from validation\n',
      }),
    ),
    honeypot_count: Type.Optional(Type.Integer({ minimum: 0 })),
    honeypot_frames: Type.Optional(
      Type.Array(Type.Integer({ minimum: 0 }), {
        description: 'The list of frame ids for all honeypots in the task\n',
      }),
    ),
    honeypot_real_frames: Type.Optional(
      Type.Array(Type.Integer({ minimum: 0 }), {
        description: 'The list of real (validation) frame ids for all honeypots in the task\n',
      }),
    ),
  },
  { ref: 'TaskValidationLayoutRead' },
)

export type TaskValidationLayoutRead = Static<typeof TaskValidationLayoutReadSchema>

export const TaskWriteRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 256 }),
    project_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    owner_id: Type.Optional(Type.Union([Type.Integer({ writeOnly: true }), Type.Null()])),
    assignee_id: Type.Optional(Type.Union([Type.Integer({ writeOnly: true }), Type.Null()])),
    bug_tracker: Type.Optional(Type.String({ maxLength: 2000 })),
    overlap: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    segment_size: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    labels: Type.Optional(Type.Array(PatchedLabelRequestSchema)),
    subset: Type.Optional(Type.String({ maxLength: 64 })),
    target_storage: Type.Optional(StorageRequestSchema),
    source_storage: Type.Optional(StorageRequestSchema),
    initial_replicas: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The number of replica jobs for each annotation job. Configured at task creation',
      }),
    ),
    consensus_replicas: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
        deprecated: true,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'TaskWriteRequest' },
)

export type TaskWriteRequest = Static<typeof TaskWriteRequestSchema>

export const TokenSchema = Type.Object(
  { key: Type.String({ maxLength: 40 }) },
  { ref: 'Token', description: 'Serializer for Token model.' },
)

export type Token = Static<typeof TokenSchema>

export const WebhookWriteRequestSchema = Type.Object(
  {
    target_url: Type.String({ format: 'uri', minLength: 1, maxLength: 8192 }),
    description: Type.Optional(Type.String({ maxLength: 128 })),
    type: WebhookTypeSchema,
    content_type: Type.Optional(WebhookContentTypeSchema),
    secret: Type.Optional(Type.String({ maxLength: 64 })),
    is_active: Type.Optional(Type.Boolean()),
    enable_ssl: Type.Optional(Type.Boolean()),
    project_id: Type.Optional(Type.Union([Type.Integer({ writeOnly: true }), Type.Null()])),
    events: Type.Array(EventsEnumSchema, { writeOnly: true }),
  },
  { ref: 'WebhookWriteRequest' },
)

export type WebhookWriteRequest = Static<typeof WebhookWriteRequestSchema>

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
